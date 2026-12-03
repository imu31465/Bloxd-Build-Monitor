# Changed — Bundle Modifications Report (Part 006 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `6 / 90` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (420 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 365. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L20794-L20803` → after: `L9134-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9134-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9134-L9140) · [Before (L20794-L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L20794-L20803)

```diff
-           for (const qU of UU) {
-             var yU;
-             const UU = null !== (yU = qU.team) && void 0 !== yU ? yU : "";
-             let RU = oU.get(UU);
-             void 0 === RU && (RU = {
-               team: UU,
-               colour: qU.colour,
-               won: !1,
-               rows: []
-             }, oU.set(UU, RU)), RU.won ||= qU.won, RU.rows.push(qU)
+           for (const {
+               name: gU
+             }
+             of UU) {
+             var FU, tU, aU;
+             const UU = null !== (FU = null === (tU = md(gU)) || void 0 === tU ? void 0 : tU.key) && void 0 !== FU ? FU : gU;
+             uU.set(UU, (null !== (aU = uU.get(UU)) && void 0 !== aU ? aU : 0) + 1)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L20805-L20861` → after: `L9142-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9142-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9142-L9145) · [Before (L20805-L20861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L20805-L20861)

```diff
-           return [...oU.values()]
-         }(VU) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: VU
-         }];
-       return {
-         CT: UU,
-         result: MU(UU, kU),
-         rows: VU,
-         local: kU,
-         groups: ZU,
-         winners: VU.filter((UU => UU.won)),
-         winningGroup: UU.teams ? ZU.find((UU => UU.won)) : void 0,
-         advanced: PU(UU, VU)
- ... (41 more removed lines; see GitHub link above)
+           return uU
+         }
+ 
+         function Yd(UU, uU) {
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L20863-L20973` → after: `L9147-L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9147-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9147-L9181) · [Before (L20863-L20973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L20863-L20973)

```diff
-           return 0 !== (null !== (yU = oU.stats[UU.key]) && void 0 !== yU ? yU : 0)
-         }))))
-       }))).filter((UU => UU.columns.length > 0))
-     }
-   },
-   6265: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => KU,
-       b: () => wU
-     });
-     var qU = yU(68),
-       RU = yU(1793),
-       DU = yU(2306),
-       VU = yU(6270),
-       kU = yU(1548);
-     const MU = (0, qU.memo)((function(UU) {
- ... (95 more removed lines; see GitHub link above)
+           const tU = null === (FU = md(UU)) || void 0 === FU ? void 0 : FU.key;
+           return void 0 !== tU && 1 === uU.get(tU) ? tU : null
+         }
+ 
+         function Vd(UU) {
+           const uU = UU.trim();
+           return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(uU) ? Number(uU.replace(/_/g, "")) : null
+         }
+ 
+         function Dd(UU) {
+           const {
+             name: uU,
+             value: FU,
+             declaredWith: tU,
+             isOwnLine: aU
+           } = UU;
+ ... (19 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L20975-L20984` → after: `L9183-L9245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9183-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9183-L9245) · [Before (L20975-L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L20975-L20984)

```diff
-         }), [wU, PU]), (0, kU.jsxs)("div", {
-           className: "QTETimedClick",
-           ref: yU,
-           style: {
-             ...null !== pU && {
-               "--scale": pU
-             },
-             ...null !== mU && {
-               "--rotation": `${mU}deg`
-             }
+         }
+         const aA = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+           gA = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+           pA = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+           nA = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+           NA = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+         function dA(UU, uU) {
+           return UU === uU || uU.startsWith(`${UU}.`)
+         }
+         const AA = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
+           oA = /[\u0000-\u001f\u007f-\u009f]/g;
+ 
+         function WA(UU, uU) {
+           const FU = UU.replace(AA, "").replace(oA, " ").replace(/\s+/g, " ").trim();
+           return FU.length > uU ? `${KA(FU,uU-1).trimEnd()}\u2026` : FU
+ ... (47 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L20986-L21081` → after: `L9247-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9247-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9247-L9357) · [Before (L20986-L21081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L20986-L21081)

```diff
-           children: [(0, kU.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, kU.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, kU.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, kU.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
-                 cy: "100",
- ... (80 more removed lines; see GitHub link above)
+           PA = .15,
+           hA = 100,
+           EA = "Messages my game sends";
+ 
+         function yA(UU) {
+           return UU.map((UU => {
+                   let {
+                     text: uU,
+                     where: FU,
+                     line: tU
+                   } = UU;
+                   return void 0 === tU ? `- ${FU}: ${JSON.stringify(xA(uU,hA))}` : `- ${FU}, current line ${aU=tU,aU.includes("`")?`\`\` ${aU} \`\``: `\`${aU}\``
+                 }
+                 `;var aU}))}const cA=/[<>*/%+]|-\s*[\w(]|[!=]==?/,zA=.2;function JA(UU){return UU>=1e3?Math.round(UU/100)/10+"k":String(UU)}function SA(UU,uU){return UU.length>uU?`
+                 $ {
+                   KA(UU, uU - 2)
+ ... (95 more added lines; see GitHub link above)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L21083-L21455` → after: `L9359-L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9359-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9359-L9500) · [Before (L21083-L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L21083-L21455)

```diff
-                   }]
-                 })
-               })
-             })]
-           })]
-         })
-       }));
-     var pU = yU(734);
-     const mU = (0, qU.memo)((function(UU) {
-         let {
-           initialParameters: oU
-         } = UU;
-         const yU = (0, qU.useRef)(null),
-           RU = oU.label,
-           MU = oU.Wq,
-           {
- ... (357 more removed lines; see GitHub link above)
+                     of uU.slice(aU)) xU(PU);
+                   LU.length > 0 && pU.push("Events in my data, and where my code sends them:", ...ZA(LU, gU("events"), (UU => `- and ${UU} more`)));
+                   const eU = [...dU.keys()].filter((UU => !WU.has(UU) && (!KU || dU.get(UU).some((UU => UU.isLiteralType)))));
+                   if (eU.length > 0) {
+                     const UU = `Events my code already sends that my data doesn't show yet, so they are built already: ${eU.join(", ")}.`;
+                     pU.push(SA(UU, gU("codeOnlyEvents")))
+                   }
+                   if (UU.analyticsHelpers.length > 0 && pU.push(`My code sends events through its own function${1===UU.analyticsHelpers.length?"":"s"} ${UU.analyticsHelpers.join(", ")}.`), pU.push(UU.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : … [truncated]
+                     const uU = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${UU.callbacks.map((UU=>{const uU=[jA.get(UU.name),UU.chars>0?`${JA(UU.chars)} characters`:void 0].filter((UU=>void 0!==UU)),FU=kA(UU.name,UU.params);retur … [truncated]
+                     pU.push(SA(uU, gU("callbacks")))
+                   } else pU.push("My code defines no game callbacks.");
+                   const bU = null !== (tU = UU.messages) && void 0 !== tU ? tU : [];
+                   let qU = gU("playerText");
+                   if (bU.length > 0) {
+                     const UU = [`${EA} players, with where and its current line if known:`, ...ZA(yA(bU), Math.floor(FU * PA), (UU => `- and ${UU} more`))];
+                     pU.push(...UU), qU -= UU.join("\n").length + 1
+ ... (126 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L21457-L21460` → after: `L9502-L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9502-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9502-L9504) · [Before (L21457-L21460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L21457-L21460)

```diff
-       function NU() {
-         const UU = null !== pU && void 0 !== pU ? pU : "Rested Speed";
-         ZU.gameBridge.send("wakeUp", GU ? UU : null), xU.current = null, yU(!1), lU(null), aU(1), JU(!1), YU(!1)
-       }
+                 function Fo(UU) {
+                   return UU.split(" / ").pop()
+                 }
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L21462-L22337` → after: `L9506-L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9506-L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9506-L9507) · [Before (L21462-L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L21462-L22337)

```diff
-       function zU() {
-         return !OU && (NU(), !0)
-       }
-       return (0, RU.i)("PlayerPhysicsTypeUpdate", (UU => {
-         UU !== xU.current && (xU.current = UU, UU === VU.n.SLEEPING ? (HU.current || (QU.current = ZU.gameBridge.lookup("cameraZoom", null), HU.current = !0), AU.current = !0, ZU.gameBridge.send("setCameraZoom", 3), yU(!0), aU(function() {
-           for (const UU of ZU.gameBridge.lookup("blocksStandingOn", null)) {
-             if (PU.c.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
-             if (PU.c.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
-             if (PU.c.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
-           }
-           return 1
-         }())) : (HU.current = !1, yU(!1), lU(null), aU(1)))
-       })), (0, DU.useEffect)((() => () => {
-         (0, MU.o)(eU)
-       }), []), (0, DU.useEffect)((() => {
-         oU ? (0, MU.r)(eU) : ((0, MU.o)(eU), AU.current && (ZU.gameBridge.send("setCameraZoom", QU.current), AU.current = !1))
- ... (860 more removed lines; see GitHub link above)
+                 function to(UU, uU) {
+                   return /^-?\d+$/.test(uU) ? `${UU} ${uU}` : uU
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L22339-L22411` → after: `L9509-L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9509-L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9509-L9513) · [Before (L22339-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L22339-L22411)

```diff
-               })
-             })]
-           })
-         })
-       })
-     }
-   },
-   39634: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => pU
-     });
-     var qU = yU(68),
-       RU = yU(1440),
-       DU = yU(2251),
-       VU = yU(99),
-       kU = yU(21),
- ... (57 more removed lines; see GitHub link above)
+ 
+                 function ao(UU, uU) {
+                   for (const [FU, tU] of Object.entries(UU))
+                     if (FU !== tt)
+                       for (const [UU, aU] of Object.entries(tU)) uU(FU, UU, aU)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L22413-L22961` → after: `L9515-L9519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9515-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9515-L9519) · [Before (L22413-L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L22413-L22961)

```diff
-               }
-             })
-           },
-           children: [(0, PU.jsx)(hU.c, {
-             name: KU ? "check" : sU ? "up-from-bracket" : "copy"
-           }), " ", pU(KU ? "general:copied" : sU ? "worldSocial:share" : "general:copy")]
-         })]
-       })
-     }
-   },
-   39642: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => PU,
-       c: () => hU,
-       f: () => TU
-     });
- ... (533 more removed lines; see GitHub link above)
+ 
+                 function go(UU, uU) {
+                   ao(UU, ((UU, FU, tU) => {
+                     for (const [aU, gU] of Object.entries(tU)) uU(UU, FU, aU, gU)
+                   }))
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L22963-L22969` → after: `L9521-L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9521-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9521-L9525) · [Before (L22963-L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L22963-L22969)

```diff
-                 if (!eU.test(UU)) {
-                   oU.push({
-                     kind: "word",
-                     text: UU,
-                     delayMs: 0
-                   });
-                   continue
+                 const po = Ha, no = 864e5, No = 7, Ao = 6e4, oo = "-", Wo = .05, Ko = 1.95;
+ 
+                 function xo(UU) {
+                   let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+                   return Math.abs(UU - 1) < Wo ? "same" : (uU ? UU > 1 : UU < 1) ? "better" : "worse"
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L22971-L22982` → after: `L9527-L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9527-L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9527-L9532) · [Before (L22971-L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L22971-L22982)

```diff
-                 let qU = !0;
-                 for (const RU of null !== (yU = UU.match(lU)) && void 0 !== yU ? yU : []) {
-                   var yU;
-                   const UU = oU.at(-1);
-                   qU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || eU.test(RU) || /[\p{L}\p{N}]/u.test(RU) ? (qU || oU.push({
-                     kind: "space",
-                     text: "\u200b"
-                   }), oU.push({
-                     kind: "word",
-                     text: RU,
-                     delayMs: 0
-                   }), qU = !1) : UU.text += RU
+ 
+                 function Lo(UU) {
+                   let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== UU && void 0 !== UU && Number.isFinite(UU) ? Number(UU.toFixed(uU)).toLocaleString("en-US", {
+                     maximumFractionDigits: uU
+                   }) : oo
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23602-L23604` → after: `L9535-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9535-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9535-L9537) · [Before (L23602-L23604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L23602-L23604)

```diff
-     function hU() {
-       return (0, RU.f)() ? null : TU
-     }
+                 function eo(UU) {
+                   return null === UU || void 0 === UU ? oo : Lo(UU / Ao, 1)
+                 }
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23606-L23743` → after: `L9539-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9539-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9539-L9542) · [Before (L23606-L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L23606-L23743)

```diff
-     function PU(UU) {
-       return TU = UU, qU.m.MT(nU), () => {
-         TU === UU && (TU = null, qU.m.MT(nU))
-       }
-     }
-   },
-   39850: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => Vy,
-       g: () => Dy
-     });
-     var qU = yU(3363),
-       RU = yU(734),
-       DU = yU(2861),
-       VU = yU(2898),
-       kU = yU.n(VU);
- ... (122 more removed lines; see GitHub link above)
+                 function bo(UU) {
+                   let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== UU && void 0 !== UU && Number.isFinite(UU) ? `${Lo(UU,uU)}%` : oo
+                 }
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L23745-L24420` → after: `L9544-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9544-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9544-L9570) · [Before (L23745-L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L23745-L24420)

```diff
-     function IU(UU, oU) {
-       return {
-         type: "record",
-         name: UU,
-         fields: [{
-           name: "x",
-           type: oU
-         }]
-       }
-     }
-     const BU = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (660 more removed lines; see GitHub link above)
+                 function qo(UU, uU) {
+                   if (null === UU || null === uU || 0 === uU) return oo;
+                   const FU = Math.round((UU - uU) / uU * 100);
+                   return `${FU>0?"+":""}${FU}%`
+                 }
+                 const Co = {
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
+ ... (11 more added lines; see GitHub link above)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24422-L24424` → after: `L9572-L31688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L9572-L31688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L9572-L31688) · [Before (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24422-L24424)

```diff
-               }
-               return VU > -ho[1] && qU.push((RU | VU << DU) & ho[3]), Po(qU)
-             }
+                 };
+ 
+                 function vo(UU, uU) {
+                   let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Co.plain;
+                   if (null === UU || void 0 === UU || null === uU || void 0 === uU || 0 === uU) return oo;
+                   const tU = UU / uU;
+                   if ("same" === xo(tU)) return "about the same";
+                   const aU = void 0 === FU.note ? "" : ` (${FU.note})`;
+                   if (tU >= Ko) return `better, ${Lo(tU,tU<10?1:0)} times the median${aU}`;
+                   const gU = Math.round(100 * Math.abs(tU - 1));
+                   return tU > 1 ? `better, ${gU}% ${FU.more}${aU}` : `worse, ${gU}% ${FU.less}${aU}`
+                 }
+ 
+                 function io(UU) {
+                   const uU = Math.round(UU);
+                   return 50 === uU ? ", half" : uU >= 33 && uU < 50 ? ", under half" : ""
+ ... (22101 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24426-L24428` → after: `L31690-L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31690-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31690-L31693) · [Before (L24426-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24426-L24428)

```diff
-             function DU(UU) {
-               return typeof no[UU] === ho[5] ? no[UU] = RU(To[UU]) : no[UU]
-             }
+                             function gU(UU) {
+                               return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const pU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tU.source}`, "g");
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24430-L24493` → after: `L31695-L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31695-L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31695-L31697) · [Before (L24430-L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24430-L24493)

```diff
-             function VU() {
-               const UU = require("path"),
-                 {
-                   version: oU
-                 } = require("../../package"),
-                 {
-                   version: yU
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: qU
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: RU
-                 } = require("@redacted/enterprise-plugin");
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), UU.resolve(__dirname, DU(102) + function(UU) {
-                 return typeof no[UU] === ho[5] ? no[UU] = function(UU) {
- ... (48 more removed lines; see GitHub link above)
+                             function nU(UU, uU) {
+                               return 2 === UU.length ? uU.replace(/^ (.*) $/, "$1") : uU
+                             }
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24495-L24536` → after: `L31699-L31701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31699-L31701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31699-L31701) · [Before (L24495-L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24495-L24536)

```diff
-           function oU(UU) {
-             switch (((UU & ho[19]) !== ho[0]) * ho[1] + (UU < ho[0]) * ho[20]) {
-               case ho[0]:
-                 return [UU % ho[19], Math.trunc(UU / ho[21])];
-               case ho[1]:
-                 return [UU % ho[19] - ho[19], Math.trunc(UU / ho[21]) + ho[1]];
-               case ho[20]:
-                 return [((UU + ho[19]) % ho[19] + ho[19]) % ho[19], Math.round(UU / ho[21])];
-               case ho[17]:
-                 return [UU % ho[19], Math.trunc(UU / ho[21])]
-             }
-           }
-           let yU = UU([ho[20], ho[22]]),
-             qU = UU([ho[1], ho[20]]),
-             RU = yU + qU,
-             DU = RU - qU,
- ... (26 more removed lines; see GitHub link above)
+                             function NU(UU) {
+                               return "" === UU.trim()
+                             }
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24538-L24563` → after: `L31703-L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31703-L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31703-L31734) · [Before (L24538-L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24538-L24563)

```diff
-           function mU(UU) {
-             return typeof no[UU] === ho[5] ? no[UU] = pU(To[UU]) : no[UU]
-           }
-           mo(ZU[ho[10]] = PU, nU[kU(ho[23])](ZU));
-           for (let wU = ho[0]; wU < ho[29]; wU++) mo(DU(nU, ho[0], ho[22], ho[2], ho[10]), DU(nU, ho[1], ho[30], ho[32], ho[15]), DU(nU, ho[20], ho[7], ho[29], ho[16]), DU(nU, ho[17], ho[9], ho[31], ho[27]), DU(nU, ho[0], ho[30], ho[29], ho[27]), DU(nU, ho[1], ho[7], ho[31], ho[1 … [truncated]
-           for (let KU = ho[0]; KU < oU; KU++) {
-             kU(114), nU[KU] += ZU[KU]
-           }
-           const CU = Math[mU(115)](oU * ho[22], VU[mU(116)] - hU);
-           for (let FU = ho[0]; FU < CU; FU++) {
-             function eU(UU) {
-               var oU, yU, qU, RU, DU, VU, kU;
-               for (mo(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = ho[0], DU = ho[0], VU = -ho[1]), kU = ho[0]; kU < yU; kU++) {
-                 var MU = 'TtjHgGWa8|{sez=~ZhP,1Bm5DR#}]%cVAy)@^dI7rFb4EM9n>X(pY[_iQ6u"2qLlkv!Ox.CoKfSU&;J$?`*30w/+<:N'.indexOf(oU[kU]);
-                 if (MU !== -ho[1])
-                   if (VU < ho[0]) VU = MU;
- ... (10 more removed lines; see GitHub link above)
+                             function dU(UU) {
+                               const uU = [];
+                               for (const FU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) uU.length > 0 && uU[uU.length - 1].endsWith("\\") ? uU[uU.length - 1] += `|${FU}` : uU.push(FU);
+                               return uU.map((UU => UU.trim().replaceAll("\\|", "|")))
+                             }
+                             const AU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function oU(UU) {
+                               const uU = [],
+                                 FU = [{
+                                   indent: -1,
+                                   items: uU
+                                 }];
+                               let tU = null;
+                               for (const aU of UU) {
+                                 const UU = aU.match(AU);
+ ... (16 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24565-L24658` → after: `L31736-L31813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31736-L31813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31736-L31813) · [Before (L24565-L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24565-L24658)

```diff
-             function lU(UU) {
-               return typeof no[UU] === ho[5] ? no[UU] = eU(To[UU]) : no[UU]
-             }
-             lU(117), VU[hU + FU] ^= TU[FU]
-           }
-         }
-       }
-     })();
-     const Ko = [1, "b", 0, "h", 3, 9, 65, "e", "f", 4, 8, 255, "length", "c", "d", "undefined", void 0, 94, 63, 6, "fromCodePoint", 7, 12, "push", "a", "i", "g", 91, 8191, 88, 13, 14, 232, 5, 240, 99, 27, 142, 200, null, 57, 2, 82, 177, 62, 112, 104, 70, 38, 45, 249, 73, 216, 125 … [truncated]
- 
-     function Fo(...UU) {
-       return UU[Ko[12]] = Ko[0], typeof ny !== Ko[15] && ny ? (new ny).decode(new Ty(UU[Ko[2]])) : typeof hy !== Ko[15] && hy ? hy.from(UU[Ko[2]]).toString("utf-8") : my(UU[Ko[2]])
-     }
- 
-     function eo() {}
- 
- ... (78 more removed lines; see GitHub link above)
+                             function WU(UU) {
+                               const uU = UU.replace(/\r\n/g, "\n").split("\n"),
+                                 FU = [];
+                               let tU = 0;
+                               for (; tU < uU.length;) {
+                                 const UU = uU[tU];
+                                 if (NU(UU)) {
+                                   tU++;
+                                   continue
+                                 }
+                                 const aU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (aU) {
+                                   const UU = [];
+                                   for (tU++; tU < uU.length && !/^\s*```\s*$/.test(uU[tU]);) UU.push(uU[tU]), tU++;
+                                   tU++, FU.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24660-L24758` → after: `L31815-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31815-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31815-L31856) · [Before (L24660-L24758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24660-L24758)

```diff
-             function RU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = yU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-             }
-             throw new Error(RU(109) + RU(110) + RU(Ko[98]) + RU(Ko[45]) + " v" + UU[Ko[2]])
-           }
-           return [Ko[2], Ko[0], Ko[41], Ko[4], Ko[9], Ko[33], Ko[19], Ko[21]].map(((...UU) => {
-             function yU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                 for (so(UU[Ko[12]] = Ko[0], UU[Ko[48]] = 'R:("0;u!1)_~|x+w,*6]@#9^/3z&cnXE{OrdPQbTW8%<DMkFmV$jA.5spB47oaNKJ}2lLY>[GieIfS?ZvyhqgtUC=H`', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[46]] = UU[Ko[1]].length, UU[Ko[14]] = [], UU[Ko[33]] = Ko[2], UU[Ko[8]] = Ko[2], UU[Ko … [truncated]
-                   if (UU[Ko[5]] = UU[Ko[48]].indexOf(UU[Ko[1]][UU[-Ko[47]]]), UU[Ko[5]] !== -Ko[0])
-                     if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[5]];
-                     else {
-                       so(UU[Ko[26]] += UU[Ko[5]] * Ko[27], UU[Ko[33]] |= UU[Ko[26]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                       do {
-                         so(UU[Ko[14]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[8]] -= Ko[10])
-                       } while (UU[Ko[8]] > Ko[21]);
- ... (83 more removed lines; see GitHub link above)
+                             function KU(UU) {
+                               let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const FU = WU(UU);
+                               let tU = "";
+                               const aU = [],
+                                 gU = [],
+                                 pU = new Map;
+                               for (const dU of FU) {
+                                 if ("heading" === dU.kind) {
+                                   var nU;
+                                   const UU = (null !== (nU = pU.get(dU.anchor)) && void 0 !== nU ? nU : 0) + 1;
+                                   pU.set(dU.anchor, UU), UU > 1 && (dU.anchor = `${dU.anchor}-${UU}`)
+                                 }
+                                 if ("heading" === dU.kind && 1 === dU.level && !tU) {
+                                   tU = dU.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24760-L24762` → after: `L31858-L31866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31858-L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31858-L31866) · [Before (L24760-L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24760-L24762)

```diff
-           function kU(...UU) {
-             return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = VU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-           }
+                             function xU(UU) {
+                               return [{
+                                 heading: null,
+                                 blocks: UU.intro
+                               }, ...UU.sections.map((UU => ({
+                                 heading: UU.heading,
+                                 blocks: UU.blocks
+                               })))]
+                             }
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24764-L24786` → after: `L31868-L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31868-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31868-L31870) · [Before (L24764-L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24764-L24786)

```diff
-           function MU(...UU) {
-             UU[Ko[12]] = Ko[2]
-           }
-           throw kU(Ko[53]) in eo && MU(), new Error(yU)
-         }
-         const qU = new Uint8Array(UU[Ko[0]][oU(Ko[72])](Zo));
-         Mo(RU(UU[Ko[2]]), UU[Ko[0]][oU(Ko[72])](Ko[2], Zo), Ko[0], qU);
-         const DU = new(Ro[Ko[7]][oU(Ko[73]) + Ko[7]])({
-           [oU(Ko[74])]: Ko[75]
-         });
-         if (DU[oU(Ko[76])](qU), DU[oU(130)] || !DU[oU(131)]) {
-           function ZU(...UU) {
-             for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'xFpVP1Df`R_LsQ}lCb*O$Ht7?n!)KBT68[5kd=@#,v9(u2roAeUYS:4%&Zwh"]j{0|zgJ~/m.WaE3qG<MI+ci>^NX;y', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[13]] = UU[Ko[1]].length, UU[Ko[14]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] = Ko[2], UU[Ko[21]]  … [truncated]
-               if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[1]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                 if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                 else {
- ... (7 more removed lines; see GitHub link above)
+                             function LU(UU) {
+                               return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? LU(UU.blocks) : []))
+                             }
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24788-L24790` → after: `L31872-L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31872-L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31872-L31903) · [Before (L24788-L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24788-L24790)

```diff
-           function nU(...UU) {
-             return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = ZU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-           }
+                             function eU(UU) {
+                               switch (UU.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return UU.text;
+                                 case "code":
+                                   return UU.code;
+                                 case "table":
+                                   return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                                 case "list": {
+                                   const uU = UU => UU.map((UU => `${UU.text} ${uU(UU.children)}`)).join(" ");
+                                   return uU(UU.items)
+                                 }
+                                 case "quote":
+                                   return UU.blocks.map(eU).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24792-L24827` → after: `L31905-L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31905-L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31905-L31907) · [Before (L24792-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24792-L24827)

```diff
-           function TU(...UU) {
-             function oU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                 for (so(UU[Ko[12]] = Ko[0], UU[Ko[78]] = '5YKkNHT#L/;x)q<ef$&t{0SDPu*Co+?@BgU~iMOR3>(A`zW4Zsv826b%!d1n}9Q"Ij7awE,y|.^c[_mFGr]pXhV:=Jl', UU[Ko[41]] = "" + (UU[Ko[2]] || ""), UU[Ko[77]] = UU[Ko[41]].length, UU[Ko[9]] = [], UU[Ko[76]] = Ko[2], UU[Ko[19]] = Ko[2], UU[ … [truncated]
-                   if (UU[Ko[25]] = UU[Ko[78]].indexOf(UU[Ko[41]][UU[Ko[10]]]), UU[Ko[25]] !== -Ko[0])
-                     if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                     else {
-                       so(UU[Ko[21]] += UU[Ko[25]] * Ko[27], UU[Ko[76]] |= UU[Ko[21]] << UU[Ko[19]], UU[Ko[19]] += (UU[Ko[21]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                       do {
-                         so(UU[Ko[9]].push(UU[Ko[76]] & Ko[11]), UU[Ko[76]] >>= Ko[10], UU[Ko[19]] -= Ko[10])
-                       } while (UU[Ko[19]] > Ko[21]);
-                       UU[Ko[21]] = -Ko[0]
-                     } return UU[Ko[21]] > -Ko[0] && UU[Ko[9]].push((UU[Ko[76]] | UU[Ko[21]] << UU[Ko[19]]) & Ko[11]), Fo(UU[Ko[9]])
-               }(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-             }
-             UU[Ko[12]] = Ko[2],
- ... (20 more removed lines; see GitHub link above)
+                             function gU(UU) {
+                               return UU.slice(tU.length)
+                             }
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24829-L24834` → after: `L31909-L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31909-L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31909-L31911) · [Before (L24829-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24829-L24834)

```diff
-                     function yU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = oU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(nU(Ko[57]) + yU(134) + yU(135) + UU[Ko[2]].toString(Ko[86]).toUpperCase() + (yU(136) + yU(137) + yU(138) + yU(Ko[100])))
-                   }
-                 }
+                             function pU(UU) {
+                               return UU.startsWith(aU("game-server-"))
+                             }
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24836-L24838` → after: `L31913-L31941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31913-L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31913-L31941) · [Before (L24836-L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24836-L24838)

```diff
-                 function qU(...oU) {
-                   return oU[Ko[12]] = Ko[41], UU[Ko[0]](oU[Ko[2]] >> oU[Ko[0]] & Ko[18] | Ko[74])
-                 }
+                             function nU(UU) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                             }
+                             const NU = "ipv6_unsupported"
+                           }, 8139: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               b: () => oU,
+                               c: () => aU,
+                               d: () => WU
+                             });
+                             var tU = FU(8141);
+ 
+                             function aU(UU, uU) {
+                               return UU && uU === tU.o.DEFAULT
+                             }
+                             const gU = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24840-L24842` → after: `L31943-L31972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31943-L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31943-L31972) · [Before (L24840-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24840-L24842)

```diff
-                 function RU(...oU) {
-                   return oU[Ko[12]] = Ko[0], (4294967168 & oU[Ko[2]]) == Ko[2] ? UU[Ko[0]](oU[Ko[2]]) : (oU[-Ko[84]] = "", (4294965248 & oU[Ko[2]]) == Ko[2] ? oU[-Ko[84]] = UU[Ko[0]](oU[Ko[2]] >> Ko[19] & Ko[87] | Ko[66]) : (4294901760 & oU[Ko[2]]) == Ko[2] ? so(yU(oU[Ko[2]]), oU … [truncated]
-                 }
+                             function WU(UU, uU, FU, tU) {
+                               let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               UU.ft = uU ? Math.min(UU.ft + pU / gU * aU, pU) : 0, 0 === FU ? UU.lt = 0 : tU ? UU.lt = aU : UU.lt += aU;
+                               const oU = Math.min(UU.lt, gU) / gU,
+                                 WU = (nU + oU * NU) * FU;
+                               return UU.yVelocity *= Math.pow(dU, aU), Math.abs(UU.yVelocity) < AU && (UU.yVelocity = 0), WU
+                             }
+                           }, 6497: (UU, uU, FU) => {
+                             function tU(UU) {
+                               return {
+                                 notAfter: UU
+                               }
+                             }
+                             FU.d(uU, {
+                               A: () => oU,
+                               c: () => NU,
+ ... (14 more added lines; see GitHub link above)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24844-L24857` → after: `L31974-L31976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31974-L31976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31974-L31976) · [Before (L24844-L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24844-L24857)

```diff
-                 function DU(...oU) {
-                   if (oU[Ko[12]] = Ko[2], UU[-Ko[91]] >= UU[Ko[13]]) {
-                     function yU(...UU) {
-                       for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'z15u_~^alk9|QvLb{/7nBd(OqM)yi#T@H?[<S"G%+Ztg8fR,3.4;s=Y`PU6DIh:$JAc!}Wr]X*CEVwjxp&om0F>KN2e', UU[Ko[92]] = "" + (UU[Ko[2]] || ""), UU[Ko[4]] = UU[Ko[92]].length, UU[Ko[9]] = [], UU[Ko[33]] = Ko[2], UU[Ko[8]] = Ko[2],  … [truncated]
-                         if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[92]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                           if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                           else {
-                             so(UU[Ko[21]] += UU[Ko[25]] * Ko[27], UU[Ko[33]] |= UU[Ko[21]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[21]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                             do {
-                               so(UU[Ko[9]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[8]] -= Ko[10])
-                             } while (UU[Ko[8]] > Ko[21]);
-                             UU[Ko[21]] = -Ko[0]
-                           } return UU[Ko[21]] > -Ko[0] && UU[Ko[9]].push((UU[Ko[33]] | UU[Ko[21]] << UU[Ko[8]]) & Ko[11]), Fo(UU[Ko[9]])
-                     }
+                             function nU(UU) {
+                               return uU => !UU.test(uU.input.slice(0, uU.index))
+                             }
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24859-L24894` → after: `L31978-L31980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31978-L31980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31978-L31980) · [Before (L24859-L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24859-L24894)

```diff
-                     function qU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = yU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(qU(140))
-                   }
-                   if (so(oU[Ko[24]] = UU[Ko[14]][UU[-Ko[91]]] & Ko[11], UU[-Ko[91]]++), (oU[Ko[24]] & Ko[66]) == Ko[74]) return oU[Ko[24]] & Ko[18];
-                   throw Error(function(...UU) {
-                     return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                       for (so(UU[Ko[12]] = Ko[0], UU[Ko[24]] = 'D!H2Jh1`.,/kx5(6u;C_W$v&w?eI8+nZPbRyN]Sof|jK4F~lg3@[U7OT:#^Q>*q9z%Etip0Lc)Bd}{am<AG=s"rVMXY', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[78]] = UU[Ko[1]].length, UU[Ko[9]] = [], UU[Ko[33]] = Ko[2], UU[Ko[19]] = Ko[2], … [truncated]
-                         if (UU[Ko[25]] = UU[Ko[24]].indexOf(UU[Ko[1]][UU[-Ko[90]]]), UU[Ko[25]] !== -Ko[0])
-                           if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[25]];
-                           else {
-                             so(UU[Ko[26]] += UU[Ko[25]] * Ko[27], UU[Ko[33]] |= UU[Ko[26]] << UU[Ko[19]], UU[Ko[19]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                             do {
-                               so(UU[Ko[9]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[19]] -= Ko[10])
-                             } while (UU[Ko[19]] > Ko[21]);
- ... (20 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return UU.index > 0 && new RegExp(`[${uU}]`).test(UU.input[UU.index - 1])
+                             }
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24896-L24917` → after: `L31982-L32014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR31982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L31982-L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L31982-L32014) · [Before (L24896-L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24896-L24917)

```diff
-                     function RU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = qU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(RU(Ko[37]))
-                   }
-                   if (UU[-Ko[91]] == UU[Ko[13]]) return Ko[55];
-                   if (so(oU[Ko[93]] = UU[Ko[14]][UU[-Ko[91]]] & Ko[11], UU[-Ko[91]]++), (oU[Ko[93]] & Ko[74]) == Ko[2]) return oU[Ko[93]];
-                   if ((oU[Ko[93]] & Ko[91]) == Ko[66]) {
-                     if (so(oU[Ko[7]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[87]) << Ko[19] | oU[Ko[7]]), oU[Ko[3]] >= Ko[74]) return oU[Ko[3]];
-                     {
-                       function VU(...UU) {
-                         for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'nFS)i[D5rxqzowC6yTMvm9bQBXL+OIp:K&h`]dNuk}a!fJ.lReG^E|37Pjcs=tZ1>8HYWU$?Ag{0#"2*%;<,_/~4@(V', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[13]] = UU[Ko[1]].length, UU[Ko[41]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] = Ko[2], … [truncated]
-                           if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[1]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                             if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[25]];
-                             else {
-                               so(UU[Ko[26]] += UU[Ko[25]] * Ko[27], UU[Ko[7]] |= UU[Ko[26]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
- ... (6 more removed lines; see GitHub link above)
+                             function dU(UU, uU, FU) {
+                               return function(UU) {
+                                 return void 0 !== UU && "function" !== typeof UU
+                               }(FU) ? function(UU, uU, FU) {
+                                 const tU = uU.flags.replace(/[gy]/g, ""),
+                                   aU = new RegExp(`[^${FU}](?:${uU.source})`, `${tU}g`),
+                                   gU = [],
+                                   pU = FU => {
+                                     const tU = FU.index + FU[0].length;
+                                     return ("" === FU[0] ? WU(UU, uU, tU) : tU) - 1
+                                   },
+                                   nU = new RegExp(`(?:${uU.source})`, `${tU}y`).exec(UU);
+                                 if (nU) {
+                                   if (gU.push(nU), !uU.global) return gU;
+                                   aU.lastIndex = pU(nU)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24919-L24939` → after: `L32016-L32021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32016-L32021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32016-L32021) · [Before (L24919-L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24919-L24939)

```diff
-                       function kU(...UU) {
-                         return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = VU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                       }
-                       throw Error(kU(143))
-                     }
-                   }
-                   if ((oU[Ko[93]] & Ko[34]) == Ko[91]) {
-                     if (so(oU[Ko[7]] = DU(), oU[Ko[68]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[88]) << Ko[22] | oU[Ko[7]] << Ko[19] | oU[Ko[68]]), oU[Ko[3]] >= 2048) return yU(oU[Ko[3]]), oU[Ko[3]];
-                     {
-                       function MU(...UU) {
-                         for (so(UU[Ko[12]] = Ko[0], UU[Ko[101]] = 'OoCimVcQKeakSLA:,r1W+yf[_<7&BE{?jDIFZ.p"#(nR;$tl]`bNzGxdq6*PMTh}J2sXgH4U9u0%@~)^/=!v>8w53|Y', UU[Ko[99]] = "" + (UU[Ko[2]] || ""), UU[Ko[98]] = UU[Ko[99]].length, UU[-Ko[100]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] =  … [truncated]
-                           if (UU[Ko[102]] = UU[Ko[101]].indexOf(UU[Ko[99]][UU[Ko[3]]]), UU[Ko[102]] !== -Ko[0])
-                             if (UU[-Ko[103]] < Ko[2]) UU[-Ko[103]] = UU[Ko[102]];
-                             else {
-                               so(UU[-Ko[103]] += UU[Ko[102]] * Ko[27], UU[Ko[7]] |= UU[-Ko[103]] << UU[Ko[8]], UU[Ko[8]] += (UU[-Ko[103]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                               do {
- ... (5 more removed lines; see GitHub link above)
+                             function AU(UU, uU, FU, tU) {
+                               let aU = "",
+                                 gU = 0;
+                               for (const pU of dU(UU, uU, FU)) aU += UU.slice(gU, pU.index) + tU(pU), gU = pU.index + pU[0].length;
+                               return aU + UU.slice(gU)
+                             }
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L24941-L25042` → after: `L32023-L32028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32023-L32028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32023-L32028) · [Before (L24941-L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L24941-L25042)

```diff
-                       function ZU(...UU) {
-                         return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = MU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                       }
-                       throw Error(ZU(144))
-                     }
-                   }
-                   if ((248 & oU[Ko[93]]) == Ko[34] && (so(oU[Ko[7]] = DU(), oU[Ko[68]] = DU(), oU[Ko[26]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[21]) << Ko[89] | oU[Ko[7]] << Ko[22] | oU[Ko[68]] << Ko[19] | oU[Ko[26]]), oU[Ko[3]] >= Ko[81] && oU[Ko[3]] <= 1114111)) return oU[Ko[3]] … [truncated]
-                   throw Error(nU(Ko[96]))
-                 }
-                 so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = String.fromCharCode), so(UU[Ko[14]] = Ko[16], UU[Ko[13]] = Ko[16], UU[-Ko[91]] = Ko[16]), so(UU[Ko[2]].version = nU(146), UU[Ko[2]].encode = function(...UU) {
-                   for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = oU(UU[Ko[2]]), UU[-Ko[27]] = UU[Ko[0]].length, UU[Ko[13]] = -Ko[0], UU[Ko[9]] = Ko[16], UU[Ko[7]] = ""); ++UU[Ko[13]] < UU[-Ko[27]];) so(UU[Ko[9]] = UU[Ko[0]][UU[Ko[13]]], UU[Ko[7]] += RU(UU[Ko[9]]));
-                   return UU[Ko[7]]
-                 }, UU[Ko[2]].decode = function(...yU) {
-                   for (so(yU[Ko[12]] = Ko[0], UU[Ko[14]] = oU(yU[Ko[2]]), UU[Ko[13]] = UU[Ko[14]].length, UU[-Ko[91]] = Ko[2], yU[Ko[24]] = [], yU[Ko[1]] = Ko[16]);
-                     (yU[Ko[1]] = VU()) !== Ko[55];) yU[Ko[24]].push(yU[Ko[1]]);
-                   return function(...oU) {
- ... (86 more removed lines; see GitHub link above)
+                             function oU(UU, uU, FU) {
+                               const tU = [];
+                               let aU = 0;
+                               for (const gU of dU(UU, uU, FU)) tU.push(UU.slice(aU, gU.index)), aU = gU.index + gU[0].length;
+                               return [...tU, UU.slice(aU)]
+                             }
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25044-L25101` → after: `L32030-L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32030-L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32030-L32050) · [Before (L25044-L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25044-L25101)

```diff
-         function RU(UU, oU) {
-           const yU = buildCharMap(UU),
-             qU = buildCharMap(oU);
-           for (let RU in yU)
-             if (yU[RU] !== qU[RU]) return Go[35];
-           return Object.keys(yU).length !== Object.keys(qU).length ? Go[35] : Go[51]
-         }
- 
-         function DU(...UU) {
-           UU[Go[13]] = Go[2];
-           return VU(UU[Go[1]]) !== 1 / 0
-         }
- 
-         function VU(...UU) {
-           if (UU[Go[13]] = Go[2], !UU[Go[1]]) return -Go[2];
-           const oU = VU(UU[Go[1]].left),
- ... (42 more removed lines; see GitHub link above)
+                             function WU(UU, uU, FU) {
+                               var tU;
+                               return FU + (uU.unicode && (null !== (tU = UU.codePointAt(FU)) && void 0 !== tU ? tU : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 8186: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               e: () => tU,
+                               f: () => gU,
+                               h: () => aU,
+                               i: () => pU,
+                               j: () => NU,
+                               l: () => nU
+                             });
+                             const tU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               aU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               gU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25103-L25121` → after: `L32052-L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32052-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32052-L32075) · [Before (L25103-L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25103-L25121)

```diff
-           function ZU(...UU) {
-             return UU[Go[13]] = Go[2], typeof Oo[UU[Go[1]]] === Go[17] ? Oo[UU[Go[1]]] = MU(Jo[UU[Go[1]]]) : Oo[UU[Go[1]]]
-           }
-           return {
-             [ZU(118) + ZU(119)]: Go[35],
-             [Go[52]]: qU
-           }
-         }
-         const RU = yU[oU(120)](Go[43]),
-           VU = Do(qU) ? ko(qU, RU) : RU,
-           kU = DU[Go[39]][oU(Go[48])](VU[oU(Go[28])], VU[oU(Go[49]) + oU(Go[50])], VU[oU(Go[40]) + oU(Go[41])]);
-         return {
-           [oU(121) + oU(122)]: Go[51],
-           [Go[52]]: qU,
-           [oU(123) + oU(124)]: kU
-         }
- ... (3 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return nU(uU) > nU(UU) ? uU : UU
+                             }
+                           }, 8195: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               d: () => tU,
+                               g: () => gU,
+                               j: () => nU,
+                               m: () => dU
+                             });
+                             const tU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                                 length: 10
+                               }, ((UU, uU) => `Digit${uU}`)), ...Array.from({
+                                 length: 12
+                               }, ((UU, uU) => `F${uU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25123-L25125` → after: `L32077-L32080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32077-L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32077-L32080) · [Before (L25123-L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25123-L25125)

```diff
-     function bo(UU) {
-       return DU.ZT.from(Uint8Array.from(UU))
-     }
+                             function nU(UU) {
+                               return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : pU.has(UU) ? "symbol" : null
+                             }
+                             const NU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25127-L25129` → after: `L32082-L32177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32082-L32177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32082-L32177) · [Before (L25127-L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25127-L25129)

```diff
-     function xo(UU) {
-       return Array.from(UU)
-     }
+                             function dU(UU) {
+                               return 1 << NU.indexOf(UU)
+                             }
+                           }, 6686: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               d: () => aU,
+                               f: () => tU,
+                               i: () => gU
+                             });
+                             const tU = "/index/studio/replay-segment-urls",
+                               aU = 20,
+                               gU = 50
+                           }, 8188: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               e: () => EU,
+                               g: () => yU
+ ... (80 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25131-L25361` → after: `L32179-L32348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32179-L32348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32179-L32348) · [Before (L25131-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25131-L25361)

```diff
-     function No(UU, oU) {
-       return {
-         [UU]: {
-           x: oU
-         }
-       }
-     }
- 
-     function zo(UU) {
-       if (null === UU || "object" !== typeof UU || Array.isArray(UU)) return UU;
-       const oU = Object.keys(UU);
-       if (1 !== oU.length) return UU;
-       const yU = UU[oU[0]];
-       return null !== yU && "object" === typeof yU && !Array.isArray(yU) && "x" in yU ? yU.x : UU
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function yU(UU) {
+                               const uU = new DataView(UU),
+                                 FU = UU.byteLength < nU ? 0 : uU.getUint8(4);
+                               if (FU < pU || FU > gU || uU.getUint32(0, !0) !== aU) throw new Error(`Not a version ${pU}-${gU} replay telemetry chunk`);
+                               const hU = uU.getFloat64(5, !0),
+                                 EU = {
+                                   baseEpochMs: hU,
+                                   inputRecorded: FU >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 yU = UU => hU + uU.getUint32(UU, !0) / sU;
+                               let cU = nU;
+ ... (154 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25363-L25524` → after: `L32350-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32350-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32350-L32457) · [Before (L25363-L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25363-L25524)

```diff
-     function Ry(UU) {
-       var oU;
-       const yU = {
-           entities: So(UU.entities, (UU => {
-             const oU = Xo(UU, Ho.n, Wo),
-               yU = oU.type ? (0, qU.w)(oU.type) : null;
-             return yU && (oU.type = "Mesh", oU.meshKind = yU.meshKind, oU.meshOpts = yU.meshOpts), oU
-           })),
-           items: So(UU.items, (UU => Xo(UU, Ho.q, Lo))),
-           camera: {
-             ...UU.camera,
-             charging: null !== (oU = UU.camera.charging) && void 0 !== oU && oU
-           },
-           uiElements: Xo(UU.uiElements, Ho.B, ((UU, oU) => "string" === typeof oU ? JSON.parse(oU) : oU)),
-           environment: Xo(UU.environment, Ho.u, Lo),
-           structuralEvents: UU.structuralEvents.map((UU => {
- ... (146 more removed lines; see GitHub link above)
+                             function pU(UU) {
+                               const uU = [],
+                                 FU = [];
+                               for (const [aU, gU] of Object.entries(UU.values))
+                                 for (const [UU, tU] of Object.entries(gU)) tU > 0 && (uU.push(Number(aU), Number(UU)), FU.push(tU));
+                               const tU = gU(uU, FU, 2);
+                               return null === tU ? {
+                                 minX: UU.minX,
+                                 maxX: UU.maxX,
+                                 minZ: UU.minZ,
+                                 maxZ: UU.maxZ
+                               } : {
+                                 minX: tU.min[0],
+                                 maxX: tU.max[0],
+                                 minZ: tU.min[1],
+                                 maxZ: tU.max[1]
+ ... (92 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25526-L25528` → after: `L32459-L32461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32459-L32461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32459-L32461) · [Before (L25526-L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25526-L25528)

```diff
-         function ZU(UU) {
-           return typeof ky[UU] === Cy[14] ? ky[UU] = MU(My[UU]) : ky[UU]
-         }
+                             function sU(UU) {
+                               return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                             }
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25530-L25548` → after: `L32463-L32471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32463-L32471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32463-L32471) · [Before (L25530-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25530-L25548)

```diff
-         function nU() {
-           function UU(...UU) {
-             return UU[Cy[13]] = Cy[2], typeof ky[UU[Cy[1]]] === Cy[14] ? ky[UU[Cy[1]]] = function(...UU) {
-               for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'jeOqhbTJLkYoSaDCftrsVcFgZKpRNAInQUGPBHXmliWEMdwz}5?1&+%],6|90=)@_.`~"!7*4<v#:[{>(/$x;8u32^y', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[Cy[81]] = UU[Cy[0]].length, UU[Cy[16]] = [], UU[Cy[35]] = Cy[1], UU[Cy[58]] = Cy[1], UU[Cy[3 … [truncated]
-                 if (UU[Cy[32]] = UU[Cy[2]].indexOf(UU[Cy[0]][UU[-Cy[80]]]), UU[Cy[32]] !== -Cy[2])
-                   if (UU[Cy[33]] < Cy[1]) UU[Cy[33]] = UU[Cy[32]];
-                   else {
-                     ey(UU[Cy[33]] += UU[Cy[32]] * Cy[34], UU[Cy[35]] |= UU[Cy[33]] << UU[Cy[58]], UU[Cy[58]] += (UU[Cy[33]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                     do {
-                       ey(UU[Cy[16]].push(UU[Cy[35]] & Cy[12]), UU[Cy[35]] >>= Cy[11], UU[Cy[58]] -= Cy[11])
-                     } while (UU[Cy[58]] > Cy[7]);
-                     UU[Cy[33]] = -Cy[2]
-                   } return UU[Cy[33]] > -Cy[2] && UU[Cy[16]].push((UU[Cy[35]] | UU[Cy[33]] << UU[Cy[58]]) & Cy[12]), Ky(UU[Cy[16]])
-             }(My[UU[Cy[1]]]) : ky[UU[Cy[1]]]
-           }! function(...UU) {
-             function oU(...UU) {
- ... (3 more removed lines; see GitHub link above)
+                             function GU(UU, uU, FU) {
+                               if (UU <= 0 || UU < uU.hiddenBelow) return 0;
+                               if (FU <= 0) return 1;
+                               const tU = Math.min(1, KU(UU, uU) / FU),
+                                 aU = tU * tU;
+                               return aU < vU ? 0 : aU
+                             }
+                             const PU = [62, 82, 106],
+                               hU = [.16, .55];
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25550-L25570` → after: `L32473-L32490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32473-L32490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32473-L32490) · [Before (L25550-L25570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25550-L25570)

```diff
-             function yU(...UU) {
-               if (UU[Cy[13]] = Cy[2], UU[Cy[1]] >= Cy[47] && UU[Cy[1]] <= Cy[86]) {
-                 function oU(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[20]] = 'xPmGjHlcaoEDidMC(Jw]|rZ{<k7I@zF35U0Q/gN_BV>`Rv}$q2p=)+n1,K#&"XA:8?4S*[sy!9h6TL^Ou.;WYbtfe~%', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[Cy[87]] = UU[Cy[0]].length, UU[Cy[10]] = [], UU[Cy[8]] = Cy[1], UU[Cy[58]] = Cy[1], UU[ … [truncated]
-                     if (UU[Cy[89]] = UU[Cy[20]].indexOf(UU[Cy[0]][UU[-Cy[88]]]), UU[Cy[89]] !== -Cy[2])
-                       if (UU[Cy[7]] < Cy[1]) UU[Cy[7]] = UU[Cy[89]];
-                       else {
-                         ey(UU[Cy[7]] += UU[Cy[89]] * Cy[34], UU[Cy[8]] |= UU[Cy[7]] << UU[Cy[58]], UU[Cy[58]] += (UU[Cy[7]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                         do {
-                           ey(UU[Cy[10]].push(UU[Cy[8]] & Cy[12]), UU[Cy[8]] >>= Cy[11], UU[Cy[58]] -= Cy[11])
-                         } while (UU[Cy[58]] > Cy[7]);
-                         UU[Cy[7]] = -Cy[2]
-                       } return UU[Cy[7]] > -Cy[2] && UU[Cy[10]].push((UU[Cy[8]] | UU[Cy[7]] << UU[Cy[58]]) & Cy[12]), Ky(UU[Cy[10]])
-                 }
- 
-                 function yU(...UU) {
- ... (5 more removed lines; see GitHub link above)
+                             function EU(UU, uU) {
+                               if (UU <= 0 || UU < uU.hiddenBelow) return 0;
+                               const [FU, tU] = hU;
+                               return FU + (tU - FU) * KU(UU, uU)
+                             }
+                             const yU = 5;
+ 
+                             function cU() {
+                               const [UU, uU] = hU;
+                               return `linear-gradient(to right, ${Array.from({length:yU},((FU,tU)=>{var aU;return`
+                               rgb($ {
+                                 (aU = UU + (uU - UU) * tU / (yU - 1), [0, 1, 2].map((UU => Math.round(LU[UU] + (PU[UU] - LU[UU]) * aU)))).join(", ")
+                               }) $ {
+                                 tU / yU * 100
+                               } % $ {
+                                 (tU + 1) / yU * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25572-L25574` → after: `L32492-L32522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32492-L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32492-L32522) · [Before (L25572-L25574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25572-L25574)

```diff
-             function qU(...oU) {
-               return oU[Cy[13]] = Cy[19], UU[Cy[20]](oU[Cy[1]] >> oU[Cy[2]] & Cy[21] | Cy[49])
-             }
+                             function zU() {
+                               return `linear-gradient(to right, ${xU.map(((UU,uU)=>`rgb(${UU[0]}, ${UU[1]}, ${UU[2]}) ${uU/(xU.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 6690: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               A: () => nU,
+                               B: () => JU,
+                               C: () => AU,
+                               F: () => NU,
+                               G: () => iU,
+                               H: () => pU,
+                               e: () => dU,
+                               h: () => GU,
+                               i: () => hU,
+                               j: () => sU,
+                               k: () => zU,
+ ... (15 more added lines; see GitHub link above)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25576-L25579` → after: `L32524-L32540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32524-L32540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32524-L32540) · [Before (L25576-L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25576-L25579)

```diff
-             function RU(oU) {
-               var RU;
-               return (oU & Cy[91]) == Cy[1] ? UU[Cy[20]](oU) : (RU = "", (oU & Cy[92]) == Cy[1] ? RU = UU[Cy[20]](oU >> Cy[22] & Cy[50] | Cy[62]) : (oU & Cy[93]) == Cy[1] ? ey(yU(oU), RU = UU[Cy[20]](oU >> Cy[24] & Cy[51] | Cy[65]), RU += qU(oU, Cy[22])) : (oU & Cy[94]) == Cy[1]  … [truncated]
-             }
+                             function pU(UU) {
+                               const uU = UU.plays.data.length,
+                                 FU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                               return UU.plays.data.map(((tU, pU) => {
+                                 const nU = UU.totalDurationMs.data[pU],
+                                   NU = UU.playtimeSamples.data[pU];
+                                 return {
+                                   dateMs: FU - (uU - 1 - pU) * aU,
+                                   plays: tU,
+                                   uniquePlayers: UU.uniquePlayers.data[pU],
+                                   avgSessionMs: gU(nU, NU),
+                                   totalDurationMs: nU,
+                                   playtimeSamples: NU,
+                                   sessionsPerPlayer: UU.sessionsPerPlayer.data[pU]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25581-L25603` → after: `L32542-L32544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32542-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32542-L32544) · [Before (L25581-L25603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25581-L25603)

```diff
-             function DU(...oU) {
-               if (oU[Cy[13]] = Cy[1], UU[Cy[0]] >= UU[Cy[76]]) {
-                 function yU(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'kDR/&tLxM3C;J+Xp@u7!6<%:VI^Zj=~$gHG}8]o>qT*9zd?fwy2Qe_51hbm{W|40sU",i`BAv[(Kl#cYn)aFSrPNOE.', UU[Cy[0]] = "" + (UU[Cy[1]] || ""), UU[-Cy[96]] = UU[Cy[0]].length, UU[Cy[16]] = [], UU[Cy[8]] = Cy[1], UU[-Cy[98]] = Cy[1], UU … [truncated]
-                     if (UU[-Cy[97]] = UU[Cy[2]].indexOf(UU[Cy[0]][UU[Cy[3]]]), UU[-Cy[97]] !== -Cy[2])
-                       if (UU[Cy[7]] < Cy[1]) UU[Cy[7]] = UU[-Cy[97]];
-                       else {
-                         ey(UU[Cy[7]] += UU[-Cy[97]] * Cy[34], UU[Cy[8]] |= UU[Cy[7]] << UU[-Cy[98]], UU[-Cy[98]] += (UU[Cy[7]] & Cy[36]) > Cy[37] ? Cy[38] : Cy[39]);
-                         do {
-                           ey(UU[Cy[16]].push(UU[Cy[8]] & Cy[12]), UU[Cy[8]] >>= Cy[11], UU[-Cy[98]] -= Cy[11])
-                         } while (UU[-Cy[98]] > Cy[7]);
-                         UU[Cy[7]] = -Cy[2]
-                       } return UU[Cy[7]] > -Cy[2] && UU[Cy[16]].push((UU[Cy[8]] | UU[Cy[7]] << UU[-Cy[98]]) & Cy[12]), Ky(UU[Cy[16]])
-                 }
- 
-                 function qU(...UU) {
- ... (7 more removed lines; see GitHub link above)
+                             function nU(UU, uU) {
+                               return UU.slice(Math.max(0, UU.length - uU))
+                             }
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L25605-L26938` → after: `L32546-L32551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32546-L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32546-L32551) · [Before (L25605-L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L25605-L26938)

```diff
-             function VU(...oU) {
-               if (oU[Cy[13]] = Cy[1], ey(oU[Cy[76]] = Cy[15], oU[-Cy[63]] = Cy[15], oU[Cy[35]] = Cy[15], oU[Cy[58]] = Cy[15], oU[-Cy[102]] = Cy[15]), UU[Cy[0]] > UU[Cy[76]]) throw Error(ZU(116));
-               if (UU[Cy[0]] == UU[Cy[76]]) return Cy[27];
-               if (ey(oU[Cy[76]] = UU[Cy[10]][UU[Cy[0]]] & Cy[12], UU[Cy[0]]++), (oU[Cy[76]] & Cy[49]) == Cy[1]) return oU[Cy[76]];
-               if ((oU[Cy[76]] & Cy[65]) == Cy[62]) {
-                 if (ey(oU[-Cy[63]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[50]) << Cy[22] | oU[-Cy[63]]), oU[-Cy[102]] >= Cy[49]) return oU[-Cy[102]];
-                 throw Error(ZU(Cy[103]))
-               }
-               if ((oU[Cy[76]] & Cy[18]) == Cy[65]) {
-                 if (ey(oU[-Cy[63]] = DU(), oU[Cy[35]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[51]) << Cy[24] | oU[-Cy[63]] << Cy[22] | oU[Cy[35]]), oU[-Cy[102]] >= Cy[104]) return yU(oU[-Cy[102]]), oU[-Cy[102]];
-                 throw Error(ZU(Cy[103]))
-               }
-               if ((oU[Cy[76]] & Cy[105]) == Cy[18] && (ey(oU[-Cy[63]] = DU(), oU[Cy[35]] = DU(), oU[Cy[58]] = DU(), oU[-Cy[102]] = (oU[Cy[76]] & Cy[7]) << Cy[52] | oU[-Cy[63]] << Cy[24] | oU[Cy[35]] << Cy[22] | oU[Cy[58]]), oU[-Cy[102]] >= Cy[45] && oU[-Cy[102]] <= Cy[106])) retu … [truncated]
-               throw Error(function(...UU) {
-                 return UU[Cy[13]] = Cy[2], typeof ky[UU[Cy[1]]] === Cy[14] ? ky[UU[Cy[1]]] = function(...UU) {
-                   for (ey(UU[Cy[13]] = Cy[2], UU[Cy[2]] = 'x1#^~o5Z>AHP[u<b*;dST+z7]%._n36=Bh`Gq}LDKs{QFC8MmyI$Y?R&j9ikteE,Vv/clwf":OJ4W)a02(gprUN!|@X', UU[Cy[19]] = "" + (UU[Cy[1]] || ""), UU[Cy[99]] = UU[Cy[19]].length, UU[Cy[10]] = [], UU[Cy[35]] = Cy[1], UU[-Cy[101]] = Cy[1], … [truncated]
- ... (1318 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return UU.map((UU => ({
+                                 dateMs: UU.dateMs,
+                                 value: UU[uU]
+                               })))
+                             }
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26940-L26943` → after: `L32553-L32559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32553-L32559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32553-L32559) · [Before (L26940-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L26940-L26943)

```diff
-     function YU(UU) {
-       var oU;
-       return "string" === typeof UU && OU && null !== (oU = aU.get(UU.toLowerCase())) && void 0 !== oU ? oU : null
-     }
+                             function dU(UU, uU) {
+                               const FU = uU.bucketMinutes * tU,
+                                 aU = uU.ccuEndBucketMs - (UU - 1) * FU;
+                               return Array.from({
+                                 length: UU
+                               }, ((UU, uU) => aU + uU * FU))
+                             }
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L26945-L27168` → after: `L32561-L32587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32561-L32587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32561-L32587) · [Before (L26945-L27168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L26945-L27168)

```diff
-     function QU(UU) {
-       return JU.add(UU), () => {
-         JU.delete(UU)
-       }
-     }
-   },
-   39530: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       for (let yU = 0; yU < UU.length; yU++)
-         if (UU[yU].identifier === oU) return UU[yU];
-       return null
-     }
- 
-     function RU(UU, oU) {
-       return null !== qU(UU, oU)
-     }
- ... (208 more removed lines; see GitHub link above)
+                             function AU(UU, uU) {
+                               const FU = dU(UU.data.length, uU);
+                               return UU.data.map(((UU, uU) => ({
+                                 dateMs: FU[uU],
+                                 value: UU
+                               })))
+                             }
+                             const oU = 7,
+                               WU = 12,
+                               KU = 48,
+                               xU = 8;
+ 
+                             function LU(UU, uU) {
+                               let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const tU = UU.reduce(((UU, uU) => {
+                                 var FU, tU, aU, gU;
+ ... (11 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27170-L27172` → after: `L32589-L32591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32589-L32591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32589-L32591) · [Before (L27170-L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27170-L27172)

```diff
-     function PU() {
-       return document.documentElement.classList.contains(kU.l)
-     }
+                             function eU(UU, uU) {
+                               return bU(Math.max(0, ...UU.map((UU => uU(UU).length))))
+                             }
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27174-L27301` → after: `L32593-L32622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32593-L32622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32593-L32622) · [Before (L27174-L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27174-L27301)

```diff
-     function pU(UU) {
-       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
-         width: UU.offsetWidth,
-         height: UU.offsetHeight
-       }
-     }
- 
-     function mU(UU, oU) {
-       const yU = UU => Math.min(65535, Math.round(4 * UU));
-       return (yU(UU) | yU(oU) << 16) >>> 0
-     }
- 
-     function CU(UU) {
-       return {
-         x: UU.left + UU.width / 2,
-         y: UU.top + UU.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                             function bU(UU) {
+                               return Math.max(KU, Math.ceil(UU * oU) + WU)
+                             }
+                             const qU = [1, 2, 5],
+                               CU = 6;
+ 
+                             function vU(UU, uU) {
+                               if (!(UU > 0)) return;
+                               const FU = 10 ** Math.floor(Math.log10(UU / CU)),
+                                 tU = uU ? FU : Math.max(1, FU);
+                               let aU;
+                               for (const nU of [tU, 10 * tU])
+                                 for (const FU of qU) {
+                                   const tU = FU * nU;
+                                   if (!uU && !Number.isInteger(tU)) continue;
+                                   const gU = Math.ceil(UU / tU - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27303-L27500` → after: `L32624-L32643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32624-L32643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32624-L32643) · [Before (L27303-L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27303-L27500)

```diff
-     function VU(UU, oU) {
-       return {
-         ...DU(UU, oU),
-         help: oU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
-       }
-     }
- 
-     function kU(UU) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${UU}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function iU(UU, uU) {
+                               const FU = UU.reduce(((UU, uU) => UU + uU), 0);
+                               if (0 === FU) return null;
+                               let tU = FU;
+                               const aU = UU.map(((UU, uU) => {
+                                 const aU = {
+                                   minute: uU,
+                                   percent: tU / FU * 100,
+                                   sessions: tU
+                                 };
+                                 return tU -= UU, aU
+                               }));
+                               return {
+                                 totalSessions: FU,
+                                 maxBucketMinute: uU,
+                                 points: aU
+ ... (4 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27502-L27747` → after: `L32645-L32657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32645-L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32645-L32657) · [Before (L27502-L27747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27502-L27747)

```diff
-     function MU(UU) {
-       const oU = [],
-         yU = new Set,
-         qU = UU => {
-           if (yU.has(UU)) return;
-           const RU = kU[UU];
-           if (RU) {
-             yU.add(UU);
-             for (const UU of RU.dependencies) qU(UU);
-             oU.push(UU)
-           }
-         };
-       for (const RU of UU) qU(RU);
-       return oU
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function PU(UU, uU) {
+                               var FU, tU;
+                               return null !== (FU = null === (tU = UU[uU]) || void 0 === tU ? void 0 : tU.percent) && void 0 !== FU ? FU : null
+                             }
+ 
+                             function hU(UU) {
+                               const uU = UU.points.findIndex((UU => UU.percent <= 50));
+                               return {
+                                 percentStayedSessions: PU(UU.points, sU),
+                                 percentLongSessions: PU(UU.points, GU),
+                                 medianMinute: -1 === uU ? UU.maxBucketMinute : uU
+                               }
+                             }
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27749-L27751` → after: `L32659-L32661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32659-L32661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32659-L32661) · [Before (L27749-L27751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27749-L27751)

```diff
-     function VU(UU) {
-       return "string" !== typeof UU ? UU : Object.hasOwn(DU, UU) ? DU[UU] : null
-     }
+                             function EU(UU) {
+                               return `${Math.round(UU)}%`
+                             }
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27753-L27755` → after: `L32663-L32665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32663-L32665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32663-L32665) · [Before (L27753-L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27753-L27755)

```diff
-     function kU(UU, oU, yU) {
-       return Math.min(yU, Math.max(oU, UU))
-     }
+                             function yU(UU) {
+                               return `${UU.toFixed(1)}%`
+                             }
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L27757-L27806` → after: `L32667-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR32667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L32667-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/110.js#L32667-L32742) · [Before (L27757-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/110.js#L27757-L27806)

```diff
-     function MU(UU) {
-       const oU = kU(UU.durationMs, 10, 500),
-         yU = kU(UU.attackMs, 0, oU),
-         {
-           intonation: RU
-         } = UU;
-       return {
-         waveform: qU.includes(UU.waveform) ? UU.waveform : "sine",
-         pitchHz: kU(UU.pitchHz, 20, 4e3),
-         glideSemitones: kU(UU.glideSemitones, -24, 24),
-         durationMs: oU,
-         attackMs: yU,
-         releaseMs: kU(UU.releaseMs, 0, oU - yU),
-         lowpassHz: null === UU.lowpassHz ? null : kU(UU.lowpassHz, 20, 2e4),
-         volume: kU(UU.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function cU(UU, uU) {
+                               return UU >= uU ? `${UU}m+` : `${UU}m`
+                             }
+ 
+                             function zU(UU) {
+                               return Math.round(UU).toLocaleString("en-US")
+                             }
+ 
+                             function JU(UU) {
+                               return {
+                                 avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                                 avgSessionMs: gU(UU.totalDurationMs, UU.playtimeSamples),
+                                 sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                               }
+                             }
+ 
+ ... (60 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L7)

```diff
-   6277: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => eU,
-       g: () => wU
+   6402: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => tU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L9-L871` → after: `L8-L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L8-L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/111.js#L8-L4553) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/111.js#L9-L871)

```diff
-     var qU = yU(1644),
-       RU = yU(28);
-     var DU = yU(411);
-     var VU = yU(734);
-     var kU = yU(3725),
-       MU = yU(6282),
-       ZU = yU(6307),
-       nU = yU(6316);
-     class TU {
-       constructor(UU, oU, yU, qU, RU, DU) {
-         this.id = UU, this.type = oU, this.parameters = yU, this.tearDownNotification = qU, this.onDonePromise = RU, this.resolveRequest = DU
-       }
-     }
-     const hU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class PU {
-       constructor(UU, oU, yU, qU, RU, DU) {
- ... (847 more removed lines; see GitHub link above)
+     const tU = String.raw`export interface GameApi {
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
+ ... (4530 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 271];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L646) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L4)

```diff
-   44128: (UU, oU, yU) => {
+   39879: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => mU,
+       g: () => TU
+     });
+     var tU = FU(55),
+       aU = FU(2400),
+       gU = FU(39888),
+       pU = FU.n(gU),
+       nU = FU(6053),
+       NU = FU(2363),
+       dU = FU(1789),
+       AU = FU(101),
+       oU = FU(121),
+       WU = FU(384),
+       KU = FU(1331),
+ ... (627 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L9` → after: `L853-L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L853-L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L853-L27160) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L9)

```diff
-     let qU = Number.NEGATIVE_INFINITY;
+     var tU = FU(55),
+       aU = FU(25),
+       gU = FU(34);
+     let pU = null;
+     async function nU() {
+       var UU, uU;
+       return pU ??= Promise.resolve().then((() => FU(1345))).then((UU => UU.userContextManager)), null !== (UU = null === (uU = (await pU).peekCurrentUserContextOwner()) || void 0 === uU ? void 0 : uU.whamm) && void 0 !== UU ? UU : null
+     }
+     class NU {
+       constructor(UU) {
+         this.storageKey = UU, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = UU => (this.listen(), this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         })
+       }
+       get() {
+         var UU, uU;
+ ... (26292 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L12` → after: `L27163-L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27163-L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27163-L27453) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L12)

```diff
-       qU = performance.now()
+       return nU.e.errorWithCode("Left the game while it loaded", gU.i.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         oU: !0
+       })
+     }
+ 
+     function MU(UU, uU, FU, aU, gU) {
+       const pU = XU(UU);
+       !(0, tU.Q)(pU) && (0, GU.k)() && bU.e.getLobbyKnownPlayers(FU, uU, pU).then((UU => {
+         !0 !== (null === aU || void 0 === aU ? void 0 : aU.aborted) && (0, GU.o)(UU.knownPlayers, gU)
+       })).catch((UU => {
+         console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === aU || void 0 === aU ? void 0 : aU.aborted) && (0, GU.o)([], gU)
+       }))
+     }
+ 
+     function XU(UU) {
+ ... (275 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L16` → after: `L27457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27457) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L16)

```diff
-       return oU - qU <= UU
+       return null !== tU(UU, uU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19` → after: `L27464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27464) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L19)

```diff
-   6282: (UU, oU, yU) => {
+   40200: (UU, uU, FU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22-L25` → after: `L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27467) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L22-L25)

```diff
-       E: () => KU,
-       H: () => VU,
-       I: () => kU,
-       J: () => OU,
+       b: () => NU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27-L28` → after: `L27469-L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27469-L27470) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L27-L28)

```diff
-       e: () => eU,
-       i: () => AU,
+       g: () => nU,
+       k: () => ZU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L32` → after: `L27476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27476) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L32)

```diff
-       s: () => FU,
+       r: () => QU,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L34-L35` → after: `L27478-L27632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27478-L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27478-L27632) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L34-L35)

```diff
-       w: () => JU,
-       x: () => GU
+       v: () => IU,
+       y: () => jU
+     });
+     var tU = FU(34);
+     const aU = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       gU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       nU = gU.filter((UU => "docsButton" !== UU)),
+       NU = pU.filter((UU => "aiHelperButton" !== UU)),
+       dU = "codeEditorTutorials",
+       AU = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+ ... (139 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L37` → after: `L27634-L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27634-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27634-L27643) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L37)

```diff
-     var qU = yU(6290);
+     var tU = FU(22),
+       aU = FU(3850),
+       gU = FU(3855),
+       pU = FU(3862),
+       nU = FU(4003),
+       NU = FU(25);
+ 
+     function dU(UU, uU) {
+       return (!(0, pU.d)() || 0 === UU && 0 === uU) && (0, gU.A)(aU.j.Joystick, 0, UU, uU, 0)
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L39-L41` → after: `L27645-L27651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27645-L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27645-L27651) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L39-L41)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L46` → after: `L27655-L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27655-L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27655-L27665) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L46)

```diff
-       DU = null !== UU && void 0 !== UU ? UU : RU
+       return UU.classList.contains("TouchKeyHit") && KU() ? null : UU.firstElementChild
+     }
+ 
+     function WU(UU) {
+       return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
+         whole: !KU(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: xU(oU(UU))
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L50` → after: `L27669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27669) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L50)

```diff
-       return DU
+       return document.documentElement.classList.contains(nU.l)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L63-L64` → after: `L27673-L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27673-L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27673-L27675) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L63-L64)

```diff
-       return MU.add(UU), () => {
-         MU.delete(UU)
+       return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
+         width: UU.offsetWidth,
+         height: UU.offsetHeight
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L69-L73` → after: `L27680-L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27680-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27680-L27681) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L69-L73)

```diff
-       for (const qU of MU) try {
-         qU(UU)
-       } catch (yU) {
-         oU(yU)
-       }
+       const FU = UU => Math.min(65535, Math.round(4 * UU));
+       return (FU(UU) | FU(uU) << 16) >>> 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L77-L78` → after: `L27685-L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27685-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27685-L27750) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L77-L78)

```diff
-       return ZU.add(UU), () => {
-         ZU.delete(UU)
+       return {
+         x: UU.left + UU.width / 2,
+         y: UU.top + UU.height / 2,
+         radius: Math.min(UU.width, UU.height) / 2
+       }
+     }
+     const bU = new class {
+       constructor(UU) {
+         this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(UU, uU) {
+         let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         uU ? this.elements.set(UU, {
+           element: uU,
+           hidden: FU
+         }) : this.elements.delete(UU), this.measureOne(UU)
+ ... (50 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L83-L88` → after: `L27774-L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27774-L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27774-L27797) · [Before (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L83-L88)

```diff
-       const yU = nU < 0 ? 0 : UU - nU;
-       nU = UU;
-       for (const RU of ZU) try {
-         RU(yU)
-       } catch (qU) {
-         oU(qU)
+       return "download" === UU ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L92-L94` → after: `L27801-L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27801-L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27801-L27804) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L92-L94)

```diff
-     function lU(UU) {
-       return TU.add(UU), () => {
-         TU.delete(UU)
+     function pU(UU, uU) {
+       return {
+         ...gU(UU, uU),
+         help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L99-L100` → after: `L27809-L27816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27809-L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27809-L27816) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L99-L100)

```diff
-       return hU.add(UU), () => {
-         hU.delete(UU)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${UU}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L105-L106` → after: `L27820-L27831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27820-L27831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27820-L27831) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L105-L106)

```diff
-     function aU(UU) {
-       rU += UU
+     function NU(UU, uU) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: UU.code
+         },
+         discordLink: uU,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L110-L111` → after: `L27835-L27843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27835-L27843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27835-L27843) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L110-L111)

```diff
-       const UU = rU;
-       return rU = 0, UU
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L114-L116` → after: `L27846-L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27846-L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27846-L27856) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L114-L116)

```diff
-     function JU(UU) {
-       return mU.add(UU), () => {
-         mU.delete(UU)
+     function AU(UU, uU, FU) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: UU.reason
+         },
+         discordLink: null === UU.name,
+         confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L121-L123` → after: `L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27866) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L121-L123)

```diff
-       return CU.add(UU), () => {
-         CU.delete(UU)
-       }
+       return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L126-L127` → after: `L27883-L27884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27883-L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27883-L27884) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L126-L127)

```diff
-     function YU() {
-       PU = 0, pU = 0, nU = -1
+     function aU(UU) {
+       return `${tU}${UU}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L130-L134` → after: `L27887-L27888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27887-L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27887-L27888) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L130-L134)

```diff
-     function QU(UU, oU) {
-       if ("paced" === UU) return pU += oU, null;
-       if ("drawn" !== UU && "skipped" !== UU) return null;
-       const yU = oU + pU;
-       return pU = 0, yU
+     function gU(UU) {
+       return UU.slice(tU.length)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L137-L167` → after: `L27891-L27896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27891-L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27891-L27896) · [Before (L137-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L137-L167)

```diff
-     function AU(UU, oU, yU, RU) {
-       const DU = (0, qU.h)(oU),
-         VU = UU > 0 ? performance.now() : 0;
-       for (let qU = 0; qU < UU; qU++)
-         for (const UU of mU) try {
-           UU()
-         } catch (kU) {
-           RU(kU)
-         }
-       if (UU > 0 && aU(performance.now() - VU), null !== yU) {
-         for (const UU of TU) try {
-           UU(yU)
-         } catch (kU) {
-           RU(kU)
-         }
-         PU += yU
- ... (15 more removed lines; see GitHub link above)
+     function pU(UU) {
+       return UU.startsWith(aU("game-server-"))
+     }
+ 
+     function nU(UU) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L170` → after: `L27900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27900) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L170)

```diff
-   44104: (UU, oU, yU) => {
+   39800: (UU, uU, FU) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L175-L182` → after: `L27917-L28013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R27917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L27917-L28013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L27917-L28013) · [Before (L175-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L175-L182)

```diff
-       stop: () => qU,
-       fade: () => qU,
-       rate: () => qU,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => qU,
-       setPannerAttr: () => qU,
-       setPosition: () => qU
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       aU = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+ ... (81 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L185` → after: `L28016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28016) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L185)

```diff
-   6307: (UU, oU, yU) => {
+   40149: (UU, uU, FU) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L189` → after: `L28019-L28026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28019-L28026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28019-L28026) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L189)

```diff
-       g: () => kU
+       f: () => nU,
+       h: () => pU,
+       j: () => gU,
+       l: () => dU,
+       o: () => AU,
+       r: () => xU,
+       s: () => KU,
+       w: () => WU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L191-L192` → after: `L28028-L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28028-L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28028-L28029) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L191-L192)

```diff
-     var qU = yU(3725),
-       RU = yU(6314);
+     var tU = FU(1487);
+     const aU = ["quickjs", "ses"];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L195-L199` → after: `L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28032) · [Before (L195-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L195-L199)

```diff
-       let {
-         action: oU,
-         flags: yU
-       } = UU;
-       return "mid-fire" === oU && 0 !== (yU & qU.b.AltLeftClick)
+       return aU.includes(UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L204-L206` → after: `L28036-L28040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28036-L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28036-L28040) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L204-L206)

```diff
-       return VU.add(UU), () => {
-         VU.delete(UU)
-       }
+       return UU === tU.g || UU === tU.i
+     }
+ 
+     function nU(UU, uU) {
+       return UU === tU.g && uU === tU.i || UU === tU.i && uU === tU.g
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L210-L219` → after: `L28044-L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28044-L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28044-L28046) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L210-L219)

```diff
-       const oU = RU.d[255 & UU];
-       if (void 0 === oU) return;
-       const yU = UU >>> 8 & 255,
-         DU = {
-           action: oU,
-           down: 0 !== (yU & qU.b.Down),
-           flags: yU,
-           press: UU >>> 16
-         };
-       for (const qU of VU) qU(DU)
+       const uU = tU.i in UU,
+         FU = tU.g in UU;
+       return uU && FU ? null : uU ? tU.i : FU ? tU.g : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L221-L512` → after: `L28048-L28059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28048-L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28048-L28059) · [Before (L221-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L221-L512)

```diff
-   },
-   6314: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       h: () => DU,
-       l: () => VU,
-       n: () => qU,
-       o: () => kU
-     });
-     const qU = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
- ... (276 more removed lines; see GitHub link above)
+ 
+     function dU(UU, uU, FU) {
+       const tU = `${uU}/`;
+       return UU.filter((UU => UU.startsWith(tU))).map((UU => [UU, `${FU}/${UU.slice(tU.length)}`]))
+     }
+ 
+     function AU(UU, uU) {
+       let FU = 0;
+       for (const [tU, aU] of Object.entries(UU)) tU !== uU && (FU += aU.length);
+       return FU
+     }
+     const oU = "@plugins/";
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L515-L520` → after: `L28062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28062) · [Before (L515-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L515-L520)

```diff
-       VU = !0;
-       try {
-         UU()
-       } finally {
-         VU = !1
-       }
+       return `${oU}${UU}`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L524-L538` → after: `L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28066) · [Before (L524-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L524-L538)

```diff
-       if (VU) return !1;
-       switch (UU) {
-         case qU.R.MouseDown:
-         case qU.R.MouseUp:
-         case qU.R.TouchStart:
-         case qU.R.TouchEnd:
-         case qU.R.TouchCancel:
-         case qU.R.TouchButton:
-           return !0;
-         case qU.R.KeyDown:
-         case qU.R.KeyUp:
-           return 0 === (oU & RU.e.Repeat) && !(0, DU.g)(document.activeElement);
-         default:
-           return !1
-       }
+       return `/node_modules/@plugins/${UU}/${uU}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L542-L544` → after: `L28070-L28074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28070-L28074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28070-L28074) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L542-L544)

```diff
-       kU || (kU = !0, queueMicrotask((() => {
-         kU = !1, UU()
-       })))
+       if (!UU.startsWith(oU)) return null;
+       const uU = UU.slice(oU.length);
+       return function(UU) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(UU)
+       }(uU) ? uU : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L547` → after: `L28077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28077) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L547)

```diff
-   6316: (UU, oU, yU) => {
+   40153: (UU, uU, FU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L551` → after: `L28082-L28083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28082-L28083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28082-L28083) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L551)

```diff
-       k: () => ZU
+       h: () => NU,
+       i: () => gU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L553-L555` → after: `L28085-L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28085-L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28085-L28088) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L553-L555)

```diff
-     var qU = yU(3725),
-       RU = yU(3730);
-     const DU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var tU = FU(3884);
+     const aU = 5,
+       gU = "[SCHEMATIC]",
+       pU = 1024e4;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L558` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28091) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L558)

```diff
-       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !DU.has(UU.type))
+       return UU.endsWith(".bloxdschem") && (0, tU.p)(UU.slice(0, -11) + ".ts") && UU.length <= 64
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L562-L592` → after: `L28095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28095) · [Before (L562-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L562-L592)

```diff
-       let oU = null;
-       const yU = yU => {
-           const RU = VU(yU);
-           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
-         },
-         RU = UU => {
-           yU(UU.target)
-         },
-         DU = UU => {
-           yU(UU.relatedTarget)
-         },
-         kU = () => {
-           yU(document.activeElement)
-         },
-         MU = {
-           capture: !0,
- ... (15 more removed lines; see GitHub link above)
+       return Object.fromEntries(Object.keys(UU).map((UU => [UU, gU])))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L595-L601` → after: `L28098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28098) · [Before (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L595-L601)

```diff
-   44193: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     const qU = 2e3
-   },
-   44201: (UU, oU, yU) => {
+   6484: (UU, uU, FU) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L603-L605` → after: `L28100-L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28100-L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28100-L28104) · [Before (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L603-L605)

```diff
-       b: () => VU,
-       f: () => DU,
-       h: () => RU
+       c: () => aU,
+       g: () => tU,
+       i: () => gU,
+       k: () => NU,
+       m: () => pU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L607` → after: `L28106-L28245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28106-L28245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28106-L28245) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L607)

```diff
-     let qU = null;
+     const tU = ["sine", "triangle", "square", "sawtooth"],
+       aU = 55,
+       gU = {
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
+ ... (124 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L610` → after: `L28248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28248) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L610)

```diff
-       qU = UU
+       return "string" !== typeof UU ? UU : Object.hasOwn(gU, UU) ? gU[UU] : null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L613-L614` → after: `L28251-L28252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28251-L28252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28251-L28252) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L613-L614)

```diff
-     function DU(UU) {
-       qU === UU && (qU = null)
+     function nU(UU, uU, FU) {
+       return Math.min(FU, Math.max(uU, UU))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L617-L619` → after: `L28255-L28277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28255-L28277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28255-L28277) · [Before (L617-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L617-L619)

```diff
-     function VU() {
-       var UU;
-       null === (UU = qU) || void 0 === UU || UU()
+     function NU(UU) {
+       const uU = nU(UU.durationMs, 10, 500),
+         FU = nU(UU.attackMs, 0, uU),
+         {
+           intonation: aU
+         } = UU;
+       return {
+         waveform: tU.includes(UU.waveform) ? UU.waveform : "sine",
+         pitchHz: nU(UU.pitchHz, 20, 4e3),
+         glideSemitones: nU(UU.glideSemitones, -24, 24),
+         durationMs: uU,
+         attackMs: FU,
+         releaseMs: nU(UU.releaseMs, 0, uU - FU),
+         lowpassHz: null === UU.lowpassHz ? null : nU(UU.lowpassHz, 20, 2e4),
+         volume: nU(UU.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L622-L629` → after: `L28280-L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28280-L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28280-L28282) · [Before (L622-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L622-L629)

```diff
-   44110: (UU, oU, yU) => {
-     function qU(UU, oU) {
-       if (!Object.prototype.hasOwnProperty.call(UU, oU)) throw new TypeError("attempted to use private field on non-instance");
-       return UU
-     }
-     yU.d(oU, {
-       c: () => qU
-     })
+   10814: () => {},
+   12095: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L631-L639` → after: `L28284-L28300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28284-L28300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/112.js#L28284-L28300) · [Before (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/112.js#L631-L639)

```diff
-   44112: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => RU
-     });
-     var qU = 0;
- 
-     function RU(UU) {
-       return "__private_" + qU++ + "_" + UU
-     }
+   20355: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   22297: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   22302: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   22308: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+   22313: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
+   },
+   22315: UU => {
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L6)

```diff
-   43910: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       startWasmPadGameplay: () => gU
+   6415: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => vU,
+       d: () => bU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L8-L51)

```diff
-     yU(43916);
-     var qU = yU(43925),
-       RU = yU(43943),
-       DU = yU(2367),
-       VU = yU(43959),
-       kU = yU(6298),
-       MU = yU(6282),
-       ZU = yU(43964),
-       nU = yU(38958),
-       TU = yU(6314),
-       hU = yU(44031),
-       PU = yU(3730),
-       pU = yU(10598),
-       mU = yU(43931),
-       CU = yU(10579),
-       wU = yU(42080);
- ... (28 more removed lines; see GitHub link above)
+     var tU = FU(1636),
+       aU = FU(25);
+     var gU = FU(384);
+     var pU = FU(721);
+     var nU = FU(3850),
+       NU = FU(6420),
+       dU = FU(6443),
+       AU = FU(6451);
+     class oU {
+       constructor(UU, uU, FU, tU, aU, gU) {
+         this.id = UU, this.type = uU, this.parameters = FU, this.tearDownNotification = tU, this.onDonePromise = aU, this.resolveRequest = gU
+       }
+     }
+     const WU = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class KU {
+       constructor(UU, uU, FU, tU, aU, gU) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L53-L55)

```diff
-       bU = () => {
-         const UU = (0, nU.j)();
-         return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
+       timedClick: class {
+         constructor(UU, uU, FU) {
+           var tU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = UU, this.timeWindowMs = null !== (tU = this.parameters.ga) && void … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(UU) {
+           this.isCompleted = !0, this.resolveRequest(UU)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L57-L78)

```diff
-       xU = UU => VU.y.playerFlags(UU.api.apiView, 0),
-       NU = UU => null !== UU && VU.y.targetBlockId(UU.api.apiView, 0) !== VU.Uc,
-       zU = () => {
-         const UU = (0, pU.e)(),
-           oU = new mU.d;
-         let yU = !1;
-         const qU = (UU, oU) => {
-             (0, PU.o)(kU.R.PadLook, VU.yd.Rate, UU, oU, 0)
-           },
-           RU = () => {
-             yU = !1, oU.reset(), qU(0, 0)
-           };
-         return {
-           update: (RU, DU, MU) => {
-             yU || (UU.discardPending(), yU = !0);
-             const ZU = (0, mU.p)(oU, RU, DU, MU, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(UU, uU, FU) {
+           var tU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const aU = UU;
+           this.parameters = {
+             ...aU,
+             da: gU.c.clamp(aU.da, .05, 1)
+           }, this.progress = null !== (tU = aU.Yt) && void 0 !== tU ? tU : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(UU) {
+           this.isMouseDown = UU
+         }
+         handleTick(UU) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(UU))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L81-L83)

```diff
-       vU = () => {
-         const UU = bU();
-         return null !== UU && 0 !== (xU(UU) & VU.Ed.PadSneakToggled)
+       precisionBar: class {
+         constructor(UU, uU, FU) {
+           var tU, aU, pU, nU, NU;
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.startTime = void 0, this.speed = void 0, this.ea = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const dU = UU;
+           this.parameters = {
+             ...dU,
+             speed: null !== (tU = dU.speed) && void 0 !== tU ? tU : .5,
+             ea: gU.c.clamp(dU.ea, .05, 1),
+             label: null !== (aU = dU.label) && void 0 !== aU ? aU : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (pU = dU.icon) && void 0 !== pU ? pU : null,
+             scale: null !== (nU = dU.scale) && void 0 !== nU ? nU : 1,
+             rotation: null !== (NU = dU.rotation) && void 0 !== NU ? NU : 0
+           }, this.speed = this.parameters.speed, this.ea = this.parameters.ea, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L85-L89)

```diff
-       tU = () => {
-         const UU = (UU => {
-           const oU = UU => function() {
-             return (0, hU.d)(), UU(...arguments)
-           };
+       rhythmClick: class {
+         constructor(UU, uU, FU) {
+           this.resolveRequest = uU, this.tearDownNotification = FU, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = UU, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(UU) {
+           if (!UU || this.isCompleted) return;
+           const uU = this.getOuterCircleProgress();
+           if (uU <= this.parameters.va && uU >= -this.parameters.va) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qa) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, pU.Q)(this.parameters.ia) && this.misses > this.parameters.ia ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L91-L120)

```diff
-             primaryFireDown: oU((UU => (YU(FU, VU.pd.Down | (UU ? VU.pd.Repeat : 0)), 0))),
-             primaryFireUp: oU((() => {
-               AU(FU)
-             })),
-             altFireDown: oU((() => (QU(eU), 0))),
-             altFireUp: oU((() => {
-               AU(eU)
-             })),
-             jumpDown: oU((() => {
-               HU(sU)
-             })),
-             specialActionDown: oU((UU => {
-               QU(GU[UU])
-             })),
-             specialActionUp: oU((UU => {
-               AU(GU[UU])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               qa: this.parameters.qa,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L122-L199)

```diff
-         })(bU);
-         let oU = !1,
-           yU = null;
-         const qU = () => {
-           var UU;
-           null === (UU = yU) || void 0 === UU || UU(), yU = null
-         };
-         return {
-           bodies: () => UU,
-           look: zU(),
-           move: (UU, yU) => {
-             var RU;
-             qU();
-             const {
-               bits: DU,
-               flips: kU
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function qU() {
+       (0, AU.h)(nU.D.Qte, eU ? nU.D.Qte : 0), eU ? aU.h.ao("qteStateUpdated", eU.getState()) : aU.h.ao("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class CU {
+       constructor(UU, uU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L201-L204)

```diff
-           },
-           pressTouchButton: UU => {
-             UU ? QU(JU) : AU(JU)
-           }
+           })),
+           nU = Promise.race([gU, pU]).then((() => {})),
+           NU = new oU(UU, uU, FU, aU, nU, tU);
+         return LU.set(UU, NU), xU.enqueue(NU), eU || this.processNextQTE(), CU.create(gU, pU, aU)
+       }
+       static async processNextQTE() {
+         if (eU || xU.zo()) return void(xU.zo() && eU && (eU = null, qU()));
+         const UU = await xU.dequeue();
+         if (!LU.has(UU.id)) return void await this.processNextQTE();
+         LU.delete(UU.id);
+         const uU = new KU(UU.id, UU.type, UU.parameters, UU.resolveRequest, UU.onDonePromise, UU.tearDownNotification);
+         eU = uU, qU();
+         try {
+           await uU.waitUntilDone()
+         } catch (FU) {
+           console.error("Error while waiting for QTE to resolve:", FU.stack)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L206-L212)

```diff
-       },
-       gU = () => {
-         const UU = (0, RU.b)(tU()),
-           oU = (0, qU.c)(),
-           yU = null;
-         return () => {
-           UU(), oU(), null === yU || void 0 === yU || yU()
+         eU === uU && (eU.cleanup(), eU = null, qU()), await this.processNextQTE()
+       }
+       static cancelQTE(UU) {
+         if (eU && eU.id === UU) return eU.tearDown(), eU = null, qU(), void this.processNextQTE();
+         const uU = LU.get(UU);
+         uU && (LU.delete(UU), uU.tearDownNotification())
+       }
+       static getCurrentState() {
+         return eU ? eU.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L216)

```diff
-   6282: (UU, oU, yU) => {
+   6420: (UU, uU, FU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L220-L221` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L362) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L220-L221)

```diff
-       H: () => VU,
-       I: () => kU,
+       G: () => nU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L223` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L364) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L223)

```diff
-       d: () => aU,
+       c: () => PU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L226-L232` → after: `L368-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L368-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L368-L373) · [Before (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L226-L232)

```diff
-       m: () => QU,
-       o: () => wU,
-       q: () => sU,
-       s: () => FU,
-       u: () => lU,
-       w: () => JU,
-       x: () => GU
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+       y: () => yU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L234)

```diff
-     var qU = yU(6290);
+     var tU = FU(6425);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L335` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L476) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L335)

```diff
-       const DU = (0, qU.h)(oU),
+       const gU = (0, tU.f)(uU),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L367` → after: `L508-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L508-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L508-L545) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L367)

```diff
-   6314: (UU, oU, yU) => {
+   6443: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => NU,
+       f: () => gU,
+       j: () => nU
+     });
+     var tU = FU(3850),
+       aU = FU(6448);
+ 
+     function gU(UU) {
+       let {
+         action: uU,
+         flags: FU
+       } = UU;
+       return "mid-fire" === uU && 0 !== (FU & tU.c.AltLeftClick)
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L371-L373` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L551) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L371-L373)

```diff
-       l: () => VU,
-       n: () => qU,
-       o: () => kU
+       i: () => nU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L647-L668` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L825) · [Before (L647-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L647-L668)

```diff
-   44031: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       h: () => DU,
-       l: () => RU
-     });
-     let qU = null;
- 
-     function RU(UU) {
-       qU = UU
-     }
- 
-     function DU(UU) {
-       qU === UU && (qU = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6451: (UU, uU, FU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L670-L672` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L827-L829) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L670-L672)

```diff
-       c: () => kU,
-       g: () => VU,
-       k: () => ZU
+       b: () => nU,
+       f: () => pU,
+       h: () => dU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L674-L675)

```diff
-     var qU = yU(3725),
-       RU = yU(3730);
+     var tU = FU(3850),
+       aU = FU(3855);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L686)

```diff
-           RU !== oU && (oU = RU, UU(qU.h.UiCapture, qU.x.Keyboard, 0, 0, RU ? qU.x.Keyboard : 0))
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L710)

```diff
-       MU.set(qU, (null !== (yU = MU.get(qU)) && void 0 !== yU ? yU : 0) & ~UU | oU & UU);
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L713-L726` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/113.js#L870) · [Before (L713-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/113.js#L713-L726)

```diff
-       return (0, RU.x)(UU, DU & UU)
-     }
-   },
-   39834: (UU, oU, yU) => {
-     function qU(UU) {
-       return UU.includes("Leaf Bed")
-     }
- 
-     function RU(UU) {
-       return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
-     }
- 
-     function DU(UU) {
-       return UU.includes(" Strongbed")
+       return (0, aU.H)(UU, gU & UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L216) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   6298: (UU, oU, yU) => {
-     yU.d(oU, {
-       $: () => nU,
+   44540: (UU, uU, FU) => {
+     FU.d(uU, {
+       A: () => IU,
+       E: () => JU,
+       H: () => rU,
+       L: () => zU,
+       P: () => lU,
+       S: () => fU,
+       T: () => ZU,
+       c: () => OU,
+       f: () => BU,
+       h: () => yU,
+       l: () => TU,
+       n: () => cU,
+       p: () => EU,
+       r: () => kU,
+ ... (197 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L11` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L218) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L11)

```diff
-       Cb: () => uU,
-       Eb: () => SU,
-       F: () => VU,
-       Fb: () => IU,
+       E: () => pU,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L13-L30` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L220-L221) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L13-L30)

```diff
-       Hb: () => zU,
-       K: () => qU,
-       Lb: () => gU,
-       Mb: () => vU,
-       O: () => DU,
-       Qb: () => wU,
-       R: () => lU,
-       Rb: () => QU,
-       T: () => fU,
-       U: () => hU,
-       Ub: () => YU,
-       X: () => PU,
-       Xb: () => tU,
-       Yb: () => dU,
-       _: () => TU,
-       _b: () => LU,
- ... (2 more removed lines; see GitHub link above)
+       J: () => hU,
+       c: () => PU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L38-L57` → after: `L225-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L225-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L225-L623) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L38-L57)

```diff
-       ib: () => CU,
-       jb: () => mU,
-       k: () => eU,
-       lc: () => GU,
-       mb: () => AU,
-       nc: () => XU,
-       o: () => WU,
-       pb: () => bU,
-       pc: () => RU,
-       q: () => pU,
-       qc: () => iU,
-       s: () => OU,
-       tb: () => xU,
-       w: () => EU,
-       xb: () => HU,
-       z: () => aU,
- ... (4 more removed lines; see GitHub link above)
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+       y: () => yU
+     });
+     var tU = FU(6425);
+     const aU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let gU = aU;
+ 
+     function pU(UU) {
+ ... (383 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L59-L90` → after: `L625-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L625-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L625-L685) · [Before (L59-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L59-L90)

```diff
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
-         EventsLen: 13,
-         ScenePtr: 14,
-         SceneLen: 15,
- ... (16 more removed lines; see GitHub link above)
+         forward: [21, 46],
+         backward: [31, 49],
+         left: [30, 47],
+         right: [32, 48],
+         sprint: [50, 51],
+         jump: [59],
+         crouch: [52, 41, 60, 61, 62, 53],
+         "primary-fire": [1],
+         "alt-fire": [3, 22],
+         SpecialAction1: [23],
+         SpecialAction2: [33],
+         ReloadGun: [23],
+         DropItem: [20],
+         "mid-fire": [2, 4],
+         Zoom: [42],
+         SwapCameraZoom: [29, 7],
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L93-L96` → after: `L688-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L688-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L688-L693) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L93-L96)

```diff
-         NotYet: 0,
-         Drawn: 1,
-         Backstop: 2,
-         HeldBackstop: 3
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L98-L638` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L695-L699) · [Before (L98-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L98-L638)

```diff
-       kU = {
-         NotDrawn: 0,
-         Drawn: 1,
-         Paced: 2
-       },
-       MU = {
-         Refused: 0,
-         Drawn: 1,
-         Paced: 2,
-         NotDrawn: 3
-       },
-       ZU = {
-         AheadMask: 15,
-         Defaulted: 128,
-         LagsShift: 8,
-         CountMask: 4095
- ... (525 more removed lines; see GitHub link above)
+       nU = [16]
+   },
+   44582: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => AU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L640-L809` → after: `L701-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L701-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L701-L716) · [Before (L640-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L640-L809)

```diff
-       d: () => CU,
-       db: () => qU.F,
-       dc: () => qU.eb,
-       dd: () => fU,
-       ee: () => uU,
-       f: () => mU,
-       fe: () => Zo,
-       gb: () => qU.G,
-       gc: () => HU,
-       gd: () => qU.Rb,
-       hb: () => TU,
-       hd: () => qU.Ub,
-       i: () => To,
-       jd: () => qU.Xb,
-       je: () => wo,
-       kb: () => FU,
- ... (154 more removed lines; see GitHub link above)
+       d: () => NU
+     });
+     var tU = FU(6434),
+       aU = FU(3850),
+       gU = FU(6451);
+     let pU = !1,
+       nU = !1;
+ 
+     function NU(UU) {
+       pU = !0;
+       try {
+         UU()
+       } finally {
+         pU = !1
+       }
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L812-L961` → after: `L719-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L719-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L719-L742) · [Before (L812-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L812-L961)

```diff
-       return (UU | oU << 8) >>> 0
-     }
- 
-     function NU(UU) {
-       return 255 & UU
-     }
- 
-     function zU(UU) {
-       return UU >>> 8
-     }
- 
-     function vU(UU) {
-       return UU + 3 & -4
-     }
-     const tU = 16777216,
-       gU = 20;
- ... (134 more removed lines; see GitHub link above)
+       if (pU) return !1;
+       switch (UU) {
+         case tU.L.MouseDown:
+         case tU.L.MouseUp:
+         case tU.L.TouchStart:
+         case tU.L.TouchEnd:
+         case tU.L.TouchCancel:
+         case tU.L.TouchButton:
+           return !0;
+         case tU.L.KeyDown:
+         case tU.L.KeyUp:
+           return 0 === (uU & aU.g.Repeat) && !(0, gU.f)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L967-L971` → after: `L748-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L748-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L748-L779) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L967-L971)

```diff
-     var qU = yU(6296);
- 
-     function RU(UU) {
-       return "none" !== UU
-     }
+     var tU = FU(3850),
+       aU = FU(3855);
+     const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function pU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
+     }
+ 
+     function nU(UU) {
+       let uU = null;
+       const FU = FU => {
+           const aU = pU(FU);
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
+         },
+         aU = UU => {
+           FU(UU.target)
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L974-L986` → after: `L782-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L782-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/114.js#L782-L1029) · [Before (L974-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/114.js#L974-L986)

```diff
-       if (!UU) return "none";
-       switch (oU) {
-         case qU.gb.Drawn:
-           return "drawn";
-         case qU.gb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
-     }
- 
-     function VU(UU) {
-       return "drawn" === UU
+       var FU;
+       let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
+       let gU = 0;
+       for (const aU of NU.values()) gU |= aU;
+       return (0, aU.H)(UU, gU & UU)
+     }
+   },
+   44644: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => tU
+     });
+     const tU = 2e3
+   },
+   44383: (UU, uU, FU) => {
+     FU.d(uU, {
+ ... (232 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L10)

```diff
-   39205: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       g: () => kU,
-       k: () => ZU,
-       o: () => MU,
-       p: () => FU
+   44332: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       startWasmPadGameplay: () => BU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12-L34` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L8-L26) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L12-L34)

```diff
-     var qU = yU(741),
-       RU = yU(2111),
-       DU = yU(6298);
-     class VU {
-       constructor(UU, oU) {
-         this.width = UU, this.capacity = oU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * oU)
-       }
-       push(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const yU = this.data,
-           qU = this.next * this.width;
-         for (let RU = 0; RU < this.width; RU++) yU[qU + RU] = UU[oU + RU];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (7 more removed lines; see GitHub link above)
+     FU(44341);
+     var tU = FU(44344),
+       aU = FU(44361),
+       gU = FU(2430),
+       pU = FU(44372),
+       nU = FU(6434),
+       NU = FU(6420),
+       dU = FU(44379),
+       AU = FU(39375),
+       oU = FU(6448),
+       WU = FU(44467),
+       KU = FU(3855),
+       xU = FU(10843),
+       LU = FU(44350),
+       eU = FU(10828),
+       bU = FU(42462);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L49-L53` → after: `L29-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L29-L79) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L49-L53)

```diff
-       ZU = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+       CU = qU("primary-fire"),
+       vU = qU("alt-fire"),
+       iU = qU("mid-fire"),
+       sU = qU("jump"),
+       GU = qU("ReloadGun"),
+       PU = qU("SwapCameraZoom"),
+       hU = qU("Zoom"),
+       EU = qU("TouchAction1"),
+       yU = {
+         SpecialAction1: qU("SpecialAction1"),
+         SpecialAction2: qU("SpecialAction2")
+       },
+       cU = (UU, uU) => {
+         (0, KU.w)(nU.L.PadAction, UU, 0, 0, (0, KU.t)(uU, performance.now()))
+       },
+       zU = UU => {
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L67` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L81-L83) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L55-L67)

```diff
-       nU = {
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
+       IU = () => {
+         const UU = ZU();
+         return null !== UU && 0 !== (jU(UU) & pU.Md.PadSneakToggled)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L69-L139` → after: `L85-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L85-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L85-L132) · [Before (L69-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L69-L139)

```diff
-       TU = 12e3,
-       hU = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
-       PU = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       pU = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       mU = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       CU = ["nowMs", "change", "count"];
- 
-     function wU(UU) {
-       return "js" === UU ? nU.jsClient : nU.wasmClient
-     }
-     class KU {
-       constructor() {
-         this.steps = new VU(kU, TU), this.events = new VU(PU.length, TU), this.frames = new VU(pU.length, TU), this.cameraSets = new VU(DU.f, 256), this.changes = new VU(CU.length, 256)
-       }
-     }
-     const FU = new class {
- ... (55 more removed lines; see GitHub link above)
+       kU = () => {
+         const UU = (UU => {
+           const uU = UU => function() {
+             return (0, WU.d)(), UU(...arguments)
+           };
+           return {
+             primaryFireDown: uU((UU => (cU(CU, pU.yd.Down | (UU ? pU.yd.Repeat : 0)), 0))),
+             primaryFireUp: uU((() => {
+               JU(CU)
+             })),
+             altFireDown: uU((() => (zU(vU), 0))),
+             altFireUp: uU((() => {
+               JU(vU)
+             })),
+             jumpDown: uU((() => {
+               SU(sU)
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L141-L142` → after: `L134-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L134-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L134-L195) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L141-L142)

```diff
-             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const DU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.rows(qU, RU)) && void 0 !== yU ? yU : [];
+             tU();
+             const {
+               bits: gU,
+               flips: nU
+             } = (UU => {
+               if (null === UU) return {
+                 bits: pU.Ed.Peek,
+                 flips: 0
+               };
+               const uU = UU.sneakHeld ? pU.Ed.SneakHeld : 0;
+               return "hold" === UU.mode ? {
+                 bits: uU | pU.Ed.SneakHoldMode,
+                 flips: UU.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: uU,
+                 flips: UU.sneakPressed || UU.sneakTogglePressed ? 1 : 0
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L144-L146` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L197-L199) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L144-L146)

```diff
-               columns: oU,
-               fromMs: 0 === DU.length ? null : DU[0][qU],
-               rows: DU
+               holdingGun: !1 !== (null === aU || void 0 === aU ? void 0 : aU.localPlayerAlive()) && "Gun" === (null === aU || void 0 === aU || null === (UU = aU.items.ld()) || void 0 === UU || null === (uU = UU.typeObj) || void 0 === uU ? void 0 : uU.type),
+               customButtons: null !== (FU = gU.d.get("customButtons")) && void 0 !== FU ? FU : null,
+               touchscreenActionButton: null !== (tU = gU.d.get("touchscreenActionButton")) && void 0 !== tU ? tU : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L162-L172` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L202-L212) · [Before (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L162-L172)

```diff
-           Cw: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
-           ...oU,
-           outcomes: MU,
-           frameKinds: ZU,
-           changes: nU,
-           lookSteps: VU(null === DU || void 0 === DU ? void 0 : DU.steps, hU),
-           mouseMoves: VU(null === DU || void 0 === DU ? void 0 : DU.events, PU, 1),
-           frames: VU(null === DU || void 0 === DU ? void 0 : DU.frames, pU),
-           cameraSets: VU(null === DU || void 0 === DU ? void 0 : DU.cameraSets, mU),
-           pageChanges: VU(null === DU || void 0 === DU ? void 0 : DU.changes, CU)
+           pressTouchButton: UU => {
+             UU ? zU(EU) : JU(EU)
+           }
+         }
+       },
+       BU = () => {
+         const UU = (0, aU.d)(kU()),
+           uU = (0, tU.b)(),
+           FU = null;
+         return () => {
+           UU(), uU(), null === FU || void 0 === FU || FU()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L183-L189` → after: `L216-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L216-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L216-L232) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L183-L189)

```diff
-   39198: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       LOOK_DEBUG_HEADER: () => nU,
-       endLookDebugTake: () => wU,
-       noteLookDroppedCopy: () => KU,
-       saveLookCapture: () => FU,
-       startLookDebug: () => CU
+   6420: (UU, uU, FU) => {
+     FU.d(uU, {
+       A: () => cU,
+       C: () => qU,
+       E: () => pU,
+       G: () => nU,
+       J: () => hU,
+       c: () => PU,
+       e: () => vU,
+       f: () => JU,
+       i: () => zU,
+       l: () => bU,
+       n: () => sU,
+       r: () => CU,
+       v: () => iU,
+       x: () => EU,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L191-L197` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L234-L240) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L191-L197)

```diff
-     var qU = yU(6298),
-       RU = yU(4308),
-       DU = yU(2298);
-     const VU = new Map(Object.entries(qU.k).map((UU => {
-       let [oU, yU] = UU;
-       return [yU, oU]
-     })));
+     var tU = FU(6425);
+     const aU = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let gU = aU;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L200` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L243) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L200)

```diff
-       return (0, DU.D)(UU).toFixed(1)
+       gU = null !== UU && void 0 !== UU ? UU : aU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L203-L204` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L246-L247) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L203-L204)

```diff
-     function MU(UU, oU) {
-       return `camera set by ${VU.get(UU[oU+1])}: heading ${`${kU(UU[oU+2])} -> ${kU(UU[oU+4])}`} deg, pitch ${`${kU(UU[oU+3])} -> ${kU(UU[oU+5])}`} deg, at ${UU[oU].toFixed(1)} ms`
+     function nU() {
+       return gU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L207` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L249-L257) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L206-L207)

```diff
-     var ZU = yU(39205);
-     const nU = 2;
+     const NU = new Set,
+       dU = new Set;
+     let AU = -1;
+     const oU = new Set,
+       WU = new Set;
+     let KU = 0,
+       xU = 0;
+     const LU = new Set,
+       eU = new Set;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L210` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L260-L262) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L210)

```diff
-       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
+       return NU.add(UU), () => {
+         NU.delete(UU)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L213-L214` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L265-L270) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L213-L214)

```diff
-     function hU(UU) {
-       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
+     function qU(UU, uU) {
+       for (const tU of NU) try {
+         tU(UU)
+       } catch (FU) {
+         uU(FU)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L216-L218` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L272-L275) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L216-L218)

```diff
-     class PU {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.bC = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+ 
+     function CU(UU) {
+       return dU.add(UU), () => {
+         dU.delete(UU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L220-L221` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L277-L285) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function vU(UU, uU) {
+       const FU = AU < 0 ? 0 : UU - AU;
+       AU = UU;
+       for (const aU of dU) try {
+         aU(FU)
+       } catch (tU) {
+         uU(tU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L223-L224` → after: `L287-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L287-L291) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+     }
+ 
+     function iU(UU) {
+       return oU.add(UU), () => {
+         oU.delete(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L226-L227` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L293-L297) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+     }
+ 
+     function sU(UU) {
+       return WU.add(UU), () => {
+         WU.delete(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L229-L230` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L299-L313) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L229-L230)

```diff
-       hasEvent() {
-         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+     let GU = 0;
+ 
+     function PU(UU) {
+       GU += UU
+     }
+ 
+     function hU() {
+       const UU = GU;
+       return GU = 0, UU
+     }
+ 
+     function EU(UU) {
+       return LU.add(UU), () => {
+         LU.delete(UU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L233-L301` → after: `L316-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L316-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L316-L319) · [Before (L233-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L233-L301)

```diff
-     class pU {
-       constructor() {
-         var UU = this;
-         this.topicOn = (0, RU.n)("look"), this.remote = (0, RU.q)(), this.tally = new PU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(oU) {
-           let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (ZU.p.step(oU, yU), !UU.topicOn) return;
-           const qU = oU[yU],
-             RU = oU[yU + 1],
-             DU = oU[yU + 2],
-             VU = oU[yU + 3],
-             kU = oU[yU + 4],
-             MU = oU[yU + 5],
-             nU = oU[yU + 6],
-             PU = oU[yU + 7],
-             pU = oU[yU + 8],
-             mU = oU[yU + 9],
- ... (53 more removed lines; see GitHub link above)
+ 
+     function yU(UU) {
+       return eU.add(UU), () => {
+         eU.delete(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L303-L319` → after: `L321-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L321-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L321-L341) · [Before (L303-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L303-L319)

```diff
-       start(UU, oU) {
-         if (ZU.p.start(UU, null !== document.pointerLockElement), this.takes = oU, this.topicOn) {
-           const {
-             screen: oU
-           } = window;
-           (0, RU.j)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${oU.width}x${oU.height}, pointer lock ${document.pointerLockElement?"AZ":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
- ... (1 more removed lines; see GitHub link above)
+     }
+ 
+     function cU() {
+       KU = 0, xU = 0, AU = -1
+     }
+ 
+     function zU(UU, uU) {
+       if ("paced" === UU) return xU += uU, null;
+       if ("drawn" !== UU && "skipped" !== UU) return null;
+       const FU = uU + xU;
+       return xU = 0, FU
+     }
+ 
+     function JU(UU, uU, FU, aU) {
+       const gU = (0, tU.f)(uU),
+         pU = UU > 0 ? performance.now() : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L321-L335` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L343-L347) · [Before (L321-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L321-L335)

```diff
-       }
-       outlier(UU) {
-         const oU = this.tally;
-         oU.outliers >= 20 ? oU.suppressed++ : (oU.outliers++, (0, RU.j)("look", UU))
-       }
-       eventOutlier(UU) {
-         const oU = this.tally;
-         oU.eventLines >= 10 ? oU.suppressed++ : (oU.eventLines++, (0, RU.j)("look", UU))
-       }
-       takeRecords() {
-         if (null === this.takes) return;
-         const UU = this.takes.look();
-         if (UU.length >= nU) {
-           this.counted(ZU.c.stepsLost, UU[0]), this.counted(ZU.c.droppedCopies, UU[1]);
-           for (let oU = nU; oU + ZU.g <= UU.length; oU += ZU.g) this.record(UU, oU)
+       if (UU > 0 && PU(performance.now() - pU), null !== FU) {
+         for (const UU of oU) try {
+           UU(FU)
+         } catch (nU) {
+           aU(nU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L337-L340` → after: `L349-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L349-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L349-L357) · [Before (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L337-L340)

```diff
-         const oU = this.takes.cameraSets();
-         if (oU.length >= qU.e) {
-           this.counted(ZU.c.cameraSetsLost, oU[0]);
-           for (let UU = qU.e; UU + qU.f <= oU.length; UU += qU.f) ZU.p.cameraSet(oU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(MU(oU, UU)))
+         KU += FU
+       }
+       if ("drawn" === uU) {
+         const UU = KU;
+         KU = 0;
+         for (const uU of WU) try {
+           uU(UU)
+         } catch (nU) {
+           aU(nU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L343-L353` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L360-L363) · [Before (L343-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L343-L353)

```diff
-       droppedCopy() {
-         this.counted(ZU.c.droppedCopies, 1)
-       }
-       counted(UU, oU) {
-         if (0 === oU) return;
-         if (ZU.p.change(UU, oU), !this.topicOn) return;
-         const yU = this.tally;
-         UU === ZU.c.droppedCopies ? yU.dropped += oU : UU === ZU.c.stepsLost ? yU.lost += oU : yU.cameraSetsLost += oU
-       }
-       endTake() {
-         this.takeRecords(), this.takes = null
+       for (const tU of eU) try {
+         tU(UU, gU)
+       } catch (nU) {
+         aU(nU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L359-L360` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L656) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L359-L360)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return mU ??= new pU, mU.start(UU, oU), mU.record
+       tU = UU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L363-L365` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L659-L660) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L363-L365)

```diff
-     function wU() {
-       var UU;
-       null === (UU = mU) || void 0 === UU || UU.endTake()
+     function gU(UU) {
+       tU === UU && (tU = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L370` → after: `L665-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L665-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L665-L679) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L370)

```diff
-       null === (UU = mU) || void 0 === UU || UU.droppedCopy()
+       null === (UU = tU) || void 0 === UU || UU()
+     }
+   },
+   6451: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       f: () => pU,
+       h: () => dU
+     });
+     var tU = FU(3850),
+       aU = FU(3855);
+     const gU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function pU(UU) {
+       return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !gU.has(UU.type))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L372` → after: `L681-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L681-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L681-L707) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L372)

```diff
-     async function FU(UU) {
+ 
+     function nU(UU) {
+       let uU = null;
+       const FU = FU => {
+           const aU = pU(FU);
+           aU !== uU && (uU = aU, UU(tU.j.UiCapture, tU.D.Keyboard, 0, 0, aU ? tU.D.Keyboard : 0))
+         },
+         aU = UU => {
+           FU(UU.target)
+         },
+         gU = UU => {
+           FU(UU.relatedTarget)
+         },
+         nU = () => {
+           FU(document.activeElement)
+         },
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L374-L382` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L709-L713) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L374-L382)

```diff
-       null === (oU = mU) || void 0 === oU || oU.takeRecords();
-       const {
-         clientHintsRead: qU,
-         debugDeviceLines: RU
-       } = await yU.e(38).then((() => yU(36204)));
-       await qU, ZU.p.save({
-         ...UU,
-         device: RU()
-       })
+       let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       NU.set(tU, (null !== (FU = NU.get(tU)) && void 0 !== FU ? FU : 0) & ~UU | uU & UU);
+       let gU = 0;
+       for (const aU of NU.values()) gU |= aU;
+       return (0, aU.H)(UU, gU & UU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L385` → after: `L716-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L716-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L716-L731) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L385)

```diff
-   6298: (UU, oU, yU) => {
+   40242: (UU, uU, FU) => {
+     function tU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function aU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
+     }
+ 
+     function gU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function pU(UU) {
+       return tU(UU) || aU(UU) || gU(UU)
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L422-L424` → after: `L736-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L736-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L736-L765) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L422-L424)

```diff
-       lc: () => GU,
-       mb: () => AU,
-       nc: () => XU,
+       l: () => aU
+     })
+   },
+   40237: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU
+     });
+     var tU = FU(40242),
+       aU = FU(11314);
+     const gU = [],
+       pU = [],
+       nU = [],
+       NU = [];
+     for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
+     const dU = {
+       leafBeds: gU,
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L426-L435` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L767) · [Before (L426-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L426-L435)

```diff
-       pb: () => bU,
-       pc: () => RU,
-       q: () => pU,
-       qc: () => iU,
-       s: () => OU,
-       tb: () => xU,
-       w: () => EU,
-       xb: () => HU,
-       z: () => aU,
-       zb: () => NU
+       s: () => nU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L437-L968` → after: `L769-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L769-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/115.js#L769-L790) · [Before (L437-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/115.js#L437-L968)

```diff
-     const qU = 32,
-       RU = 33.333333333333336,
-       DU = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (516 more removed lines; see GitHub link above)
+     let tU = function(UU) {
+         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
+       }({}),
+       aU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
+       }({}),
+       gU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.IRON = 1] = "IRON", UU[UU.GOLD = 2] = "GOLD", UU[UU.DIAMOND = 3] = "DIAMOND", UU
+       }({}),
+       pU = function(UU) {
+         return UU[UU.YELLOW = 0] = "YELLOW", UU[UU.WHITE = 1] = "WHITE", UU[UU.RED = 2] = "RED", UU[UU.PURPLE = 3] = "PURPLE", UU[UU.PINK = 4] = "PINK", UU[UU.ORANGE = 5] = "ORANGE", UU[UU.MAGENTA = 6] = "MAGENTA", UU[UU.LIME = 7] = "LIME", UU[UU.LIGHT_GRAY = 8] = "LIGHT_GRAY", U … [truncated]
+       }({}),
+       nU = function(UU) {
+         return UU[UU.ROTATION_1 = 0] = "ROTATION_1", UU[UU.ROTATION_2 = 1] = "ROTATION_2", UU[UU.ROTATION_3 = 2] = "ROTATION_3", UU[UU.ROTATION_4 = 3] = "ROTATION_4", UU
+       }({}),
+       NU = function(UU) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L132` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L54) · [Before (L4-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L132)

```diff
-   53838: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       DOCS_AGENT_PART_CHARS: () => go.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => go.g,
-       DOCS_LLMS_TXT_PATH: () => go.j,
-       DOCS_LLMS_TXT_URL: () => go.k,
-       ROOT_LLMS_TXT_PATH: () => go.o,
-       allGamemodeSettings: () => qU.c,
-       arcadeModeStaticConfig: () => mU.b,
-       arenaStaticConfig: () => Vo,
-       backroomsStaticConfig: () => Do.b,
-       battleBoxStaticConfig: () => no,
-       bedwarsStaticConfig: () => QU.b,
-       bloxdAggregatorConfig: () => kU.e,
-       bloxdPreprodAggregatorConfig: () => MU.b,
-       bloxdStagingAggregatorConfig: () => ZU.b,
- ... (113 more removed lines; see GitHub link above)
+   6434: (UU, uU, FU) => {
+     FU.d(uU, {
+       $: () => NU,
+       A: () => PU,
+       C: () => GU,
+       Cb: () => lU,
+       D: () => pU,
+       Db: () => XU,
+       E: () => nU,
+       Gb: () => rU,
+       I: () => tU,
+       K: () => gU,
+       Kb: () => BU,
+       L: () => iU,
+       Ob: () => IU,
+       P: () => DU,
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L134-L188` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L56-L697) · [Before (L134-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L134-L188)

```diff
-     var qU = yU(996),
-       RU = yU(39398),
-       DU = yU(1311),
-       VU = yU(1345),
-       kU = yU(1303),
-       MU = yU(1289),
-       ZU = yU(1298),
-       nU = yU(1286),
-       TU = yU(1282),
-       hU = yU(1001),
-       PU = yU(1032),
-       pU = yU(1006),
-       mU = yU(1015),
-       CU = yU(1023),
-       wU = yU(1026),
-       KU = yU(1038),
- ... (39 more removed lines; see GitHub link above)
+     const tU = 32,
+       aU = 33.333333333333336,
+       gU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (626 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L190-L402` → after: `L699-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L699-L715) · [Before (L190-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L190-L402)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       ko = {
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
- ... (197 more removed lines; see GitHub link above)
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       AU = 16,
+       oU = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       WU = 3,
+       KU = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L418-L419` → after: `L719-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L719-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L719-L755) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L418-L419)

```diff
-       return UU.map((UU => `<p>${(0,Yo.d)(UU)}</p>`)).join("")
-     }
+       return (UU.nametagsHidden ? GU.NametagsHidden : 0) | (UU.crouchToggle ? GU.CrouchToggle : 0) | (UU.bhopDisabled ? GU.BhopDisabled : 0) | (UU.disableBobbing ? GU.DisableBobbing : 0) | (UU.hitFreezeOff ? GU.HitFreezeOff : 0) | (UU.hitFreezeFull ? GU.HitFreezeFull : 0) | (null … [truncated]
+     }
+     const LU = {
+         Flags: 0,
+         PhysicsVersion: 1,
+         InbuiltOverwritten: 2,
+         AltComplete: 3,
+         ProbeUsedProp: 4
+       },
+       eU = {
+         Ready: 1,
+         SendFnReplaced: 2,
+         Butto: 4,
+         IdentityChanged: 32,
+         CheckFuncHit: 128,
+         OriginStackHit: 256
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L422-L452` → after: `L758-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L758-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L758-L959) · [Before (L422-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L422-L452)

```diff
-       return `<ul>${UU.map((UU=>`<li>${UU}</li>`)).join("")}</ul>`
-     }
- 
-     function xo(UU) {
-       return bo(UU.map(Yo.d))
-     }
- 
-     function No(UU, oU) {
-       return bo(UU.similarGames.map((UU => {
-         var yU, RU;
-         const DU = null !== (yU = null === (RU = Qo.c[UU]) || void 0 === RU ? void 0 : RU.name) && void 0 !== yU ? yU : oU(qU.c[UU].title);
-         return `<a href="${(0,Yo.d)((0,Yo.w)(UU))}">${(0,Yo.d)(DU)}</a>`
-       })))
-     }
-     async function zo(UU, oU) {
-       const yU = (0, Yo.D)(UU);
- ... (15 more removed lines; see GitHub link above)
+       const uU = {
+         off: 0,
+         lit: KU.CellLight,
+         all: KU.CellLight | KU.CellLightUnlit
+       } [UU.cellLight];
+       return (UU.showFog ? KU.ShowFog : 0) | (UU.lighting ? KU.Lighting : 0) | (UU.chunkFade ? KU.ChunkFade : 0) | uU
+     }
+     const sU = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       GU = {
+         NametagsHidden: 1,
+ ... (186 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L454` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L961) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L454)

```diff
-   6320: (UU, oU, yU) => {
+   6425: (UU, uU, FU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L456-L465` → after: `L963-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L963-L965) · [Before (L456-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L456-L465)

```diff
-       B: () => PU,
-       d: () => RU,
-       g: () => MU,
-       j: () => DU,
-       k: () => VU,
-       o: () => kU,
-       r: () => CU,
-       u: () => nU,
-       v: () => TU,
-       z: () => mU
+       c: () => pU,
+       e: () => gU,
+       f: () => aU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L467-L472` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L967) · [Before (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L467-L472)

```diff
-     var qU = yU(1940);
-     const RU = 24e3,
-       DU = "/docs/llms.txt",
-       VU = `${qU.b}${DU}`,
-       kU = "/llms.txt",
-       MU = "/docs/llms-full.txt";
+     var tU = FU(6432);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L475` → after: `L970-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L970-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L970-L982) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L475)

```diff
-       return UU || "index"
+       return "none" !== UU
+     }
+ 
+     function gU(UU, uU) {
+       if (!UU) return "none";
+       switch (uU) {
+         case tU._.Drawn:
+           return "drawn";
+         case tU._.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L479-L515` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/116.js#L986) · [Before (L479-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/116.js#L479-L515)

```diff
-       return `/docs/${ZU(UU)}.md`
-     }
- 
-     function TU(UU, oU) {
-       return `/docs/${ZU(UU)}/${oU+1}.md`
-     }
-     const hU = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function PU(UU) {
-       const oU = hU.exec(UU);
-       return null === oU ? null : {
-         name: oU[1],
-         part: void 0 === oU[2] ? null : Number(oU[2])
-       }
-     }
-     const pU = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- ... (21 more removed lines; see GitHub link above)
+       return "drawn" === UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
+ export const ids = [117];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L5-L288` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L4) · [Before (L5-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L5-L288)

```diff
-   42242: (UU, oU, yU) => {
-     var qU = {
-       "./bedwars/bedwarsClient": 42249,
-       "./bridgeBattle/bridgeBattleClient": 42342,
-       "./buildAFactory2/buildAFactory2Client": 41402,
-       "./carDash/carDashClient": 42349,
-       "./classic/classicClient": 42352,
-       "./classic/smp2/smp2Client": 42355,
-       "./clutch/clutchClient": 42374,
-       "./containmentBreach/containmentBreachClient": 42378,
-       "./cooking/cookingClient": 42520,
-       "./defusal/defusalClient": 42528,
-       "./frontline/frontlineClient": 42536,
-       "./goalRush/goalRushClient": 42557,
-       "./greenville/greenvilleClient": 42560,
-       "./hideseek/hideseekClient": 42596,
- ... (268 more removed lines; see GitHub link above)
+   39620: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L292` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L9-L10) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L292)

```diff
-       i: () => RU
+       g: () => NU,
+       k: () => CU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L294-L330` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L12-L33) · [Before (L294-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L294-L330)

```diff
-     const qU = 6e3;
- 
-     function RU(UU, oU) {
-       return [Math.floor(UU[0] / oU) * oU, Math.floor(UU[1] / oU) * oU, Math.floor(UU[2] / oU) * oU]
-     }
- 
-     function DU(UU) {
-       const oU = (null !== UU && void 0 !== UU ? UU : "").match(/-?\d+(?:\.\d+)?/g);
-       return oU && oU.length >= 3 ? [Number(oU[0]), Number(oU[1]), Number(oU[2])] : null
-     }
- 
-     function VU(UU, oU) {
-       return UU === oU ? String(UU) : `${UU}-${oU}`
-     }
- 
-     function kU(UU, oU, yU, qU) {
- ... (21 more removed lines; see GitHub link above)
+     var tU = FU(726),
+       aU = FU(2170),
+       gU = FU(6434);
+     class pU {
+       constructor(UU, uU) {
+         this.width = UU, this.capacity = uU, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(UU * uU)
+       }
+       push(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FU = this.data,
+           tU = this.next * this.width;
+         for (let aU = 0; aU < this.width; aU++) FU[tU + aU] = UU[uU + aU];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L332-L351` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L35) · [Before (L332-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L332-L351)

```diff
-         RU.push(...DU.values()), DU = kU
-       }
-       return RU.push(...DU.values()), RU.sort(((UU, oU) => UU.z0 - oU.z0 || UU.x0 - oU.x0)).map((UU => `x${VU(UU.x0,UU.x1)} z${VU(UU.z0,UU.z1)} ${UU.name}`))
-     }
- 
-     function MU(UU, oU, yU, RU) {
-       let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU;
-       const MU = [UU[0] + oU - 1, UU[1] + oU - 1, UU[2] + oU - 1],
-         ZU = null !== RU && RU.every(((oU, yU) => Math.floor(oU) >= UU[yU] && Math.floor(oU) <= MU[yU])),
-         nU = [`The chunk from ${UU.join(" ")} to ${MU.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== RU && nU.push(`The player's feet are at ${RU.map(Math.floor).join(" ")}, ${ZU?"in this chunk":"outside this chunk"}.`);
-       const TU = [];
-       for (let qU = UU[1]; qU <= MU[1]; qU++) {
-         const RU = kU(UU, oU, qU, yU).join("; "),
-           DU = TU[TU.length - 1];
-         (null === DU || void 0 === DU ? void 0 : DU.boxes) === RU ? DU.to = qU : TU.push({
- ... (4 more removed lines; see GitHub link above)
+         return FU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L353-L362` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L37-L38) · [Before (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L353-L362)

```diff
-       const hU = TU.filter((UU => "" !== UU.boxes));
-       0 === hU.length && nU.push("It is all air.");
-       let PU = nU.join("\n").length;
-       for (const qU of hU) {
-         const UU = `y${VU(qU.from,qU.to)}: ${qU.boxes}`;
-         if (PU += UU.length + 1, PU > DU) {
-           nU.push(`Cut short: the layers from y${qU.from} up aren't shown, as there are too many blocks.`);
-           break
-         }
-         nU.push(UU)
+       lines() {
+         return this.rows().map((UU => UU.join(",")))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L431-L461` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L77) · [Before (L431-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L431-L461)

```diff
-       let {
-         cards: oU
-       } = UU;
-       return (0, mU.jsx)("div", {
-         className: "ReplayVideoExportOptionCards",
-         children: oU.map((UU => (0, mU.jsxs)("div", {
-           className: "ReplayVideoExportOptionColumn",
-           children: [(0, mU.jsx)("div", {
-             className: kU()("ReplayVideoExportOptionCard", {
-               Selected: UU.selected,
-               Disabled: UU.disabled
-             }),
-             onClick: () => {
-               UU.disabled || UU.onSelect()
-             },
-             children: (0, mU.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       return "js" === UU ? AU.jsClient : AU.wasmClient
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L463-L607` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L79-L81) · [Before (L463-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L463-L607)

```diff
-     const FU = (0, DU.memo)((function(UU) {
-       let {
-         hasPlaybackMark: oU,
-         canIncludeUi: yU,
-         includeUiDisabledReason: qU,
-         selectionRef: RU,
-         closePopup: VU
-       } = UU;
-       const kU = pU("webm") || pU("mp4"),
-         [nU, TU] = (0, DU.useState)(wU),
-         [hU, PU] = (0, DU.useState)(yU),
-         FU = kU && pU(nU);
-       if (!kU) {
-         const UU = (0, ZU.isMobile)() ? "screen recording" : "OBS";
-         return (0, mU.jsxs)("div", {
-           className: "PromptPopupNotification ReplayVideoExportOptionsPopup",
- ... (129 more removed lines; see GitHub link above)
+     class qU {
+       constructor() {
+         this.steps = new pU(nU, oU), this.events = new pU(KU.length, oU), this.frames = new pU(xU.length, oU), this.cameraSets = new pU(gU.h, 256), this.changes = new pU(eU.length, 256)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L610-L674` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L84-L86) · [Before (L610-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L610-L674)

```diff
-     async function GU(UU, oU, yU) {
-       return UU ? async function() {
-         const UU = await navigator.mediaDevices.getDisplayMedia({
-           video: !0,
-           audio: !1,
-           preferCurrentTab: !0,
-           selfBrowserSurface: "include"
-         });
-         for (const oU of UU.getAudioTracks()) oU.stop(), UU.removeTrack(oU);
-         return UU
-       }(): oU().captureStream(Math.max(1, Math.round(yU)))
-     }
-     var YU = yU(42063);
-     let QU = !1;
- 
-     function AU(UU) {
- ... (49 more removed lines; see GitHub link above)
+     const CU = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(KU.length), this.startedClient = null, this.startedAtMs = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L676-L692` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L88-L89) · [Before (L676-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L676-L692)

```diff
-       if (!VU) return;
-       const nU = null !== (oU = null === (yU = DU.startFailure) || void 0 === yU ? void 0 : yU.call(DU)) && void 0 !== oU ? oU : null;
-       if (null !== nU) return void RU.NotificationProvider.showAlertPopup({
-         title: "Video export failed",
-         subtitle: nU
-       });
-       if (! function(UU) {
-           return !(0, YU.b)() && ((0, YU.e)(!0), UU.holdInput(!0), !0)
-         }(DU)) return;
-       let TU = null;
-       try {
-         TU = await GU(VU.includeUi, (() => DU.canvas()), DU.yw)
-       } catch (bU) {
-         return console.error("Failed to create video stream for export", bU), AU(DU), void RU.NotificationProvider.showAlertPopup({
-           title: "Video export failed",
-           subtitle: bU instanceof Error ? bU.message : "Could not start capture."
- ... (1 more removed lines; see GitHub link above)
+       get client() {
+         return this.startedClient
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L694-L800` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L91-L92) · [Before (L694-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L694-L800)

```diff
-       let pU = null;
-       const CU = [];
-       let wU = null,
-         KU = null;
-       try {
-         var rU, aU, HU;
-         pU = DU.playbackSpeed(), DU.closeViewer(), DU.setPlaybackSpeed(1), DU.pause(), DU.seekToTick(null !== kU && void 0 !== kU ? kU : 0);
-         const UU = await async function() {
-           const UU = sU.Howler.masterGain;
-           if (!sU.Howler.ctx || !UU) return null;
-           await sU.Howler.ctx.resume();
-           const oU = sU.Howler.ctx.createMediaStreamDestination();
-           UU.connect(oU), OU = oU;
-           const [yU] = oU.stream.getAudioTracks();
-           return null !== yU && void 0 !== yU ? yU : null
-         }();
- ... (91 more removed lines; see GitHub link above)
+       start(UU, uU) {
+         this.startedClient = UU, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bU(UU)) : uU && this.allocate()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L802-L831` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L94-L95) · [Before (L802-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L802-L831)

```diff
-     }
-   },
-   6349: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => nU,
-       d: () => TU
-     });
-     var qU = yU(6353),
-       RU = yU(21);
-     const DU = .25,
-       VU = .85,
-       kU = .02,
-       MU = .01;
- 
-     function ZU(UU, oU, yU, qU, RU, DU, kU) {
-       const {
- ... (14 more removed lines; see GitHub link above)
+       lockGained() {
+         this.allocate(), this.change(AU.lockGained)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L833-L852` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L97-L98) · [Before (L833-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L833-L852)

```diff
-       KU.push(wU, oU);
-       for (let VU = 1; VU < KU.length; VU++) KU[VU - 1].connect(KU[VU]);
-       return mU.onended = () => {
-         for (const UU of KU.slice(0, -1)) UU.disconnect();
-         kU()
-       }, mU.start(RU), mU.stop(PU), mU
-     }
- 
-     function nU(UU, oU, yU, qU, RU, VU) {
-       if (0 === qU.length) return VU(), () => {};
-       const nU = DU * yU.volume * RU,
-         TU = UU.createGain();
-       TU.connect(oU);
-       const hU = UU.currentTime + kU,
-         PU = new Set;
-       for (const DU of qU) {
- ... (4 more removed lines; see GitHub link above)
+       allocate() {
+         null === this.rings && (this.rings = new qU, null !== this.startedClient && this.changeAt(this.startedAtMs, bU(this.startedClient), 1))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L854-L859` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L100-L102) · [Before (L854-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L854-L859)

```diff
-       return () => {
-         const oU = UU.currentTime;
-         TU.gain.setTargetAtTime(0, oU, MU);
-         for (const UU of PU) try {
-           UU.stop(oU + 5 * MU)
-         } catch {}
+       step(UU, uU) {
+         var FU;
+         UU[uU + 6] !== NU.fe && (null === (FU = this.rings) || void 0 === FU || FU.steps.push(UU, uU))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L861-L869` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L104) · [Before (L861-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L861-L869)

```diff
-     }
- 
-     function TU(UU, oU) {
-       var yU;
-       const DU = qU.Howler.ctx,
-         VU = qU.Howler.masterGain;
-       if (!DU || !VU || !RU.e.get("soundOnFromAd")) return () => {};
-       const kU = qU.Howler;
-       return null === (yU = kU._autoResume) || void 0 === yU || yU.call(kU), nU(DU, VU, UU, oU, RU.e.get("soundVolume"), (() => {
+       cameraSet(UU, uU) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L871-L935` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L106) · [Before (L871-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L871-L935)

```diff
-         null === (UU = kU._autoSuspend) || void 0 === UU || UU.call(kU)
-       }))
-     }
-   },
-   42782: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => PU,
-       f: () => mU,
-       j: () => ZU,
-       l: () => TU,
-       n: () => hU,
-       q: () => MU,
-       u: () => VU,
-       x: () => nU,
-       y: () => CU
-     });
- ... (49 more removed lines; see GitHub link above)
+         null === (FU = this.rings) || void 0 === FU || FU.cameraSets.push(UU, uU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L937-L960` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L108-L112) · [Before (L937-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L937-L960)

```diff
-     }
- 
-     function TU(UU) {
-       return (0, DU.d)("chat", (oU => {
-         let {
-           serverChatMsgId: yU,
-           worldCodeLineId: qU,
-           content: RU,
-           chatterEId: DU,
-           chatterObjectsToReplay: VU
-         } = oU;
-         return {
-           serverChatMsgId: null !== yU && void 0 !== yU ? yU : null,
-           worldCodeLineId: null !== qU && void 0 !== qU ? qU : null,
-           content: RU,
-           author: DU ? UU(DU) : null,
- ... (8 more removed lines; see GitHub link above)
+       mouseMove(UU, uU) {
+         const FU = this.rings;
+         if (null === FU) return;
+         const tU = this.sample;
+         tU[0] = UU.timeStamp, tU[1] = performance.now(), tU[2] = UU.movementX, tU[3] = UU.movementY, tU[4] = uU ? 1 : 0, FU.events.push(tU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L962-L965` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L114-L118) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L962-L965)

```diff
-       update(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const yU = this.shown;
-         return UU !== this.needed && (this.needed = UU, this.neededSince = oU, null === UU && (this.shown = null)), this.shown !== this.needed && oU - this.neededSince > 200 && (this.shown = this.needed), this.shown !== yU
+       frame(UU, uU, FU, tU) {
+         const aU = this.rings;
+         if (null === aU || tU === dU.none) return;
+         const gU = this.sample;
+         gU[0] = performance.now(), gU[1] = UU, gU[2] = uU, gU[3] = FU, gU[4] = tU, aU.frames.push(gU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L967-L1063` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L120-L122) · [Before (L967-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L967-L1063)

```diff
-     }
- 
-     function pU(UU) {
-       return [{
-         translationKey: `touchKeys:${UU}`
-       }]
-     }
-     const mU = {
-       open: pU("open"),
-       close: pU("close"),
-       milk: pU("milk"),
-       shear: pU("shear"),
-       tame: pU("tame"),
-       feed: pU("feed"),
-       ride: pU("ride")
-     };
- ... (81 more removed lines; see GitHub link above)
+       change(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.changeAt(performance.now(), UU, uU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1065-L1168` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L124-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L124-L135) · [Before (L1065-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1065-L1168)

```diff
-     }
-     var ZU = yU(36238),
-       nU = yU(11120),
-       TU = yU(236),
-       hU = yU(3444),
-       PU = yU(41088),
-       pU = yU(224),
-       mU = yU(5001),
-       CU = yU(28),
-       wU = yU(422),
-       KU = yU.n(wU),
-       FU = yU(40824),
-       eU = yU(40151),
-       lU = yU(40418),
-       sU = yU(40157),
-       rU = yU(40888),
- ... (88 more removed lines; see GitHub link above)
+       changeAt(UU, uU, FU) {
+         const tU = this.rings;
+         if (null === tU) return;
+         const aU = this.sample;
+         aU[0] = UU, aU[1] = uU, aU[2] = FU, tU.changes.push(aU)
+       }
+       dumpText() {
+         var UU, uU;
+         const FU = this.rings;
+         return [`look records (${this.startedClient}): ${WU.join(",")}`, ...null !== (UU = null === FU || void 0 === FU ? void 0 : FU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${KU.join(",")}`, ...null !== (uU = null === FU || void 0 === FU ? void 0 : FU.event … [truncated]
+       }
+       toJson(UU, uU) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1170-L1193` → after: `L137-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L137-L139) · [Before (L1170-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1170-L1193)

```diff
-         return UU + ("string" === typeof oU ? 1 : (void 0 === oU.collapsesTo ? 0 : 1) + ko(null !== (yU = oU.children) && void 0 !== yU ? yU : []))
-       }), 0)
-     }
- 
-     function Mo(UU, oU) {
-       const yU = UU => UU.getChildren(),
-         qU = UU => {
-           if ("w6" in UU && !0 === UU.w6) throw new Error(`${UU.name} is drawn as an instance of another mesh`);
-           return "getTotalVertices" in UU && UU.getTotalVertices() > 0
-         },
-         RU = UU => {
-           var oU, RU;
-           return !qU(UU) || yU(UU).length > 0 ? null : `${null!==(oU=null===(RU=UU.material)||void 0===RU?void 0:RU.uniqueId)&&void 0!==oU?oU:"none"} ${UU.getVerticesDataKinds().sort().join(",")}`
-         };
-       ! function(UU, oU, yU) {
-         const qU = new Set,
- ... (8 more removed lines; see GitHub link above)
+         const aU = UU - 6e4,
+           gU = this.rings,
+           pU = function(UU, uU) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1195-L1209` → after: `L141-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L141-L146) · [Before (L1195-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1195-L1209)

```diff
-             const yU = UU.toLowerCase();
-             let RU, DU = null !== (oU = VU.get(yU)) && void 0 !== oU ? oU : 1;
-             do {
-               DU++, RU = `${UU}|${DU}`
-             } while (qU.has(RU.toLowerCase()));
-             return VU.set(yU, DU), qU.add(RU.toLowerCase()), RU
-           },
-           ZU = UU => {
-             const qU = new Map;
-             for (const RU of UU) {
-               const UU = yU(RU),
-                 VU = RU.name,
-                 nU = null === UU ? null : `${UU}/${VU.toLowerCase()}`;
-               let TU = null === nU ? void 0 : qU.get(nU);
-               void 0 === TU && (TU = DU.has(VU.toLowerCase()) ? MU(VU) : VU, DU.add(TU.toLowerCase()), null !== nU && qU.set(nU, TU)), TU !== VU && (RU.name = TU, kU.push(RU)), ZU(oU(RU))
+             let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const gU = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.rows(tU, aU)) && void 0 !== FU ? FU : [];
+             return {
+               columns: uU,
+               fromMs: 0 === gU.length ? null : gU[0][tU],
+               rows: gU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1212-L1224` → after: `L149-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L149-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L149-L200) · [Before (L1212-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1212-L1224)

```diff
-         ZU(UU)
-       }(yU(UU), yU, RU);
-       const DU = new Set,
-         VU = UU => {
-           const oU = yU(UU).map(VU);
-           return 0 === oU.length && qU(UU) && DU.add(RU(UU)), {
-             name: UU.name,
-             hasGeometry: qU(UU),
-             children: oU
-           }
-         },
-         kU = yU(UU).map(VU);
-       return null === oU || 1 !== DU.size ? Do(kU) : Vo(kU, oU)
+         return {
+           version: tU.c,
+           client: null !== (FU = this.startedClient) && void 0 !== FU ? FU : "not started",
+           savedAt: (new Date).toISOString(),
+           savedAtMs: UU,
+           keptMs: 6e4,
+           page: window.location.href,
+           userAgent: navigator.userAgent,
+           devicePixelRatio: window.devicePixelRatio,
+           screen: {
+             width: window.screen.width,
+             height: window.screen.height
+           },
+           ib: null !== document.pointerLockElement,
+           visibility: document.visibilityState,
+           ...uU,
+ ... (36 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1228-L1328` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L203-L204) · [Before (L1228-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1228-L1328)

```diff
-     function no(UU, oU, yU) {
-       const qU = XU.h.itemsClient[oU],
-         RU = function(UU) {
-           var oU;
-           const yU = (0, cU.p)(UU);
-           if (null !== yU) return fU.d.enabled && fU.d.hasAnimation(yU) ? {
-             vehicleType: yU,
-             moved: fU.d.bonesMoved(yU)
-           } : null;
-           const qU = null === (oU = nU.i[UU]) || void 0 === oU ? void 0 : oU.meshEntityBones;
-           return null !== qU && void 0 !== qU && qU.length ? {
-             vehicleType: null,
-             moved: new Set(qU)
-           } : null
-         }(oU);
-       if (null === RU || void 0 === qU) return null;
- ... (85 more removed lines; see GitHub link above)
+     function NU(UU, uU) {
+       return `camera set by ${pU.get(UU[uU+1])}: heading ${`${nU(UU[uU+2])} -> ${nU(UU[uU+4])}`} deg, pitch ${`${nU(UU[uU+3])} -> ${nU(UU[uU+5])}`} deg, at ${UU[uU].toFixed(1)} ms`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1332-L1335` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L210) · [Before (L1332-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1332-L1335)

```diff
-       return UU.flatMap((UU => {
-         var oU;
-         return "string" === typeof UU ? [UU] : [UU.nodeName, ...To(null !== (oU = UU.children) && void 0 !== oU ? oU : [])]
-       }))
+       return Number.isFinite(UU) ? String(Math.round(10 * UU) / 10) : String(UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1338-L1343` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L213-L214) · [Before (L1338-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1338-L1343)

```diff
-     function ho(UU, oU, yU) {
-       oU.name = `${yU}SkeletalVehicleMat`;
-       const qU = (0, JU.fb)(oU);
-       (0, JU.H)(qU), (0, Ro.c)(oU, (() => {
-         (0, qo.e)(qU, UU), (0, jU.d)(qU, !0)
-       })), (0, Ro.g)(oU)
+     function WU(UU) {
+       return Number.isFinite(UU) ? UU.toFixed(1) : String(UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1363-L1374` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L218) · [Before (L1363-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1363-L1374)

```diff
-         this.bloxd = void 0, this.Lh = void 0
-       }
-       static sourcesFor(UU) {
-         const oU = mo.sourcesByScene.get(UU);
-         if (oU) return oU;
-         const yU = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return mo.sourcesByScene.set(UU, yU), (0, uU.e)(UU, (() => {
-           for (const UU of [...yU.boxes.values(), yU.particleEmitter]) null === UU || void 0 === UU || UU._rebuild()
-         })), yU
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Iw = 0, this.pastLimit = 0, this.lockSkips = 0, this.fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1376-L1389` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L220-L221) · [Before (L1376-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1376-L1389)

```diff
-       init(UU) {
-         this.bloxd = UU, this.Lh = UU.Lh;
-         const oU = (0, uU.e)(this.Lh.bT.iW(), (() => {
-           for (const UU of this.bloxd.YG.Y5("isBoard")) {
-             const oU = this.bloxd.YG.getState(UU.I5, "hidingMeshManager");
-             oU.isMeshShown && (oU.removeMeshComponent(), oU.isMeshShown = !1)
-           }
-         }), {
-           afterLiteRebuild: !0
-         });
-         (0, vU.onGameResetOnce)((() => {
-           oU();
-           for (const UU of this.bloxd.YG.Y5("isBoard")) this.bloxd.YG.deleteEntity(UU.I5)
-         }))
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Iw > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1391-L1395` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L223-L224) · [Before (L1391-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1391-L1395)

```diff
-       handleParticleSystemUpdate(UU, oU, yU) {
-         var qU;
-         (0, gU.d)(this.Lh).mergeParticleSystemUpdate((0, tU.b)(UU), oU, yU);
-         const RU = null === (qU = this.bloxd.meshParticleSystems[UU]) || void 0 === qU ? void 0 : qU[oU];
-         (0, zU.P)(RU) || (0, bU.c)(RU, yU)
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1397-L1398` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L226-L227) · [Before (L1397-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1397-L1398)

```diff
-       getLatestParticleSystemUpdate(UU, oU) {
-         return (0, gU.d)(this.Lh).getParticleSystemUpdate((0, tU.b)(UU), null !== oU && void 0 !== oU ? oU : "__root__")
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1400-L1418` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L229-L230) · [Before (L1400-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1400-L1418)

```diff
-       addBoard(UU, oU, yU, qU) {
-         var RU, DU, VU;
-         this.removeBoard(UU, oU, yU);
-         const kU = this.bloxd.blockDataOwner.getBlockData(UU, oU, yU),
-           MU = null !== (RU = null === kU || void 0 === kU || null === (DU = kU.persisted.shared.text) || void 0 === DU ? void 0 : DU.toString()) && void 0 !== RU ? RU : "",
-           ZU = null !== (VU = null === kU || void 0 === kU ? void 0 : kU.persisted.shared.textSize) && void 0 !== VU ? VU : 0;
-         this.addBoardTextEntity([UU, oU, yU], 25, (() => {
-           const UU = {
-             position: WU.cp.Zero(),
-             rotation: WU.cp.Zero(),
-             AT: WU.cp.One()
-           };
-           let oU;
-           "" === MU.trim() ? oU = (0, FU.f)(this.Lh.bT, "EmptyBoardMesh") : (oU = this.createBoardTextPlane(MU, ZU, 1, 7 / 8, 256), (0, LU.l)(UU, qU, .375), UU.rotation.y += Math.PI, oU.rotation = UU.rotation);
-           return {
-             mesh: oU,
- ... (3 more removed lines; see GitHub link above)
+       hasEvent() {
+         return this.Iw > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1420-L1443` → after: `L232-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L232-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L232-L294) · [Before (L1420-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1420-L1443)

```diff
-       addNoticeboardText(UU, oU, yU) {
-         const {
-           anchor: qU,
-           rot: RU,
-           width: kU,
-           height: MU
-         } = UU;
-         this.removeBoard(...qU);
-         const {
-           faceOffset: ZU
-         } = DU.m.find((oU => {
-           let {
-             root: yU
-           } = oU;
-           return yU === this.bloxd.getMetaInfo(UU.rootId).rootName
-         })), [nU, , TU] = DU.A[RU][1], [hU, PU] = DU.n[RU], pU = ZU + .01, mU = [.5 + nU * (kU - 1) / 2 + hU * pU, .5 - (MU - 1) / 2, .5 + TU * (kU - 1) / 2 + PU * pU];
- ... (8 more removed lines; see GitHub link above)
+     }
+     class xU {
+       constructor() {
+         var UU = this;
+         this.topicOn = (0, aU.q)("look"), this.remote = (0, aU.s)(), this.tally = new KU, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(uU) {
+           let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           if (dU.k.step(uU, FU), !UU.topicOn) return;
+           const tU = uU[FU],
+             aU = uU[FU + 1],
+             gU = uU[FU + 2],
+             pU = uU[FU + 3],
+             nU = uU[FU + 4],
+             NU = uU[FU + 5],
+             AU = uU[FU + 6],
+             KU = uU[FU + 7],
+             xU = uU[FU + 8],
+ ... (47 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1445` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L296-L301) · [Before (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1445)

```diff
-         }))
+           const uU = UU.looked > 0 ? UU.dtSum / UU.looked : NaN,
+             FU = [`${UU.frames} frames (${UU.looked} looked, ${UU.idle} idle${"wasm"===dU.k.client?`, ${UU.fe} carried`:""})`, `dt avg ${WU(uU)} min ${WU(UU.dtMin)} max ${WU(UU.dtMax)}, ${UU.longFrames} long`, `${UU.events} mousemoves (max ${oU(UU.eventMax)} px, ${UU.bigEvents} b … [truncated]
+           UU.dropped > 0 && FU.push(`${UU.dropped} doubled spike copies dropped`), UU.cameraSets > 0 && FU.push(`${UU.cameraSets} camera sets`), UU.cameraSetsLost > 0 && FU.push(`${UU.cameraSetsLost} camera set records lost`), UU.lost > 0 && FU.push(`${UU.lost} records lost`), UU … [truncated]
+           const tU = [];
+           UU.events > 0 && tU.push(`moves by pointer: ${Array.from(UU.pointers,(UU=>{let[uU,FU]=UU;return`${uU} ${FU}`})).join(", ")}`), "wasm" === dU.k.client && tU.push(`menu ${UU.menuFrames}, frozen ${UU.frozenFrames}, lockless ${UU.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1447-L1477` → after: `L303-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L303-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L303-L320) · [Before (L1447-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1447-L1477)

```diff
-       createBoardTextPlane(UU, oU, yU, qU, DU) {
-         const {
-           bT: kU
-         } = this.Lh, {
-           kC: MU
-         } = kU, ZU = Math.round(DU * yU), nU = Math.round(DU * qU), TU = (0, dU.e)(this.Lh, "BoardDynamicTexture", ZU, nU, {
-           mipped: eU.h.trilinear,
-           unmipped: eU.h.bilinear
-         }), hU = (0, FU.m)(kU, "BoardPlane", (0, lU.g)({
-           width: yU,
-           height: qU
-         })), PU = DU / 256, pU = (0, sU.j)(TU);
-         RU.b.fontSize = VU.c[oU].ingameFontSize * PU, RU.b.fontWeight = "bold", RU.b.font = "'Jetbrains Mono', monospace", xU.featureFlags.canSeePlayerWrittenText && RU.b.drawText(pU, UU, 0, (-10 - 7 * oU) * PU, ZU, nU), (0, dU.i)(TU);
-         const {
-           mirror: mU
-         } = (0, SU.b)({
- ... (15 more removed lines; see GitHub link above)
+       start(UU, uU) {
+         if (dU.k.start(UU, null !== document.pointerLockElement), this.takes = uU, this.topicOn) {
+           const {
+             screen: uU
+           } = window;
+           (0, aU.l)("look", `start: ${UU} client, dpr ${window.devicePixelRatio}, screen ${uU.width}x${uU.height}, pointer lock ${document.pointerLockElement?"ld":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
+               capture: !0,
+               passive: !0
+             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
+             for (const UU of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(UU, this.onPointer, {
+               capture: !0,
+               passive: !0
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1479-L1504` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L322-L324) · [Before (L1479-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1479-L1504)

```diff
-       addBoardTextEntity(UU, oU, yU) {
-         const {
-           YG: qU
-         } = this.Lh, RU = qU.add(UU, 1, 1);
-         let DU = null;
-         qU.B5(RU, "hidingMeshManager", {
-           addMeshComponent: () => {
-             if ((0, uU.c)(this.Lh)) return;
-             const {
-               mesh: UU,
-               offset: oU
-             } = yU();
-             DU = UU, qU.B5(RU, qU.names.mesh, {
-               mesh: UU,
-               offset: oU
-             })
- ... (10 more removed lines; see GitHub link above)
+       outlier(UU) {
+         const uU = this.tally;
+         uU.outliers >= 20 ? uU.suppressed++ : (uU.outliers++, (0, aU.l)("look", UU))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1506-L1509` → after: `L326-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L326-L328) · [Before (L1506-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1506-L1509)

```diff
-       removeBoard(UU, oU, yU) {
-         const qU = [UU, oU, yU];
-         for (const RU of this.bloxd.YG.Y5("isBoard"))
-           if (KU().squaredDistance(this.bloxd.YG.SF(RU.I5), qU) < .01) return void this.bloxd.YG.deleteEntity(RU.I5)
+       eventOutlier(UU) {
+         const uU = this.tally;
+         uU.eventLines >= 10 ? uU.suppressed++ : (uU.eventLines++, (0, aU.l)("look", UU))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1511-L1514` → after: `L330-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L330-L340) · [Before (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1511-L1514)

```diff
-       removeBoardsInChunk(UU, oU, yU) {
-         for (const qU of this.bloxd.YG.Y5("isBoard")) {
-           const [RU, DU, VU] = (0, zU.hb)(this.bloxd.YG.SF(qU.I5));
-           RU === UU && DU === oU && VU === yU && this.bloxd.YG.deleteEntity(qU.I5)
+       takeRecords() {
+         if (null === this.takes) return;
+         const UU = this.takes.look();
+         if (UU.length >= AU) {
+           this.counted(dU.c.stepsLost, UU[0]), this.counted(dU.c.droppedCopies, UU[1]);
+           for (let uU = AU; uU + dU.d <= UU.length; uU += dU.d) this.record(UU, uU)
+         }
+         const uU = this.takes.cameraSets();
+         if (uU.length >= tU.e) {
+           this.counted(dU.c.cameraSetsLost, uU[0]);
+           for (let UU = tU.e; UU + tU.h <= uU.length; UU += tU.h) dU.k.cameraSet(uU, UU), this.topicOn && (this.tally.cameraSets++, this.outlier(NU(uU, UU)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1517-L1548` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L343-L344) · [Before (L1517-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1517-L1548)

```diff
-       getThrowableMesh(UU) {
-         const oU = function(UU) {
-             return "Fireball" === UU ? MU("Fireball Block", .95) : "RPG" === UU ? MU("Rocket", .5) : "Obby RPG" === UU ? MU("Obby Rocket", .5) : "Super RPG" === UU ? MU("Super Rocket", .7) : "Grenade Launcher" === UU ? MU("Grenade", .357) : "Iceball" === UU ? MU("Iceball Block",  … [truncated]
-               item: "Bullet",
-               scale: 2,
-               billboard: !1,
-               thrownRole: !1
-             } : MU(UU, .13, !0)
-           }(UU),
-           yU = XU.h.itemsClient[oU.item],
-           qU = oU.thrownRole ? yU.getMeshWithRole(oU.scale, rU.e.thrown) : yU.getMesh(oU.scale);
-         return oU.billboard && (qU.billboardMode = aU.c.BILLBOARDMODE_Y), qU
-       }
-       newMeshParticleSystem(UU, oU) {
-         const yU = this.Lh.bT.iW(),
-           qU = this.newParticleSystem(yU, oU);
- ... (16 more removed lines; see GitHub link above)
+       droppedCopy() {
+         this.counted(dU.c.droppedCopies, 1)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1550-L1554` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L346-L350) · [Before (L1550-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1550-L1554)

```diff
-       newSingleBurstParticleSystem(UU) {
-         const oU = this.Lh.bT.iW(),
-           yU = this.newParticleSystem(oU, UU);
-         (0, bU.v)(this.Lh, yU), yU.createBoxEmitter(new WU.cp(Math.min(UU.dir1[0], UU.dir2[0]), Math.min(UU.dir1[1], UU.dir2[1]), Math.min(UU.dir1[2], UU.dir2[2])), new WU.cp(Math.max(UU.dir1[0], UU.dir2[0]), Math.max(UU.dir1[1], UU.dir2[1]), Math.max(UU.dir1[2], UU.dir2[2])), ne … [truncated]
-         new HU.f(yU, UU.maxLifeTime).emitAmount(UU.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(UU)
+       counted(UU, uU) {
+         if (0 === uU) return;
+         if (dU.k.change(UU, uU), !this.topicOn) return;
+         const FU = this.tally;
+         UU === dU.c.droppedCopies ? FU.dropped += uU : UU === dU.c.stepsLost ? FU.lost += uU : FU.cameraSetsLost += uU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1556-L28276` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L352-L353) · [Before (L1556-L28276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L1556-L28276)

```diff
-       tryRetainParticleShader(UU) {
-         if (UU instanceof OU.c) return !1;
-         const oU = `${UU.blendMode}|${UU.useRampGradients}`,
-           yU = mo.warmParticleShaderKeys,
-           qU = this.Lh.bT.iW();
-         return mo.warmedForScene !== qU && (mo.warmedForScene = qU, yU.clear()), !(yU.has(oU) || yU.size >= mo.MAX_WARM_PARTICLE_SHADERS) && (yU.add(oU), !0)
-       }
-       getEntityMesh(UU, oU, yU) {
-         const qU = this.Lh.bT.iW();
-         if ("BloxdBlock" === UU) {
-           var RU, DU, VU;
-           const UU = Array.isArray(oU.size) ? oU.size[1] : oU.size,
-             qU = null !== (RU = oU.meshOffset) && void 0 !== RU ? RU : KU().pp(0, UU / 2, 0),
-             kU = UU + .3,
-             MU = no(this.Lh, oU.blockName, oU.size);
-           if ("number" === typeof MU) return yU(MU), {
- ... (26705 more removed lines; see GitHub link above)
+       endTake() {
+         this.takeRecords(), this.takes = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28279-L28335` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L356) · [Before (L28279-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28279-L28335)

```diff
- 
-     function wU() {}
-     const KU = 5;
- 
-     function FU(UU, oU) {
-       const yU = [];
-       let qU = 0;
-       for (const RU of UU) RU.isReady() || (qU++, yU.length < KU && yU.push(`${oU} particle system ${RU.name}`));
-       return qU > yU.length && yU.push(`${qU-yU.length} more ${oU} particle systems`), yU
-     }
- 
-     function eU(UU) {
-       return void 0 !== UU.position
-     }
-   },
-   42752: (UU, oU, yU) => {
- ... (41 more removed lines; see GitHub link above)
+     let LU = null;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28338` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L359-L360) · [Before (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28338)

```diff
-       return PU.get(UU)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return LU ??= new xU, LU.start(UU, uU), LU.record
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28432-L28482` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L365) · [Before (L28432-L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28432-L28482)

```diff
-       return null === (oU = UU.im) || void 0 === oU ? void 0 : oU.AyU
-     }
- 
-     function eU(UU, oU, yU, qU, RU, DU) {
-       let VU = 0,
-         kU = !1,
-         MU = 0,
-         ZU = 0,
-         nU = 0;
-       for (let TU = 0; TU < yU; TU++) {
-         const yU = oU[TU];
-         1 === qU[UU[TU]] && (kU && nU - ZU <= RU || (kU && (DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++), kU = !0, MU = nU), ZU = yU), nU = yU
-       }
-       if (kU) {
-         if (0 === VU && 0 === MU && ZU === nU) return -1;
-         DU[2 * VU] = MU, DU[2 * VU + 1] = ZU - MU, VU++
- ... (35 more removed lines; see GitHub link above)
+       null === (UU = LU) || void 0 === UU || UU.endTake()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28485` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L368) · [Before (L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28485)

```diff
-     function aU(UU) {
+     function qU() {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28487-L28517` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L370) · [Before (L28487-L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28487-L28517)

```diff
-       const yU = UU.material,
-         qU = null !== (oU = yU.pqU) && void 0 !== oU ? oU : [yU];
-       for (const RU of qU)
-         if (RU && RU.needAlphaBlendingForMesh(UU)) return !1;
-       return !0
-     }
- 
-     function OU(UU) {
-       if (!UU.computeWorldMatrix(!0).isIdentity()) return null;
-       const oU = UU.getVerticesData("position");
-       if (!oU || oU.length < 3) return null;
-       const yU = {
-           x: 1 / 0,
-           y: 1 / 0,
-           z: 1 / 0
-         },
- ... (15 more removed lines; see GitHub link above)
+       null === (UU = LU) || void 0 === UU || UU.droppedCopy()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28519-L28539` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L372) · [Before (L28519-L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28519-L28539)

```diff
-   },
-   41719: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => DU,
-       g: () => RU,
-       i: () => MU,
-       j: () => TU
-     });
-     var qU = yU(40077);
-     const RU = 0,
-       DU = 3,
-       VU = 4,
-       kU = new Map([
-         [RU, qU.c.ALPHA_ONEONE],
-         [1, qU.c.ALPHA_COMBINE],
-         [2, qU.c.ALPHA_ADD],
- ... (5 more removed lines; see GitHub link above)
+     async function CU(UU) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28541-L28549` → after: `L374-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L374-L382) · [Before (L28541-L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28541-L28549)

```diff
-       return null !== (oU = kU.get(UU)) && void 0 !== oU ? oU : UU
-     }
-     const ZU = [DU, 2],
-       nU = new Map;
- 
-     function TU(UU) {
-       if (UU === VU) return ZU;
-       let oU = nU.get(UU);
-       return oU || (oU = [UU], nU.set(UU, oU)), oU
+       null === (uU = LU) || void 0 === uU || uU.takeRecords();
+       const {
+         clientHintsRead: tU,
+         debugDeviceLines: aU
+       } = await FU.e(38).then((() => FU(36495)));
+       await tU, dU.k.save({
+         ...UU,
+         device: aU()
+       })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28552` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L385) · [Before (L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28552)

```diff
-   41757: (UU, oU, yU) => {
+   6434: (UU, uU, FU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28554` → after: `L387-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L387-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L387-L417) · [Before (L28554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28554)

```diff
-       d: () => ZU,
+       $: () => NU,
+       A: () => PU,
+       C: () => GU,
+       Cb: () => lU,
+       D: () => pU,
+       Db: () => XU,
+       E: () => nU,
+       Gb: () => rU,
+       I: () => tU,
+       K: () => gU,
+       Kb: () => BU,
+       L: () => iU,
+       Ob: () => IU,
+       P: () => DU,
+       Pb: () => bU,
+       R: () => WU,
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28557-L28622` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L424-L425) · [Before (L28557-L28622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28557-L28622)

```diff
-       m: () => kU
-     });
-     var qU = yU(8139),
-       RU = yU(41765);
-     const DU = new Map,
-       VU = new Map;
- 
-     function kU(UU) {
-       const oU = JSON.stringify(UU),
-         yU = DU.get(oU);
-       if (void 0 !== yU) return yU;
-       const qU = DU.size + 1;
-       return DU.set(oU, qU), VU.set(qU, UU), qU
-     }
- 
-     function MU(UU) {
- ... (50 more removed lines; see GitHub link above)
+       nc: () => VU,
+       ob: () => JU,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28626-L28756` → after: `L430-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L430-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L430-L505) · [Before (L28626-L28756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28626-L28756)

```diff
-       w: () => TU,
-       x: () => nU,
-       z: () => hU
-     });
-     const qU = [128, 64, 128],
-       RU = [qU[0] / 2, qU[1] / 2, qU[2] / 2],
-       DU = 16,
-       VU = 128,
-       kU = 64,
-       MU = 5,
-       ZU = 16 + 32 * MU;
- 
-     function nU(UU) {
-       return [Math.floor(UU[0]) - RU[0], Math.floor(UU[1]) - RU[1], Math.floor(UU[2]) - RU[2]]
-     }
- 
- ... (115 more removed lines; see GitHub link above)
+       sb: () => jU,
+       u: () => hU,
+       ub: () => SU,
+       vb: () => QU,
+       y: () => mU,
+       yb: () => TU
+     });
+     const tU = 32,
+       aU = 33.333333333333336,
+       gU = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+ ... (60 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28758-L28801` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L507) · [Before (L28758-L28801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28758-L28801)

```diff
-       RU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
-       DU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
-   },
-   42621: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       g: () => TU
-     });
-     var qU = yU(11120),
-       RU = yU(11148),
-       DU = yU(11155);
-     const VU = [0, 0, 0, 1, 1, 1],
-       kU = (0, RU.e)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
-       MU = (0, RU.e)([
- ... (28 more removed lines; see GitHub link above)
+       WU = 14,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L28803-L38426` → after: `L509-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L509-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/117.js#L509-L968) · [Before (L28803-L38426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/117.js#L28803-L38426)

```diff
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
-             key: "logs",
-             goal: "logs",
-             amount: 4,
- ... (9608 more removed lines; see GitHub link above)
+         ChunksReceived: 0,
+         ChunksStored: 1,
+         JobsSent: 2,
+         JobsDone: 3,
+         JobsInFlight: 4,
+         WorkersLive: 5,
+         WorkersRetired: 6,
+         ViewQueuedPrograms: 7,
+         FirstViewLinkMs: 8,
+         FirstViewTerrainMs: 9,
+         FirstViewHeldMs: 10,
+         FirstViewOtherMs: 11,
+         FirstViewGaps: 12,
+         FirstViewGapMs: 13
+       },
+       xU = {
+ ... (444 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/118.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/118.js#L4)

```diff
-   6353: (UU, oU, yU) => {
+   54267: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L6-L10` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/118.js#L6-L132) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/118.js#L6-L10)

```diff
-       Howl: () => RU.Howl,
-       Howler: () => RU.Howler,
-       musicOutput: () => FU,
-       readyAudioContext: () => eU,
-       whenAudioOutput: () => mU
+       DOCS_AGENT_PART_CHARS: () => ku.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => ku.h,
+       DOCS_LLMS_TXT_PATH: () => ku.i,
+       DOCS_LLMS_TXT_URL: () => ku.k,
+       ROOT_LLMS_TXT_PATH: () => ku.m,
+       allGamemodeSettings: () => tU.c,
+       arcadeModeStaticConfig: () => LU.d,
+       arenaStaticConfig: () => pu,
+       backroomsStaticConfig: () => gu.b,
+       battleBoxStaticConfig: () => Au,
+       bedwarsStaticConfig: () => zU.c,
+       bloxdAggregatorConfig: () => nU.e,
+       bloxdPreprodAggregatorConfig: () => NU.e,
+       bloxdStagingAggregatorConfig: () => dU.c,
+       bridgeBattleStaticConfig: () => MU.d,
+       captureTheFlagStaticConfig: () => Lu,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L12-L17` → after: `L134-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L134-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/118.js#L134-L513) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/118.js#L12-L17)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
-     const kU = RU.Howler;
- 
-     function MU() {
+     var tU = FU(990),
+       aU = FU(39800),
+       gU = FU(1295),
+       pU = FU(1321),
+       nU = FU(1286),
+       NU = FU(1275),
+       dU = FU(1284),
+       AU = FU(1273),
+       oU = FU(1265),
+       WU = FU(998),
+       KU = FU(1033),
+       xU = FU(1002),
+       LU = FU(1011),
+       eU = FU(1018),
+       bU = FU(1026),
+       qU = FU(1039),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L19-L140` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/118.js#L515-L516) · [Before (L19-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/118.js#L19-L140)

```diff
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
-       const yU = navigator.audioSession;
-       let qU;
-       "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
-       try {
-         qU = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const RU = qU.createGain();
-       RU.gain.setValueAtTime(kU._muted ? 0 : null !== (UU = kU._volume) && void 0 !== UU ? UU : 1, qU.currentTime), RU.connect(qU.destination), kU.ctx = qU, kU.masterGain = RU, null === (oU = kU._setup) || void 0 === oU || oU.call(kU)
-     }
-     kU._mobileUnloaded = !0;
-     const ZU = kU.volume.bind(RU.Howler);
- ... (106 more removed lines; see GitHub link above)
+       return null !== (uU = null === (FU = (0, tU.k)(UU)) || void 0 === FU ? void 0 : FU.defaultListedVariation) && void 0 !== uU ? uU : UU
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [118, 119];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 119];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L5-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L5-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L5-L996) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L4)

```diff
-   39257: (UU, oU, yU) => {
+   42642: (UU, uU, FU) => {
+     var tU = {
+       "./bedwars/bedwarsClient": 42646,
+       "./bridgeBattle/bridgeBattleClient": 42738,
+       "./buildAFactory2/buildAFactory2Client": 41797,
+       "./carDash/carDashClient": 42746,
+       "./classic/classicClient": 42752,
+       "./classic/smp2/smp2Client": 42755,
+       "./clutch/clutchClient": 42774,
+       "./containmentBreach/containmentBreachClient": 42783,
+       "./cooking/cookingClient": 42908,
+       "./defusal/defusalClient": 42916,
+       "./frontline/frontlineClient": 42923,
+       "./goalRush/goalRushClient": 42951,
+       "./greenville/greenvilleClient": 42956,
+       "./hideseek/hideseekClient": 42987,
+ ... (976 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L6-L7` → after: `L998-L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L998-L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L998-L28746) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L6-L7)

```diff
-       countDecodesAs: () => TU,
-       decodedAudio: () => hU
+       BloxdWasmFetchError: () => Gp.c,
+       BloxdWasmHttpError: () => Gp.e,
+       BloxdWasmIntegrityError: () => Gp.i,
+       BloxdWasmTimeoutError: () => Gp.l,
+       MAX_RETRY_AFTER_MS: () => Gp.p,
+       PROMISE_HOOK_CODES: () => Pp.e,
+       RETRY_DELAYS_MS: () => Gp.s,
+       STALL_TIMEOUT_MS: () => Gp.w,
+       WASM_HOOKS_ENFORCED: () => zp.e,
+       WasmBufferView: () => cp.b,
+       bloxdTextureWasmUrl: () => yp.b,
+       bloxdWasmCore: () => sp.c,
+       compileBloxdTextureWasm: () => yp.f,
+       compileBloxdWasmAhead: () => ip.d,
+       compileBloxdWasmBrowser: () => ip.g,
+       describeBloxdWasmFailure: () => Cp.j,
+ ... (27733 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L9-L19` → after: `L28748-L28765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28748-L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28748-L28765) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L9-L19)

```diff
-     var qU = yU(4671),
-       RU = yU(6353);
-     const DU = RU.Howler,
-       VU = new Map;
-     let kU = 0;
-     const MU = {
-         song: 0,
-         sound: 0
-       },
-       ZU = new WeakMap,
-       nU = new WeakSet;
+     var tU = FU(43173);
+     const aU = 6144,
+       gU = 64;
+     let pU = !0;
+     const nU = new WeakMap;
+     let NU = !0;
+ 
+     function dU() {
+       return NU
+     }
+ 
+     function AU(UU) {
+       NU = UU
+     }
+ 
+     function oU(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22` → after: `L28768-L28774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28768-L28774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28768-L28774) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L22)

```diff
-       return ZU.set(UU, oU), UU
+       uU ? nU.set(UU, uU) : nU.delete(UU)
+     }
+     const KU = new WeakMap;
+     let xU = 0;
+ 
+     function LU(UU) {
+       return KU.get(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L26-L29` → after: `L28778-L28862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28778-L28862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28778-L28862) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L26-L29)

```diff
-       return {
-         bytes: kU,
-         songsDecoded: MU.song,
-         soundsDecoded: MU.sound
+       return xU
+     }
+ 
+     function bU(UU, uU) {
+       void 0 === uU ? KU.delete(UU) : KU.set(UU, uU), xU++
+     }
+     class qU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aU;
+         this.slots = UU, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.qFU = new Set, this.coords = void 0, this.ld = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0, … [truncated]
+         const uU = Math.min(UU, 64);
+         this.visible = new Uint8Array(uU).fill(1), this.recorded = new Uint8Array(uU).fill(1), this.keys = new Float64Array(uU).fill(-1), this.coords = new Int32Array(3 * uU), this.ld = new Uint8Array(uU)
+       }
+       ZJ(UU) {
+         const uU = UU._objectCullSlot;
+         if (void 0 !== uU) return uU;
+ ... (69 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L34-L52` → after: `L28867-L28942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28867-L28942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28867-L28942) · [Before (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L34-L52)

```diff
-       if (nU.has(UU)) return;
-       nU.add(UU);
-       const oU = 1 === UU.decodeAudioData.length,
-         yU = UU.decodeAudioData.bind(UU);
-       UU.decodeAudioData = (UU, qU, RU) => {
-         const nU = UU => {
-           const oU = DU._howls.filter((UU => "loaded" !== UU._state));
-           try {
-             null === qU || void 0 === qU || qU(UU)
-           } finally {
-             const yU = oU.find((UU => "loaded" === UU._state));
-             void 0 !== yU && "string" === typeof yU._src && function(UU, oU, yU) {
-               var qU;
-               kU += yU - (null !== (qU = VU.get(oU)) && void 0 !== qU ? qU : 0), VU.set(oU, yU);
-               const RU = ZU.get(UU);
-               void 0 !== RU && MU[RU]++
- ... (3 more removed lines; see GitHub link above)
+       var uU;
+       return null === (uU = UU.DL) || void 0 === uU ? void 0 : uU.FFU
+     }
+ 
+     function vU(UU, uU, FU, tU, aU, gU) {
+       let pU = 0,
+         nU = !1,
+         NU = 0,
+         dU = 0,
+         AU = 0;
+       for (let oU = 0; oU < FU; oU++) {
+         const FU = uU[oU];
+         1 === tU[UU[oU]] && (nU && AU - dU <= aU || (nU && (gU[2 * pU] = NU, gU[2 * pU + 1] = dU - NU, pU++), nU = !0, NU = AU), dU = FU), AU = FU
+       }
+       if (nU) {
+         if (0 === pU && 0 === NU && dU === AU) return -1;
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L54-L58` → after: `L28944-L28952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28944-L28952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28944-L28952) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L54-L58)

```diff
-         if (!oU) return yU(UU, nU, RU);
-         const TU = yU(UU).then(nU);
-         return TU.catch((UU => {
-           null === RU || void 0 === RU || RU(UU)
-         })), TU
+       for (let aU = 0; aU + 2 < uU.length; aU += 3) {
+         const UU = uU[aU],
+           gU = uU[aU + 1],
+           pU = uU[aU + 2];
+         FU.x = Math.min(FU.x, UU), FU.y = Math.min(FU.y, gU), FU.z = Math.min(FU.z, pU), tU.x = Math.max(tU.x, UU), tU.y = Math.max(tU.y, gU), tU.z = Math.max(tU.z, pU)
+       }
+       return {
+         min: FU,
+         max: tU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L77-L83` → after: `L28956-L28961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28956-L28961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28956-L28961) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L77-L83)

```diff
-   6353: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       Howl: () => RU.Howl,
-       Howler: () => RU.Howler,
-       musicOutput: () => FU,
-       readyAudioContext: () => eU,
-       whenAudioOutput: () => mU
+   42094: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       d: () => aU,
+       f: () => NU,
+       h: () => oU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L85-L88` → after: `L28963-L28973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28963-L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28963-L28973) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L85-L88)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
-     const kU = RU.Howler;
+     var tU = FU(40504);
+     const aU = 0,
+       gU = 3,
+       pU = 4,
+       nU = new Map([
+         [aU, tU.c.ALPHA_ONEONE],
+         [1, tU.c.ALPHA_COMBINE],
+         [2, tU.c.ALPHA_ADD],
+         [gU, tU.c.ALPHA_MULTIPLY],
+         [-1, tU.c.ALPHA_SUBTRACT]
+       ]);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L90-L101` → after: `L28975-L29048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR28975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L28975-L29048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L28975-L29048) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L90-L101)

```diff
-     function MU() {
-       var UU, oU;
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
-       const yU = navigator.audioSession;
-       let qU;
-       "auto" === (null === yU || void 0 === yU ? void 0 : yU.type) && (yU.type = "ambient");
-       try {
-         qU = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function NU(UU) {
+       var uU;
+       return null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : UU
+     }
+     const dU = [gU, 2],
+       AU = new Map;
+ 
+     function oU(UU) {
+       if (UU === pU) return dU;
+       let uU = AU.get(UU);
+       return uU || (uU = [UU], AU.set(UU, uU)), uU
+     }
+   },
+   42126: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => dU,
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L106-L119` → after: `L29051-L29072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29051-L29072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29051-L29072) · [Before (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L106-L119)

```diff
-     kU._mobileUnloaded = !0;
-     const ZU = kU.volume.bind(RU.Howler);
-     kU.volume = function() {
-       return MU(), ZU(...arguments)
-     };
-     const nU = kU.mute.bind(RU.Howler);
-     kU.mute = UU => (MU(), nU(UU));
-     const TU = RU.Howl.prototype,
-       hU = TU.init;
-     TU.init = function(UU) {
-       return MU(), hU.call(this, UU)
-     };
-     let PU = [];
-     const pU = kU._setup;
+   },
+   42134: (UU, uU, FU) => {
+     FU.d(uU, {
+       D: () => WU,
+       E: () => LU,
+       c: () => NU,
+       e: () => pU,
+       g: () => gU,
+       i: () => nU,
+       k: () => dU,
+       n: () => tU,
+       r: () => xU,
+       v: () => oU,
+       z: () => AU
+     });
+     const tU = [128, 64, 128],
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L122` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29075) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L122)

```diff
-       kU.ctx && kU.masterGain ? UU() : PU.push(UU)
+       return [Math.floor(UU[0]) - aU[0], Math.floor(UU[1]) - aU[1], Math.floor(UU[2]) - aU[2]]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L125-L128` → after: `L29078-L29095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29078-L29095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29078-L29095) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L125-L128)

```diff
-     function CU() {
-       for (; kU._html5AudioPool.length < kU.html5PoolSize;) {
-         const UU = new Audio;
-         UU._unlocked = !0, kU._releaseHtml5Audio(UU)
+     function oU(UU, uU) {
+       const FU = tU,
+         aU = {
+           lo: [0, 0, 0],
+           size: [FU[0], FU[1], FU[2]]
+         };
+       if (!UU) return [aU];
+       const gU = [];
+       for (let tU = 0; tU < 3; tU++) {
+         const pU = uU[tU] - UU[tU];
+         if (Math.abs(pU) >= FU[tU]) return [aU];
+         if (0 === pU) continue;
+         const nU = [0, 0, 0],
+           NU = [FU[0], FU[1], FU[2]];
+         nU[tU] = pU > 0 ? FU[tU] - pU : 0, NU[tU] = Math.abs(pU), gU.push({
+           lo: nU,
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L130-L136` → after: `L29097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29097) · [Before (L130-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L130-L136)

```diff
-       for (const oU of kU._howls)
-         if (!oU._webAudio)
-           for (const yU of oU._getSoundIds()) {
-             var UU;
-             const qU = null === (UU = oU._soundById(yU)) || void 0 === UU ? void 0 : UU._node;
-             qU && !qU._unlocked && (qU._unlocked = !0, qU.load())
-           }
+       return gU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L138-L146` → after: `L29099-L29156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29099-L29156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29099-L29156) · [Before (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L138-L146)

```diff
-     kU._setup = function() {
-       if (null === pU || void 0 === pU || pU.call(this), kU.ctx && kU.masterGain && PU.length > 0) {
-         const oU = PU;
-         PU = [];
-         for (const yU of oU) try {
-           yU()
-         } catch (UU) {
-           console.error("Audio output waiter failed", UU)
-         }
+ 
+     function WU(UU, uU) {
+       const FU = tU,
+         aU = FU[0] / gU,
+         pU = uU * aU - UU[0] & FU[0] - 1,
+         nU = Math.min(aU, FU[0] - pU),
+         NU = [{
+           lo: [pU, 0, 0],
+           size: [nU, FU[1], FU[2]]
+         }];
+       return nU < aU && NU.push({
+         lo: [0, 0, 0],
+         size: [aU - nU, FU[1], FU[2]]
+       }), NU
+     }
+     const KU = [-.5590169943749475, .8090169943749475, -.18163563200134025];
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L148-L164` → after: `L29158-L29177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29158-L29177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29158-L29177) · [Before (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L148-L164)

```diff
-     }, (0, VU.l)() && (kU._unlockAudio = () => {
-       const UU = kU.ctx;
-       if (kU._audioUnlocked || !UU) return;
-       kU.autoUnlock = !1;
-       const oU = UU.createBuffer(1, 1, 22050);
-       kU._scratchBuffer = oU;
-       const yU = new AbortController;
-       let qU = "afterPaint";
-       const RU = () => {
-           var qU;
-           if (kU._audioUnlocked) return;
-           null === (qU = kU._autoResume) || void 0 === qU || qU.call(kU);
-           const RU = UU.createBufferSource();
-           RU.buffer = oU, RU.connect(UU.destination), RU.start(0), UU.resume().catch((() => {})), RU.onended = () => {
-             RU.disconnect(0), kU._audioUnlocked = !0, yU.abort();
-             for (const UU of kU._howls) UU._emit("unlock")
- ... (1 more removed lines; see GitHub link above)
+       return !0
+     }
+     FU.d(uU, {
+       d: () => gU,
+       f: () => tU
+     })
+   },
+   42129: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       e: () => gU,
+       f: () => tU
+     });
+     const tU = {
+         texture: 20,
+         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L166-L167` → after: `L29179-L29180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29179-L29180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29179-L29180) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L166-L167)

```diff
-         MU = () => {
-           CU(), RU()
+         entries: {
+           bake: "bloxdSkyCellsBake"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L169-L184` → after: `L29182-L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29182-L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29182-L29200) · [Before (L169-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L169-L184)

```diff
-         ZU = oU => {
-           if (CU(), "inTap" === qU) {
-             if ("running" === UU.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), RU()
-           } else "afterPaint" === qU && (qU = "queued", (0, DU.c)(oU.timeStamp, (() => {
-             qU = "inTap", RU()
-           })))
-         };
-       for (const DU of ["touchstart", "touchend"]) document.addEventListener(DU, MU, {
-         capture: !0,
-         signal: yU.signal
-       });
-       for (const DU of VU.e) document.addEventListener(DU, ZU, {
-         capture: !0,
-         signal: yU.signal
-       })
+         reach: {
+           texture: 21,
+           declaration: "@group(3) @binding(21) var bloxdSkyCellReachTexture: texture_2d<f32>;",
+           format: "rgba16float",
+           workgroups: 16,
+           entry: "bloxdSkyCellsReach",
+           bindings: {
+             values: 0,
+             out: 1
+           }
+         }
+       },
+       aU = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
+       gU = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
+   },
+   43027: (UU, uU, FU) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L186-L187` → after: `L29202-L29217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29202-L29217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29202-L29217) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L186-L187)

```diff
-     let wU = 0;
-     const KU = null === (qU = kU._autoSuspend) || void 0 === qU ? void 0 : qU.bind(RU.Howler);
+     var tU = FU(11314),
+       aU = FU(11340),
+       gU = FU(11361);
+     const pU = [0, 0, 0, 1, 1, 1],
+       nU = (0, aU.d)([
+         [2, 0, 2, 6, 6, 6]
+       ]),
+       NU = (0, aU.d)([
+         [3, 0, 3, 5, 5, 5]
+       ]),
+       dU = (0, aU.d)([
+         [3, 3, 3, 5, 8, 5]
+       ]),
+       AU = [0, 1, 2, 3].map((UU => (0, aU.d)((0, aU.m)([
+         [3, 2, 0, 5, 7, 3]
+       ], UU))));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L189-L190` → after: `L29219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29219) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L189-L190)

```diff
-     function FU() {
-       eU();
+     function oU(UU) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L192-L200` → after: `L29221-L29269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29221-L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29221-L29269) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L192-L200)

```diff
-         ctx: UU,
-         masterGain: oU
-       } = kU;
-       return UU && oU ? {
-         ctx: UU,
-         destination: oU,
-         holdAwake: UU => {
-           var oU, yU;
-           (wU += UU ? 1 : -1, UU) ? null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU): null === (yU = kU._autoSuspend) || void 0 === yU || yU.call(kU)
+         ke: uU,
+         model: FU,
+         blockModel: aU,
+         meta: oU
+       } = tU.j[UU];
+       return void 0 !== uU ? uU : "CentreCross" === FU ? nU : null !== aU && void 0 !== aU && aU.startsWith("torch") ? oU.halfblockPlacement === gU.d.side ? AU[oU.rot - 1] : oU.halfblockPlacement === gU.d.top ? dU : NU : pU
+     }
+   },
+   42766: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       f: () => tU,
+       j: () => nU,
+       n: () => pU
+     });
+     const tU = ["starter_path", "portal_first"],
+ ... (33 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L202-L204` → after: `L29271-L29284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29271-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29271-L29284) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L202-L204)

```diff
-         wake: () => {
-           var oU;
-           "running" !== UU.state && (null === (oU = kU._autoResume) || void 0 === oU || oU.call(kU), UU.resume().catch((() => {})))
+         portal_first: {
+           title: "First steps",
+           steps: [{
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 3,
+             text: "Chop 3 logs",
+             icon: "Maple Log"
+           }]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L206` → after: `L29286-L29289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29286-L29289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29286-L29289) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L206)

```diff
-       } : null
+       };
+ 
+     function pU(UU) {
+       return "logs" === UU.goal ? UU.amount : 1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L209` → after: `L29320-L38759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR29320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L29320-L38759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L29320-L38759) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L209)

```diff
-     function eU() {
+     function aU(UU) {
+       return tU && gU(UU), UU
+     }
+ 
+     function gU(UU) {
+       if ("object" === typeof UU && null !== UU && !Object.isFrozen(UU)) {
+         Object.freeze(UU);
+         for (const uU of Object.keys(UU)) gU(UU[uU])
+       }
+     }
+   },
+   42609: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => gU,
+       e: () => pU
+     });
+ ... (9424 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L211` → after: `L38761-L38844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR38761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L38761-L38844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/119.js#L38761-L38844) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/119.js#L211)

```diff
-       (kU.volume(), kU.ctx && kU.autoUnlock) && (null === (UU = kU._unlockAudio) || void 0 === UU || UU.call(kU))
+       return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : UU
+     }
+   },
+   42102: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => gU
+     });
+     var tU = FU(2863);
+     const aU = ["none", "idle", "now"];
+ 
+     function gU() {
+       const UU = () => (0, tU.C)();
+       return {
+         memoryBytes: () => (0, tU.v)().buffer.byteLength,
+         reserveUpFront: uU => UU().wo(uU),
+         reserveAhead: uU => UU().Ho(uU),
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L2)

```diff
- export const ids = [118, 119, 120];
+ export const ids = [120];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L90)

```diff
-   39257: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       countDecodesAs: () => TU,
-       decodedAudio: () => hU
-     });
-     var qU = yU(4671),
-       RU = yU(6353);
-     const DU = RU.Howler,
-       VU = new Map;
-     let kU = 0;
-     const MU = {
-         song: 0,
-         sound: 0
-       },
-       ZU = new WeakMap,
-       nU = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   6491: (UU, uU, FU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L98-L100` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L12-L14) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L98-L100)

```diff
-     var qU, RU = yU(6356),
-       DU = yU(5298),
-       VU = yU(6045);
+     var tU, aU = FU(6493),
+       gU = FU(5441),
+       pU = FU(6183);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L105` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L19) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L105)

```diff
-       if (kU.ctx || !kU.usingWebAudio || "undefined" === typeof AudioContext || !(0, VU.l)()) return;
+       if (nU.ctx || !nU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.f)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L161` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L75) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L161)

```diff
-     }, (0, VU.l)() && (kU._unlockAudio = () => {
+     }, (0, pU.f)() && (nU._unlockAudio = () => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L194` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/120.js#L108) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/120.js#L194)

```diff
-       for (const DU of VU.e) document.addEventListener(DU, ZU, {
+       for (const gU of pU.b) document.addEventListener(gU, dU, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L3)

```diff
- export const ids = [121];
+ export const ids = [120, 121];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L5-L68` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L40) · [Before (L5-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L5-L68)

```diff
-   6356: (UU, oU, yU) => {
-     var qU;
-     ! function() {
-       var RU = function() {
-         this.init()
-       };
-       RU.prototype = {
-         init: function() {
-           var UU = this || DU;
-           return UU._counter = 1e3, UU._html5AudioPool = [], UU.html5PoolSize = 10, UU._codecs = {}, UU._howls = [], UU._muted = !1, UU._volume = 1, UU._canPlayEvent = "canplaythrough", UU._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, U … [truncated]
-         },
-         volume: function(UU) {
-           var oU = this || DU;
-           if (UU = parseFloat(UU), oU.ctx || PU(), "undefined" !== typeof UU && UU >= 0 && UU <= 1) {
-             if (oU._volume = UU, oU._muted) return oU;
-             oU.usingWebAudio && oU.masterGain.gain.setValueAtTime(UU, DU.ctx.currentTime);
- ... (48 more removed lines; see GitHub link above)
+   39659: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       countDecodesAs: () => oU,
+       decodedAudio: () => WU
+     });
+     var tU = FU(4820),
+       aU = FU(6491);
+     const gU = aU.Howler,
+       pU = new Map;
+     let nU = 0;
+     const NU = {
+         song: 0,
+         sound: 0
+       },
+       dU = new WeakMap,
+       AU = new WeakSet;
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L70-L125` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/121.js#L42-L50) · [Before (L70-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/121.js#L70-L125)

```diff
-             oU = "undefined" !== typeof Audio ? new Audio : null
-           } catch (nU) {
-             return UU
-           }
-           if (!oU || "function" !== typeof oU.canPlayType) return UU;
-           var yU = oU.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             qU = UU._navigator ? UU._navigator.userAgent : "",
-             RU = qU.match(/OPR\/([0-6].)/g),
-             VU = RU && parseInt(RU[0].split("/")[1], 10) < 33,
-             kU = -1 !== qU.indexOf("Safari") && -1 === qU.indexOf("Chrome"),
-             MU = qU.match(/Version\/(.*?) /),
-             ZU = kU && MU && parseInt(MU[1], 10) < 15;
-           return UU._codecs = {
-             mp3: !(VU || !yU && !oU.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!yU,
-             opus: !!oU.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
- ... (40 more removed lines; see GitHub link above)
+             null === tU || void 0 === tU || tU(UU)
+           } finally {
+             const FU = uU.find((UU => "loaded" === UU._state));
+             void 0 !== FU && "string" === typeof FU._src && function(UU, uU, FU) {
+               var tU;
+               nU += FU - (null !== (tU = pU.get(uU)) && void 0 !== tU ? tU : 0), pU.set(uU, FU);
+               const aU = dU.get(UU);
+               void 0 !== aU && NU[aU]++
+             }(FU, FU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
```
