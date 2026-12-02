# Changed — Bundle Modifications Report (Part 019 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `19 / 79` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L952-L1000` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L155) · [Before (L952-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L952-L1000)

```diff
-       let {
-         store: Lr
-       } = rr;
-       const tr = (0, ur.i)(Lr, "hud"),
-         sr = (0, ur.i)(Lr, "leaderboard"),
-         Kr = (0, er.j)();
-       ! function(rr) {
-         (0, pr.useEffect)((() => {
-           const Lr = (0, Ir.q)({
-               headshot: (Lr, tr) => {
-                 var pr;
-                 const sr = performance.now(),
-                   Kr = rr.get("killfeed").findLast((rr => {
-                     let {
-                       at: pr,
-                       wire: Kr
- ... (33 more removed lines; see GitHub link above)
+       return RU(UU) ? "vertexOutputs.position" : "gl_Position"
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1003-L1032` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L158-L159) · [Before (L1003-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1003-L1032)

```diff
-     function wL(rr) {
-       let {
-         store: Lr,
-         protectionEndsAt: tr
-       } = rr;
-       const {
-         isTouchScreen: pr
-       } = (0, Ar.q)(["isTouchScreen"]), sr = (0, dr.g)("aimingOverlay", "none"), Kr = (0, Hr.jsx)(NL, {
-         endsAt: tr
-       }), Cr = (0, Hr.jsx)(KL, {
-         store: Lr
-       }), br = (0, Hr.jsx)(sL, {
-         store: Lr
-       });
-       if (!pr) return (0, Hr.jsxs)(BL.d, {
-         place: "OverHotbar",
- ... (14 more removed lines; see GitHub link above)
+     function FU(UU, oU) {
+       return RU(UU) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${oU}}` : `void main() {${oU}}`
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1040-L1118` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L162-L163) · [Before (L1040-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1040-L1118)

```diff
-     function fL(rr) {
-       var Lr;
-       let {
-         store: tr,
-         variation: pr,
-         state: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = (0, ur.i)(tr, "death"), br = (0, ur.i)(tr, "leaderboard"), kr = (0, er.k)(), Sr = (0, lL.b)(Cr, sr.alive), [, Rr, Nr, qr, ar, Zr, xr, jr, gr] = null !== Sr && void 0 !== Sr ? Sr : [], cr = "player" === Rr && "" !== Nr, lr = null === (Lr = br.find((rr = … [truncated]
-       return (0, Hr.jsxs)("div", {
-         className: "ShootingDeathCard MatchDeathCard",
-         style: {
-           "--team": cr && lr ? wr(lr, pr) : void 0
-         },
-         children: [(0, Hr.jsx)(cL.b, {
- ... (63 more removed lines; see GitHub link above)
+     function eU(UU, oU) {
+       return RU(UU) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${oU}}` : `void main() {${oU}}`
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1121-L1128` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L166-L168) · [Before (L1121-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1121-L1128)

```diff
-     function uL(rr) {
-       switch (rr) {
-         case "self":
-           return `${vr}diedSelf`;
-         case "void":
-           return `${vr}diedVoid`;
-         default:
-           return "respawnPage:youDied"
+     function lU(UU, oU, yU) {
+       if (RU(UU)) {
+         return [`var ${oU}Sampler: sampler;`, `var ${oU}: ${"2dArray"===yU?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1146-L1160` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L173-L174) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1146-L1160)

```diff
-     function DL(rr) {
-       let {
-         store: Lr
-       } = rr;
-       const tr = (0, ur.i)(Lr, "roundEnd"),
-         pr = (0, ur.i)(Lr, "hud").wire,
-         sr = (0, HL.i)("localPlayerAlive"),
-         Kr = (0, qr.h)(tr.lobbyAt),
-         Cr = (0, er.j)();
-       return "roundEnd" !== tr.wire[0] || !pr || !sr || Kr <= 0 || Cr ? null : (0, Hr.jsx)(TL, {
-         wire: tr.wire,
-         hud: pr,
-         lobbyAt: tr.lobbyAt,
-         secondsLeft: Kr
-       }, tr.lobbyAt)
+     function sU(UU, oU, yU) {
+       return RU(UU) ? `textureSample(${oU}, ${oU}Sampler, ${yU})` : `texture2D(${oU}, ${yU})`
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1260-L1281` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L178-L179) · [Before (L1260-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1260-L1281)

```diff
-       const [, Kr, Cr, br, , kr] = Lr;
-       return pr && tr ? rr(`${vr}teamWins`, {
-         team: cr(br) ? rr(jr[br]) : br
-       }) : pr ? "" === kr ? rr(`${vr}matchOver`) : rr(`${vr}playerWins`, {
-         name: sr(kr)
-       }) : "win" === Kr ? rr(`${vr}victory`) : tr || 0 === Cr ? rr(`${vr}defeat`) : Cr <= YL.length ? rr(YL[Cr - 1]) : rr(`${vr}placeNth`, {
-         place: String(Cr)
-       })
-     }
- 
-     function WL(rr, Lr, tr, pr, sr) {
-       switch (Lr) {
-         case "timeUp":
-           return rr(iL[pr]);
-         case "target": {
-           const Lr = nL[pr];
- ... (6 more removed lines; see GitHub link above)
+       if (RU(UU)) {
+         return `${DU?"textureSampleLevel":"textureSample"}(${oU}, ${oU}Sampler, ${yU}, ${ZU(UU,`round(${qU})`)}${DU?`, ${DU}`:""})`
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1286-L1341` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L186) · [Before (L1286-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1286-L1341)

```diff
-       let {
-         entry: Lr,
-         place: tr,
-         mvp: pr,
-         tdm: sr
-       } = rr;
-       const {
-         t: Kr
-       } = (0, Br.z)(), Cr = (0, er.k)(), [br, kr, Sr, Rr, qr] = Lr, ar = (0, er.h)();
-       return (0, Hr.jsxs)("div", {
-         className: Nr()("ShootingPodiumCard", `Place${tr+1}`, {
-           Mvp: pr,
-           Mine: br === ar,
-           Team: sr
-         }),
-         style: sr ? xr(Sr, "tdm") : void 0,
- ... (40 more removed lines; see GitHub link above)
+       return RU(UU) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1345-L1688` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L190-L193) · [Before (L1345-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1345-L1688)

```diff
-       return (0, Hr.jsxs)(Hr.Fragment, {
-         children: [(0, Hr.jsx)(vL, {
-           ...rr
-         }), (0, Hr.jsx)(oL, {
-           ...rr
-         }), (0, Hr.jsx)(or, {
-           ...rr
-         })]
-       })
-     }
-     const AL = "CubeWarfareUi",
-       dL = "CubeWarfareFfa",
-       IL = function(rr, Lr, tr, Kr) {
-         let {
-           localPlayerId: Rr
-         } = Kr;
- ... (328 more removed lines; see GitHub link above)
+       return RU(UU) ? {
+         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
+       } : {
+         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1693-L1697` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L198) · [Before (L1693-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1693-L1697)

```diff
-       return Math.abs(Math.atan2(Math.sin(rr - Lr), Math.cos(rr - Lr)))
-     }
- 
-     function Sr(rr) {
-       return Math.max(0, Math.min(1, rr))
+       return RU(UU) ? `vertexInputs.${oU}` : oU
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1701-L1930` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L202) · [Before (L1701-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1701-L1930)

```diff
-       const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
-     }
-   },
-   41688: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => br
-     });
-     var pr = tr(38839),
-       sr = tr(2282),
-       Kr = tr(41671),
-       Cr = tr(1423);
- 
-     function br(rr) {
-       let {
-         status: Lr,
-         cards: tr
- ... (214 more removed lines; see GitHub link above)
+       return RU(UU) ? `vertexOutputs.${oU}` : oU
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1963-L2144` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L205-L206) · [Before (L1963-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L1963-L2144)

```diff
-     function Er(rr) {
-       var Lr, tr, sr, Br, ar;
-       let {
-         maps: jr,
-         myVoteWeight: Hr,
-         votes: Er,
-         imageDir: Fr,
-         mutationLabel: ir,
-         className: nr
-       } = rr;
-       const {
-         t: Dr
-       } = (0, gr.z)(), Tr = (0, kr.usePurchasesAllowed)(), Jr = Hr > 1, Wr = !Jr && Tr && (0, Rr.c)(Date.now()), Pr = (0, wr.g)(lr.d, Er.getView()), {
-         isTouchScreen: or,
-         openInGameMenuName: Or,
-         openEverythingMenuName: Ar
- ... (166 more removed lines; see GitHub link above)
+     function YU(UU, oU) {
+       return RU(UU) ? `fragmentInputs.${oU}` : oU
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2147-L2221` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L209-L210) · [Before (L2147-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2147-L2221)

```diff
-     function Fr(rr) {
-       let {
-         voters: Lr
-       } = rr;
-       const tr = (0, jr.i)("players");
-       return (0, fr.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: Lr.slice(0, Hr).map((rr => {
-           var Lr;
-           const pr = null === (Lr = tr.byId[rr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
-           return pr && (0, fr.jsx)(ar.d, {
-             cosmetics: pr
-           }, rr)
-         }))
-       })
-     }
- ... (59 more removed lines; see GitHub link above)
+     function QU(UU, oU) {
+       return RU(UU) ? `uniforms.${oU}` : oU
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2224-L2245` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L213-L214) · [Before (L2224-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2224-L2245)

```diff
-     function qr(rr) {
-       let {
-         columns: Lr,
-         teamStyle: tr,
-         rows: pr,
-         getRowKey: Kr,
-         renderRow: Cr,
-         className: br
-       } = rr;
-       return (0, Nr.jsx)("div", {
-         className: sr()("MatchBoardColumn", br),
-         style: tr,
-         children: (0, Nr.jsx)(kr.b, {
-           className: sr()("MatchBoardTable", {
-             Team: void 0 !== tr
-           }),
- ... (6 more removed lines; see GitHub link above)
+     function AU(UU, oU, yU) {
+       return RU(UU) ? `frame.${oU}` : yU
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2249-L2281` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L218) · [Before (L2249-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2249-L2281)

```diff
-       let {
-         playerId: Lr,
-         name: tr,
-         mine: pr,
-         dead: Kr,
-         values: Cr,
-         lead: br,
-         note: kr,
-         style: Sr
-       } = rr;
-       return (0, Nr.jsxs)("tr", {
-         className: sr()({
-           Mine: pr,
-           Dead: Kr
-         }),
-         style: Sr,
- ... (17 more removed lines; see GitHub link above)
+       return RU(UU) ? "scene.vEyePosition" : "vEyePosition"
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2296-L2326` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L222) · [Before (L2296-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2296-L2326)

```diff
-       let {
-         secondsLeft: Lr,
-         totalSeconds: tr,
-         done: pr,
-         className: Sr
-       } = rr;
-       const Rr = tr > 0 ? Math.min(1, Lr / tr) : 0;
-       return (0, Cr.jsxs)("div", {
-         className: sr()("MatchCountdownRing", Sr),
-         children: [(0, Cr.jsxs)("svg", {
-           viewBox: "0 0 44 44",
-           children: [(0, Cr.jsx)("circle", {
-             className: "MatchCountdownRingTrack",
-             cx: "22",
-             cy: "22",
-             r: br
- ... (15 more removed lines; see GitHub link above)
+       return RU(UU) ? "mesh.visibility" : "visibility"
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2339-L2397` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L226) · [Before (L2339-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2339-L2397)

```diff
-       let {
-         killerId: Lr,
-         eyebrow: tr,
-         title: br,
-         detail: kr,
-         state: Sr
-       } = rr;
-       return (0, Cr.jsxs)("div", {
-         className: "MatchDeathKiller",
-         children: [null !== Lr && (0, Cr.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Cr.jsx)(Kr.b, {
-             playerId: Lr
-           })
-         }), null === Lr && (0, Cr.jsx)("div", {
-           className: "MatchDeathHead MatchDeathSkull",
- ... (43 more removed lines; see GitHub link above)
+       return RU(UU) ? "fragmentInputs.position" : "gl_FragCoord"
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2401-L2408` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L230) · [Before (L2401-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2401-L2408)

```diff
-       var Lr;
-       let {
-         playerId: tr
-       } = rr;
-       const pr = null === (Lr = (0, Cr.i)("players").byId[tr]) || void 0 === Lr ? void 0 : Lr.cosmetics;
-       return (0, Sr.jsx)(br.d, {
-         cosmetics: null !== pr && void 0 !== pr ? pr : {}
-       })
+       return RU(UU) ? "fragmentOutputs.color" : "gl_FragColor"
```

#### 38. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2411-L2412` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L233-L234) · [Before (L2411-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2411-L2412)

```diff
-     function yr() {
-       return (0, Cr.g)("players", (rr => rr.localId))
+     function zU(UU, oU) {
+       return RU(UU) ? `dpdx(${oU})` : `dFdx(${oU})`
```

#### 39. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2415-L2416` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L237-L238) · [Before (L2415-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2415-L2416)

```diff
-     function qr() {
-       return (0, Cr.g)("connectedGame", (rr => rr.replay))
+     function vU(UU, oU) {
+       return RU(UU) ? `dpdy(${oU})` : `dFdy(${oU})`
```

#### 40. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2419-L2437` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L241-L242) · [Before (L2419-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2419-L2437)

```diff
-     function Br(rr) {
-       let {
-         icon: Lr,
-         value: tr,
-         label: pr,
-         gold: sr = !1
-       } = rr;
-       return (0, Sr.jsxs)("div", {
-         className: "MatchStat",
-         children: [(0, Sr.jsxs)("b", {
-           className: Kr()("FullyFancyText", {
-             Gold: sr
-           }),
-           children: [Lr, tr]
-         }), (0, Sr.jsx)("span", {
-           className: "SmallTextBold",
- ... (3 more removed lines; see GitHub link above)
+     function tU(UU, oU) {
+       return RU(UU) ? `inverseSqrt(${oU})` : `inversesqrt(${oU})`
```

#### 41. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2440-L2447` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L245-L246) · [Before (L2440-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2440-L2447)

```diff
-     function ar(rr) {
-       let {
-         children: Lr
-       } = rr;
-       return (0, Sr.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: Lr
-       })
+     function gU(UU, oU, yU, qU) {
+       return RU(UU) ? `select(${qU}, ${yU}, ${oU})` : `((${oU}) ? (${yU}) : (${qU}))`
```

#### 42. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2457-L2464` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L249-L250) · [Before (L2457-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2457-L2464)

```diff
-     function Kr(rr) {
-       (0, pr.useEffect)((() => {
-         if (!rr) return;
-         const Lr = (0, sr.H)(sr.C);
-         return () => {
-           Lr(), (0, sr.i)()
-         }
-       }), [rr])
+     function LU(UU, oU, yU) {
+       return RU(UU) ? `((${oU}) - (${yU}) * floor((${oU}) / (${yU})))` : `mod(${oU}, ${yU})`
```

#### 43. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2474-L2483` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L253-L254) · [Before (L2474-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2474-L2483)

```diff
-     function Kr(rr, Lr) {
-       var tr;
-       const Kr = (0, pr.useRef)(performance.now()),
-         Cr = (0, pr.useRef)(Lr);
-       !Lr && Cr.current && (Kr.current = performance.now()), Cr.current = Lr;
-       const br = (0, pr.useRef)(null);
-       return rr && rr.at >= Kr.current - sr && (br.current = {
-         diedAt: Kr.current,
-         wire: rr.wire
-       }), (null === (tr = br.current) || void 0 === tr ? void 0 : tr.diedAt) === Kr.current ? br.current.wire : null
+     function IU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${yU}, ${oU}.a);` : `${oU}.rgb = ${yU};`
```

#### 44. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2496-L2517` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L257-L258) · [Before (L2496-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2496-L2517)

```diff
-     function kr(rr, Lr) {
-       (0, pr.useLayoutEffect)((() => {
-         if (!rr || null === Lr) return;
-         let tr = null;
-         const pr = rr => {
-             tr = rr, null === rr ? document.body.style.removeProperty(Cr) : document.body.style.setProperty(Cr, `${rr}px`)
-           },
-           kr = () => {
-             var Lr;
-             const Cr = document.querySelector(".InGameUi .Killfeed");
-             if (!Cr) return void pr(null);
-             const kr = br * (0, Kr.getRemInPx)(),
-               Sr = Cr.getBoundingClientRect().top - (null !== (Lr = tr) && void 0 !== Lr ? Lr : kr);
-             pr(Math.max(Math.ceil(kr), Math.ceil(rr.getBoundingClientRect().bottom + sr.e - Sr)))
-           },
-           Sr = new ResizeObserver(kr);
- ... (6 more removed lines; see GitHub link above)
+     function BU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${oU}.rgb * (${yU}), ${oU}.a);` : `${oU}.rgb *= ${yU};`
```

#### 45. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2526-L2535` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L261-L262) · [Before (L2526-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2526-L2535)

```diff
-     function sr(rr) {
-       const [, Lr] = (0, pr.useReducer)((rr => rr + 1), 0);
-       (0, pr.useEffect)((() => {
-         const tr = rr - performance.now();
-         if (0 === rr || tr <= 0) return;
-         const pr = window.setTimeout(Lr, tr);
-         return () => {
-           window.clearTimeout(pr)
-         }
-       }), [rr])
+     function jU(UU, oU, yU) {
+       return RU(UU) ? `${oU} = vec4f(${yU}, ${oU}.w);` : `${oU}.xyz = ${yU};`
```

#### 46. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2538` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L265) · [Before (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2538)

```diff
-   41657: (rr, Lr, tr) => {
+   43243: (UU, oU, yU) => {
```

#### 47. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2540-L2541` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L267) · [Before (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2540-L2541)

```diff
-       c: () => pr,
-       f: () => sr
+       c: () => qU
```

#### 48. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2543-L2547` → after: `L269-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L269-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/294.js#L269-L278) · [Before (L2543-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/294.js#L2543-L2547)

```diff
-     const pr = "mapvote";
- 
-     function sr(rr, Lr) {
-       const tr = rr.reduce(((rr, Lr) => rr + Lr[5]), 0);
-       return 0 === tr ? 0 === rr.length ? 0 : Math.round(100 / rr.length) : Math.round(rr[Lr][5] / tr * 100)
+     class qU {
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersRepository : qU.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.ShadersStore : qU.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? qU.IncludesShadersStore : qU.IncludesShadersStoreWGSL
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L4-L6)

```diff
-   42124: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => jL
+   44415: (UU, oU, yU) => {
+     yU.d(oU, {
+       noaDevTools: () => TU
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L14` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L8-L19) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L8-L14)

```diff
-     const pr = 2.5,
-       sr = 1500,
-       Kr = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
+     var qU = yU(40350),
+       RU = yU(40334),
+       DU = yU(2794),
+       VU = yU(2105),
+       kU = yU(44177);
+ 
+     function MU(UU) {
+       const {
+         bT: oU
+       } = UU, yU = oU.engine, qU = {
+         width: yU.getRenderWidth(),
+         height: yU.getRenderHeight()
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L16-L22` → after: `L21-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L21-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L21-L41) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L16-L22)

```diff
-     var Cr = tr(72),
-       br = tr(3672),
-       kr = tr(1218),
-       Sr = tr.n(kr),
-       Rr = tr(38839),
-       Nr = tr(1317),
-       yr = tr(1669);
+       return {
+         canvas: yU.getRenderingCanvas(),
+         maxTextureSize: yU.getCaps().maxTextureSize,
+         YT: () => !UU.xT,
+         resize: (UU, oU) => {
+           yU.setSize(UU, oU)
+         },
+         restoreSize: () => {
+           yU.setSize(qU.width, qU.height), oU.resize()
+         },
+         onFrameDrawn: yU => {
+           const qU = () => {
+             oU.VY && yU()
+           };
+           return UU.on("afterRender", qU), () => {
+             UU.off("afterRender", qU)
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L25-L29` → after: `L44-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L44-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L44-L227) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L25-L29)

```diff
-       (0, Cr.useLayoutEffect)((() => {
-         if (!Lr) return;
-         const tr = document.documentElement.classList;
-         return tr.add(rr), () => {
-           tr.remove(rr)
+       let {
+         width: ZU,
+         height: nU,
+         colouring: TU
+       } = oU;
+       const hU = "normals" === TU,
+         PU = "depth" === TU;
+       return new Promise((oU => {
+         try {
+           const pU = (0, DU.g)();
+           if (pU.bT.wm) return "screenshot" !== UU || null !== TU ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void oU()) : void(0, kU.g)(MU(pU), ZU, nU).finally(oU);
+           const mU = pU.bT.engine,
+             CU = pU.bT.iW(),
+             wU = ZU,
+             KU = nU;
+           Promise.all([Promise.all([yU.e(315), yU.e(316), yU.e(291)]).then((() => yU(66761))), Promise.all([yU.e(290), yU.e(289), yU.e(315), yU.e(316), yU.e(313), yU.e(317), yU.e(320), yU.e(661), yU.e(296)]).then((() => yU(66763))), Promise.all([yU.e(290), yU.e(289), yU.e(315), y … [truncated]
+ ... (168 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L31` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L229) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L31)

```diff
-       }), [rr, Lr])
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L43` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L231) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L33-L43)

```diff
-     var Br = tr(38865),
-       ar = tr(33);
-     const er = "fortsRoundChanged",
-       Zr = "fortsSelfChanged",
-       vr = "fortsToastChanged",
-       wr = "fortsMarkersChanged",
-       xr = "fortsRoundEndChanged",
-       jr = "fortsFrozenByChanged",
-       gr = "fortsItemChanged",
-       cr = "fortsBoardChanged";
-     class lr {
+     const TU = new class {
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L45-L78` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L233) · [Before (L45-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L45-L78)

```diff
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
-           intro: null
- ... (18 more removed lines; see GitHub link above)
+         this.tools = ZU.ALL_DEV_TOOLS
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L80-L93` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L235-L236) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L80-L93)

```diff
-       receiveSelf(rr) {
-         let [Lr, tr, pr, sr, Kr, Cr, br] = rr;
-         const kr = performance.now(),
-           Sr = this.self.frozenEndsAt > kr;
-         this.self = {
-           reloadEndsAt: kr + Lr,
-           reloadMs: Math.max(1, tr),
-           frozenEndsAt: pr > 0 ? kr + pr : 0,
-           frozenMs: pr > 0 ? Sr ? this.self.frozenMs : pr : 1,
-           thawing: sr,
-           protectedEndsAt: Kr > 0 ? kr + Kr : 0,
-           frost: Cr,
-           frostMax: Math.max(1, br)
-         }, ar.l.qN(Zr, this.self, !0)
+       downloadScene(UU, oU) {
+         return nU(UU, oU)
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L95-L123` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L238-L242) · [Before (L95-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L95-L123)

```diff
-       receiveToast(rr) {
-         this.toasts = {
-           ...this.toasts,
-           [rr[0]]: {
-             wire: rr,
-             key: ++this.toastKey,
-             until: performance.now() + rr[4]
-           }
-         }, ar.l.qN(vr, this.toasts, !0)
-       }
-       receiveMarkers(rr) {
-         this.markers = rr, this.markersAt = performance.now(), ar.l.qN(wr, this.markers, !0)
-       }
-       receiveRoundEnd(rr) {
-         const Lr = "roundEnd" === rr[0] ? performance.now() + rr[6] : 0;
-         this.roundEnd = {
- ... (13 more removed lines; see GitHub link above)
+       async setAmbientLightIntensity(UU) {
+         const {
+           Color3: oU
+         } = await Promise.all([yU.e(290), yU.e(293)]).then((() => yU(40080)));
+         (0, DU.g)().bT.iW().ambientColor = oU.FromArray([UU, UU, UU])
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L125-L126` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L244-L247) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L125-L126)

```diff
-       receiveBoard(rr) {
-         this.board = rr, ar.l.qN(cr, this.board, !0)
+       capturePhoto(UU, oU, yU) {
+         return function(UU, oU, yU, qU) {
+           return (0, kU.d)(MU(UU), oU, yU, qU)
+         }((0, DU.g)(), UU, oU, yU)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L129` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L249-L250) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L128-L129)

```diff
-       receiveFrozenBy(rr) {
-         this.frozenBy = rr, ar.l.qN(jr, this.frozenBy, !0)
+       snapshotNextFrame() {
+         return (0, kU.h)(MU((0, DU.g)()))
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L132` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L253-L263) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L132)

```diff
-     var fr = tr(1423);
+   },
+   44177: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => kU,
+       g: () => ZU,
+       h: () => MU
+     });
+     var qU = yU(2111);
+     const RU = 33177600,
+       DU = 3e4;
+     let VU = !1;
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L134-L136` → after: `L265-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L265-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L265-L270) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L134-L136)

```diff
-     function ur(rr) {
-       let {
-         className: Lr
+     function kU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+         scale: kU = 1,
+         type: MU = "image/png",
+         quality: ZU
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L138-L161` → after: `L272-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L272-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L272-L330) · [Before (L138-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L138-L161)

```diff
-       return (0, fr.jsx)("svg", {
-         className: Lr,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, fr.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((rr => (0, fr.jsxs)("g", {
-             transform: `rotate(${rr})`,
-             children: [(0, fr.jsx)("line", {
-               x1: "0",
-               y1: "-10",
-               x2: "0",
-               y2: "10"
- ... (8 more removed lines; see GitHub link above)
+       return UU.YT() ? VU ? Promise.reject(new Error("A screenshot is already being taken")) : (VU = !0, new Promise(((qU, nU) => {
+         let TU, hU = 2,
+           PU = null;
+         const pU = () => {
+           var oU;
+           VU = !1, null === (oU = PU) || void 0 === oU || oU(), clearTimeout(TU);
+           try {
+             UU.restoreSize()
+           } catch (yU) {
+             console.error("A screenshot couldn't size the canvas back", yU)
+           }
+         };
+         TU = setTimeout((() => {
+           pU(), nU(new Error("No frame was drawn to capture"))
+         }), DU);
+         try {
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L165-L208` → after: `L334-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L334-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L334-L342) · [Before (L165-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L165-L208)

```diff
-       let {
-         className: Lr
-       } = rr;
-       return (0, fr.jsxs)("svg", {
-         className: Lr,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, fr.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, fr.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
-           r: "5",
- ... (28 more removed lines; see GitHub link above)
+       return UU.YT() ? new Promise(((oU, yU) => {
+         let qU;
+         const RU = UU.onFrameDrawn((() => {
+           RU(), clearTimeout(qU), createImageBitmap(UU.canvas).then(oU, yU)
+         }));
+         qU = setTimeout((() => {
+           RU(), yU(new Error("No frame was drawn to take"))
+         }), DU)
+       })) : Promise.reject(new Error("No game is drawing"))
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L210-L241` → after: `L344-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L344-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L344-L350) · [Before (L210-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L210-L241)

```diff
- 
-     function Er(rr) {
-       let {
-         className: Lr
-       } = rr;
-       return (0, fr.jsxs)("svg", {
-         className: Lr,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, fr.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, fr.jsx)("rect", {
- ... (16 more removed lines; see GitHub link above)
+     async function ZU(UU, oU, yU) {
+       try {
+         const RU = await kU(UU, oU, yU);
+         (0, qU.d)(RU.blob, `bloxd-screenshot-${RU.width}x${RU.height}-${Date.now()}.png`)
+       } catch (RU) {
+         console.error("Error taking screenshot:", RU)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L244-L259` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L363-L367) · [Before (L244-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L244-L259)

```diff
-     function Yr(rr) {
-       let {
-         className: Lr
-       } = rr;
-       return (0, fr.jsx)("svg", {
-         className: Lr,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, fr.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
+     function VU(UU, oU) {
+       const yU = UU;
+       yU._noaFaceGroups = null !== oU && void 0 !== oU ? oU : null, yU._noaFaceEpoch = -1, yU._noaFaceMask = -1, yU._noaFaceCount = -1, yU._noaFaceMaterial = null;
+       const qU = UU.ZY;
+       qU && 1 === qU.length && (qU[0].indexStart = 0, qU[0].indexCount = UU.getTotalIndices())
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L541-L554` → after: `L370-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L370-L377) · [Before (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L541-L554)

```diff
-     function ir(rr) {
-       let {
-         icon: Lr,
-         className: tr
-       } = rr;
-       if (!Lr || !(Lr in Fr)) return null;
-       const {
-         Icon: pr,
-         fill: sr
-       } = Fr[Lr];
-       return (0, fr.jsx)("div", {
-         className: `FortsBadge Fill-${sr}${tr?` ${tr}`:""}`,
-         children: (0, fr.jsx)(pr, {})
-       })
+     function kU(UU, oU) {
+       if (oU) {
+         DU++;
+         for (const oU of UU) {
+           const UU = oU._noaFaceGroups;
+           UU && VU(oU, UU)
+         }
+       } else DU = Math.max(0, DU - 1)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L558-L560` → after: `L380-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L380-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L380-L394) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L558-L560)

```diff
-     function Dr(rr) {
-       const [Lr, tr] = (0, Cr.useState)(null);
-       return (0, Cr.useLayoutEffect)((() => {
+     function MU(UU, oU, yU) {
+       let RU = -1,
+         DU = 0;
+       for (let VU = 0; VU < qU.f; VU++) {
+         const yU = UU[VU],
+           kU = UU[VU + 1];
+         kU > yU && oU & 1 << qU.b[VU] && (RU < 0 && (RU = yU), DU = kU)
+       }
+       return RU < 0 ? (yU[0] = 0, yU[1] = 0, 0) : (yU[0] = RU, yU[1] = DU - RU, DU - RU)
+     }
+     class ZU {
+       constructor(UU, oU) {
+         this.rT = UU, this.engine = oU, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       }
+       apply(UU, oU) {
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L562-L569` → after: `L396-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L396-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L396-L426) · [Before (L562-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L562-L569)

```diff
-         const Lr = [nr.g, nr.i].map((rr => document.querySelector(`.${rr}`))).filter((rr => null !== rr)),
-           pr = () => {
-             const pr = rr.getBoundingClientRect();
-             let sr = null;
-             for (const rr of Lr) {
-               const Lr = rr.getBoundingClientRect();
-               var Kr;
-               if (Lr.width > 0 && pr.left < Lr.right + nr.e && pr.right > Lr.left - nr.e) sr = Math.max(null !== (Kr = sr) && void 0 !== Kr ? Kr : 0, Math.ceil(Lr.bottom) + nr.e / 2)
+         const yU = oU.getProjectionMatrix().m,
+           VU = 0 === DU && 0 === yU[15],
+           kU = oU.globalPosition,
+           {
+             engine: ZU
+           } = this,
+           nU = VU ? (0, RU.c)(yU, ZU.getRenderWidth(), ZU.getRenderHeight()) : 0;
+         kU.x === this.eyeX && kU.y === this.eyeY && kU.z === this.eyeZ && nU === this.focalPx && VU === this.culling || (this.epoch++, this.eyeX = kU.x, this.eyeY = kU.y, this.eyeZ = kU.z, this.focalPx = nU, this.culling = VU);
+         const {
+           epoch: TU,
+           range: hU
+         } = this, PU = this.rT / 2, pU = PU * Math.sqrt(3), mU = UU.data, CU = UU.length;
+         let wU = 0;
+         for (let DU = 0; DU < CU; DU++) {
+           const UU = mU[DU],
+             oU = UU._noaFaceGroups;
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L571-L578` → after: `L428-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L428-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L428-L434) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L571-L578)

```diff
-             tr(sr)
-           };
-         pr();
-         const sr = new ResizeObserver(pr);
-         sr.observe(rr);
-         for (const rr of Lr) sr.observe(rr);
-         return window.addEventListener("resize", pr), () => {
-           sr.disconnect(), window.removeEventListener("resize", pr)
+             if (DU && ZU !== UU._noaFaceMask) {
+               UU._noaFaceMask = ZU;
+               let yU = 0,
+                 RU = oU[qU.f]; - 1 !== ZU && (RU = MU(oU, ZU, hU), yU = hU[0]), UU._noaFaceCount = RU, DU.indexStart = 6 * yU, DU.indexCount = 6 * RU, DU.setBoundingInfo(UU.n_())
+             }
+           }
+           oU && 0 === UU._noaFaceCount || (mU[wU++] = UU)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L580` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L436-L437) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L580)

```diff
-       }), [rr]), Lr
+         UU.length = wU
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L582-L596` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L439-L447) · [Before (L582-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L582-L596)

```diff
-     const Tr = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       Jr = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
-         }
-       };
+   },
+   40334: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => MU,
+       f: () => kU
+     });
+     const qU = new WeakSet;
+     let RU = 0;
+     const DU = new Set;
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L598-L653` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L449-L450) · [Before (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L598-L653)

```diff
-     function Wr(rr) {
-       let {
-         toast: Lr,
-         team: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), sr = function(rr) {
-         const [, Lr] = (0, Cr.useState)(0);
-         return (0, Cr.useEffect)((() => {
-           const tr = rr ? rr.until - performance.now() : 0;
-           if (tr <= 0) return;
-           const pr = window.setTimeout((() => {
-             Lr((rr => rr + 1))
-           }), tr);
-           return () => {
- ... (40 more removed lines; see GitHub link above)
+     function VU(UU, oU) {
+       UU._data = oU
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L657-L669` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L454-L455) · [Before (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L657-L669)

```diff
-       let {
-         icon: Lr,
-         text: tr
-       } = rr;
-       return (0, fr.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, fr.jsx)(ir, {
-           icon: Lr,
-           className: "FortsStepBadge"
-         }), (0, fr.jsx)("span", {
-           children: tr
-         })]
-       })
+       var oU, yU;
+       (null !== (oU = null === (yU = UU.getBuffer()) || void 0 === yU ? void 0 : yU.capacity) && void 0 !== oU ? oU : 0) > 0 && (qU.add(UU), 0 === RU ? VU(UU, null) : DU.add(UU))
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L749-L783` → after: `L459-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L459-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L459-L478) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L749-L783)

```diff
-       let {
-         store: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Nr.z)(), [pr, sr] = (0, yr.g)(cr, Lr.board);
-       return pr || 0 !== sr.length ? (0, fr.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [pr && (0, fr.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [tr("snowballFortsHud:nextMapLabel"), (0, fr.jsx)("b", {
-             children: pr
-           })]
-         }), sr.length > 0 && (0, fr.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, fr.jsx)(Yr, {
- ... (19 more removed lines; see GitHub link above)
+       RU++;
+       for (const yU of function(UU) {
+           const oU = new Set;
+           for (const RU of UU) {
+             const UU = RU.geometry;
+             for (const RU of Object.values(null !== (yU = null === UU || void 0 === UU ? void 0 : UU.getVertexBuffers()) && void 0 !== yU ? yU : {})) {
+               var yU;
+               const UU = RU.getWrapperBuffer();
+               qU.has(UU) && oU.add(UU)
+             }
+           }
+           return oU
+         }(UU)) yU.getData() || ZU(yU), DU.add(yU);
+       let oU = !0;
+       return () => {
+         if (oU && (oU = !1, RU--, 0 === RU)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L799-L839` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L482-L486) · [Before (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L799-L839)

```diff
-       let {
-         store: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Nr.z)(), pr = (0, yr.g)(gr, Lr.item), sr = (0, Br.e)(pr.endsAt);
-       if (!pr.item || sr <= 0) return null;
-       const Cr = Kr[pr.item];
-       return (0, fr.jsxs)("div", {
-         className: Sr()("FortsItemChip", `Item-${pr.item}`),
-         children: [(0, fr.jsx)(ir, {
-           icon: pr.item,
-           className: "FortsItemBadge"
-         }), (0, fr.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, fr.jsxs)("div", {
- ... (25 more removed lines; see GitHub link above)
+       const oU = UU.getBuffer();
+       if (!oU || !(oU.capacity > 0)) return;
+       const yU = UU._engine,
+         qU = new Uint8Array(oU.capacity);
+       yU.bindArrayBuffer(oU), yU._gl.getBufferSubData(yU._gl.ARRAY_BUFFER, 0, qU), yU._resetVertexBufferBinding(), VU(UU, qU)
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L841-L868` → after: `L488-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L488-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L488-L510) · [Before (L841-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L841-L868)

```diff
-     const Xr = (0, Cr.forwardRef)((function(rr, Lr) {
-         let {
-           item: tr
-         } = rr;
-         const {
-           t: pr
-         } = (0, Nr.z)(), {
-           Icon: sr,
-           fill: Kr
-         } = Fr[tr && tr in Fr ? tr : "crate"];
-         return (0, fr.jsxs)("div", {
-           ref: Lr,
-           className: "FortsMarker Kind-crate",
-           children: [(0, fr.jsx)("div", {
-             className: `FortsCrateBadge Fill-${Kr}`,
-             children: (0, fr.jsx)(sr, {
- ... (12 more removed lines; see GitHub link above)
+   },
+   40345: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       f: () => DU,
+       i: () => MU,
+       k: () => qU,
+       n: () => kU,
+       q: () => RU,
+       s: () => ZU
+     });
+     const qU = 6,
+       RU = [0, 2, 4, 1, 3, 5, 0, 2],
+       DU = 6,
+       VU = [1, 0, 3, 2, 5, 4];
+     for (let nU = DU; nU < RU.length; nU++)
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L871-L916` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L513) · [Before (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L871-L916)

```diff
-       let {
-         store: Lr,
-         reticle: tr,
-         markers: pr
-       } = rr;
-       const sr = (0, yr.g)(er, Lr.round),
-         Kr = (0, yr.g)(Zr, Lr.self),
-         Cr = (0, yr.g)(vr, Lr.toasts),
-         br = (0, yr.g)(wr, Lr.markers),
-         kr = (0, yr.g)(jr, Lr.frozenBy),
-         Sr = "roundEnd" === (0, yr.g)(xr, Lr.roundEnd).wire[0],
-         Nr = "round" === sr.wire[0] ? sr.wire[1] : null;
-       return (0, fr.jsxs)(fr.Fragment, {
-         children: [(0, fr.jsx)(rL, {
-           wire: br,
-           markers: pr
- ... (30 more removed lines; see GitHub link above)
+       return !!UU && UU.backFaceCulling && (0 === UU.transparencyMode || 1 === UU.transparencyMode)
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L918-L980` → after: `L515-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L515-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L515-L528) · [Before (L918-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L918-L980)

```diff
-     const Gr = (0, Cr.memo)((function(rr) {
-       let {
-         round: Lr,
-         markers: tr
-       } = rr;
-       const {
-         t: pr
-       } = (0, Nr.z)(), [sr, Kr] = (0, Cr.useState)(null), br = Dr(sr), kr = "round" === Lr.wire[0] ? Lr.wire[5] : null;
-       if ((0, Cr.useLayoutEffect)((() => {
-           if (!sr) return;
-           const rr = sr.querySelector(".FortsClock"),
-             Lr = () => {
-               tr.setTopBarBottom((null !== rr && void 0 !== rr ? rr : sr).getBoundingClientRect().bottom), tr.refreshRootFont()
-             };
-           Lr();
-           const pr = new ResizeObserver(Lr);
- ... (47 more removed lines; see GitHub link above)
+   },
+   40356: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       e: () => MU,
+       h: () => nU,
+       k: () => ZU,
+       l: () => pU
+     });
+     var qU = yU(40345);
+     const RU = 1 / 16,
+       DU = 1 / 64,
+       VU = 2048;
+     qU.k;
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L982-L1006` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L530-L531) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L982-L1006)

```diff
-     function Qr(rr) {
-       let {
-         round: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Nr.z)(), pr = Math.max(0, Math.ceil((0, Br.e)(Lr.endsAt)));
-       if ("round" !== Lr.wire[0]) return null;
-       const sr = Lr.wire[5],
-         Kr = "starting" === sr ? Math.ceil(Lr.wire[4] / 1e3) : pr;
-       return (0, fr.jsxs)("div", {
-         className: Sr()("FortsClock", {
-           Urgent: "starting" !== sr && pr <= 10
-         }),
-         children: ["blizzard" === sr && (0, fr.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function kU(UU, oU, yU) {
+       return Math.min(Math.abs(UU[0] * oU), Math.abs(UU[5] * yU)) / 2
```

#### 32. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1042-L1069` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L534-L535) · [Before (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1042-L1069)

```diff
-     function zr(rr) {
-       let {
-         self: Lr
-       } = rr;
-       const {
-         frost: tr,
-         frostMax: pr,
-         frozenEndsAt: sr
-       } = Lr;
-       return tr <= 0 || 0 !== sr ? null : (0, fr.jsxs)(fr.Fragment, {
-         children: [(0, fr.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: tr / pr
-           }
-         }), (0, fr.jsx)("div", {
- ... (12 more removed lines; see GitHub link above)
+     function MU(UU, oU) {
+       return RU + DU * UU * UU / oU
```

#### 33. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1072-L1125` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L538-L540) · [Before (L1072-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1072-L1125)

```diff
-     function Ur(rr) {
-       let {
-         self: Lr,
-         frozenByName: tr,
-         markers: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Nr.z)(), Kr = (0, Br.e)(Lr.frozenEndsAt), Cr = 0 !== Lr.frozenEndsAt && Kr > 0, br = (0, Br.e)(Lr.protectedEndsAt) > 0 && 0 !== Lr.protectedEndsAt;
-       return qr("FortsStateFrozen", Cr), Cr ? (0, fr.jsxs)("div", {
-         className: Sr()("FortsFrozen", {
-           Thawing: Lr.thawing
-         }),
-         children: [(0, fr.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, fr.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+     function ZU(UU, oU, yU, RU, DU) {
+       const VU = qU.n;
+       return nU(UU[VU], UU[VU + 1], UU[VU + 2], UU[VU + 3], UU[VU + 4], UU[VU + 5], oU, yU, RU, DU)
```

#### 34. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1227-L1272` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L543-L544) · [Before (L1227-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1227-L1272)

```diff
-     function tL(rr) {
-       let {
-         toast: Lr,
-         className: tr
-       } = rr;
-       const pr = function(rr) {
-         const [, Lr] = (0, Cr.useState)(0);
-         (0, Cr.useEffect)((() => {
-           if (!rr) return;
-           const tr = [rr.until, rr.until + LL].map((rr => window.setTimeout((() => {
-             Lr((rr => rr + 1))
-           }), Math.max(0, rr - performance.now()))));
-           return () => {
-             for (const rr of tr) window.clearTimeout(rr)
-           }
-         }), [rr]);
- ... (30 more removed lines; see GitHub link above)
+     function nU(UU, oU, yU, qU, RU, DU, VU, kU, MU, ZU) {
+       return (VU <= UU - ZU ? 0 : 1) | (VU >= oU + ZU ? 0 : 2) | (kU <= yU - ZU ? 0 : 4) | (kU >= qU + ZU ? 0 : 8) | (MU <= RU - ZU ? 0 : 16) | (MU >= DU + ZU ? 0 : 32)
```

#### 35. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1274-L1456` → after: `L546-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L546-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L546-L557) · [Before (L1274-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1274-L1456)

```diff
-     var pL = tr(40768),
-       sL = tr(40825);
-     const KL = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class CL {
-       constructor(rr, Lr, tr) {
-         this.api = rr, this.localPlayerId = Lr, this.store = tr, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = bL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = rr => {
-           this.bar = rr ? {
-             root: rr,
- ... (167 more removed lines; see GitHub link above)
+     const TU = (() => {
+         const UU = [];
+         for (let oU = 0; oU < qU.q.length; oU++) {
+           let yU = 0;
+           for (let RU = oU + 1; RU <= qU.q.length; RU++) {
+             const DU = 1 << qU.q[RU - 1];
+             if (yU & DU) break;
+             yU |= DU, UU.push({
+               start: oU,
+               end: RU,
+               eD: yU
+             })
```

#### 36. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1459-L1639` → after: `L560-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L560-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L560-L566) · [Before (L1459-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1459-L1639)

```diff
-         if ((null === (br = kr.paths[0]) || void 0 === br ? void 0 : br.getAttribute("d")) !== Rr)
-           for (const pr of kr.paths) pr.setAttribute("d", Rr)
-       }
-       turnArrow(rr) {
-         const [Lr, tr, pr] = this.store.frozenBy;
-         if (!this.arrow || !Lr || !this.api.checkValid(this.localPlayerId)) return;
-         const sr = this.api.ZH(this.localPlayerId),
-           Kr = Math.round(180 * (Math.atan2(tr - sr[0], pr - sr[2]) - rr) / Math.PI);
-         Kr !== this.shownArrowDeg && (this.shownArrowDeg = Kr, this.arrow.style.transform = `rotate(${Kr}deg)`)
-       }
-     }
-     const bL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       kL = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`,
-       SL = "FortsHudActive";
-     class RL {
-       constructor(rr, Lr, tr) {
- ... (165 more removed lines; see GitHub link above)
+         return UU
+       })(),
+       hU = [];
+ 
+     function PU(UU, oU) {
+       const yU = qU.i[oU];
+       return UU[yU + 1] - UU[yU]
```

#### 37. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1641-L1649` → after: `L568-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L568-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L568-L573) · [Before (L1641-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1641-L1649)

```diff
-     const jL = function(rr, Lr, tr, pr) {
-       let {
-         localPlayerId: sr
-       } = pr;
-       const Kr = new lr;
-       let kr = null,
-         Sr = null,
-         Rr = null;
-       const Nr = new wL(Kr);
+ 
+     function pU(UU, oU, yU) {
+       let RU = 0;
+       for (let VU = 0; VU < qU.k; VU++) PU(UU, VU) > 0 && (RU |= 1 << VU);
+       if (0 === (oU &= RU)) return 0;
+       if (oU === RU) return yU[0] = 0, yU[1] = UU[qU.f], 1;
```

#### 38. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1651-L1705` → after: `L575-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L575-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/295.js#L575-L603) · [Before (L1651-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/295.js#L1651-L1705)

```diff
-         qr = null;
-       return {
-         onCreate: rr => {
-           yr = rr, kr = new RL(rr, sr, Kr), Sr = new CL(rr, sr, Kr), Rr = new xL(rr), qr = (0, br.P)((0, Cr.createElement)(mr, {
-             store: Kr,
-             reticle: kr,
-             markers: Sr
-           }))
-         },
-         onClose: () => {
-           var rr, Lr, tr, pr;
-           null === (rr = qr) || void 0 === rr || rr(), null === (Lr = kr) || void 0 === Lr || Lr.dispose(), kr = null, null === (tr = Sr) || void 0 === tr || tr.dispose(), Sr = null, null === (pr = Rr) || void 0 === pr || pr.dispose(), Rr = null, Nr.dispose(), yr = null
-         },
-         onAfterRender: (rr, Lr) => {
-           var tr, pr, Kr;
-           null === (tr = kr) || void 0 === tr || tr.frame(), null === (pr = Sr) || void 0 === pr || pr.frame(Lr), null === (Kr = Rr) || void 0 === Kr || Kr.frame(Lr), yr && Nr.onAfterRender(yr, yr.getPositionView(sr))
- ... (39 more removed lines; see GitHub link above)
+         kU = 1 / 0;
+       for (const ZU of function(UU) {
+           let oU = hU[UU];
+           if (oU) return oU;
+           const yU = new Map,
+             qU = (UU, oU) => {
+               const qU = 4 * UU + oU.length / 2;
+               yU.has(qU) || yU.set(qU, {
+                 eD: UU,
+                 windows: oU
+               })
+             };
+           for (const DU of TU)
+             if ((DU.eD & UU) === UU && qU(DU.eD, [DU.start, DU.end]), 0 !== (DU.eD & UU))
+               for (const oU of TU) oU.start < DU.end || 0 !== (DU.eD & oU.eD) || 0 === (oU.eD & UU) || ((DU.eD | oU.eD) & UU) !== UU || qU(DU.eD | oU.eD, [DU.start, DU.end, oU.start, oU.end]);
+           const RU = [...yU.values()];
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [296, 297];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   42307: (rr, Lr, tr) => {
+   43625: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       b: () => Sr
+       c: () => nU,
+       g: () => hU
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L36` → after: `L9-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L9-L92) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L8-L36)

```diff
-     var pr = tr(5893);
-     const sr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
- 
-     function Kr(rr) {
-       return new Promise(((Lr, tr) => {
-         rr.onsuccess = () => {
-           Lr(rr.result)
-         }, rr.onerror = () => {
-           tr(rr.error)
-         }
-       }))
-     }
- 
-     function Cr(rr) {
-       return new Promise(((Lr, tr) => {
-         rr.oncomplete = () => {
- ... (13 more removed lines; see GitHub link above)
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(40088),
+       kU = yU(43633),
+       MU = yU(43595),
+       ZU = yU(40021);
+     let nU = (() => {
+         var UU;
+         let oU, yU, MU = kU.c,
+           ZU = [],
+           nU = [],
+           TU = [],
+           hU = [];
+         return UU = class extends MU {
+           constructor(UU, oU, yU, RU) {
+ ... (68 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L38-L39` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L94-L95) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L38-L39)

```diff
-     function kr(rr, Lr) {
-       return IDBKeyRange.bound([rr, Lr], [rr, Lr, []])
+     function hU() {
+       TU || (TU = !0, MU.b.AddNodeConstructor("Light_Type_3", ((UU, oU) => () => new nU(UU, DU.q.Zero(), oU))), (0, ZU.e)("BABYLON.HemisphericLight", nU))
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L42-L43` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L104-L107) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L45-L46` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L109-L111) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L48-L53` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L113-L115) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L48-L53)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L55-L58` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L117-L119) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L55-L58)

```diff
-       putRecording(rr) {
-         this.write(["recordings"], (Lr => {
-           Lr.objectStore("recordings").put(rr)
-         }))
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L60-L67` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L121-L123) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L60-L67)

```diff
-       putVideoSequence(rr, Lr, tr) {
-         this.write(["recordings", "videoSequences"], (pr => {
-           pr.objectStore("recordings").put(rr), pr.objectStore("videoSequences").put({
-             recordingId: rr.recordingId,
-             segmentId: Lr,
-             sequence: tr
-           })
-         }))
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L69-L74` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L125-L127) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L69-L74)

```diff
-       appendVideo(rr, Lr) {
-         this.write(["videoHeaders", "videoChunks"], (tr => {
-           tr.objectStore("videoHeaders").put(rr);
-           const pr = tr.objectStore("videoChunks");
-           for (const rr of Lr) pr.put(rr)
-         }))
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L76-L85` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L129-L131) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L76-L85)

```diff
-       putVideoProgress(rr, Lr) {
-         this.write(["videoProgress", "videoChunks"], (tr => {
-           if (tr.objectStore("videoProgress").put(rr), Lr > 0) {
-             const {
-               recordingId: pr,
-               segmentId: sr
-             } = rr;
-             tr.objectStore("videoChunks").delete(IDBKeyRange.bound([pr, sr, 0], [pr, sr, Lr], !1, !0))
-           }
-         }))
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L87-L90` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L133-L134) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L87-L90)

```diff
-       removeVideoChunks(rr, Lr) {
-         this.write(["videoChunks"], (tr => {
-           tr.objectStore("videoChunks").delete(kr(rr, Lr))
-         }))
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L92-L95` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L136-L139) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L92-L95)

```diff
-       removeVideo(rr, Lr) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (tr => {
-           tr.objectStore("videoHeaders").delete([rr, Lr]), tr.objectStore("videoChunks").delete(kr(rr, Lr)), tr.objectStore("videoSequences").delete([rr, Lr]), tr.objectStore("videoProgress").delete([rr, Lr])
-         }))
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L97-L100` → after: `L141-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L141-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L141-L199) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L97-L100)

```diff
-       putTelemetry(rr) {
-         this.write(["telemetry"], (Lr => {
-           Lr.objectStore("telemetry").put(rr)
-         }))
+     }
+   },
+   40662: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU
+     });
+     var qU = yU(39975);
+     class RU {
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
+       }
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L102-L105` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L201-L202) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L102-L105)

```diff
-       removeTelemetry(rr, Lr) {
-         this.write(["telemetry"], (tr => {
-           tr.objectStore("telemetry").delete([rr, Lr])
-         }))
+       isFrontFacingTo(UU, oU) {
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L107-L110` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L204-L205) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L107-L110)

```diff
-       putDom(rr) {
-         this.write(["dom"], (Lr => {
-           Lr.objectStore("dom").put(rr)
-         }))
+       signedDistanceTo(UU) {
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L112-L119` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L207-L208) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L112-L119)

```diff
-       queueDom(rr, Lr, tr) {
-         this.write(["recordings", "dom", "domTail"], (pr => {
-           pr.objectStore("recordings").put(rr), pr.objectStore("dom").put(Lr), pr.objectStore("domTail").delete(kr(Lr.recordingId, tr))
-         }), (pr => {
-           console.warn(`Session replay couldn't journal page recording chunk ${Lr.sequence}; a closing tab may lose it.`, pr), this.write(["recordings", "domTail"], (pr => {
-             pr.objectStore("recordings").put(rr), pr.objectStore("domTail").delete(kr(Lr.recordingId, tr))
-           }))
-         }))
+       static FromArray(UU) {
+         return new RU(UU[0], UU[1], UU[2], UU[3])
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L121-L124` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L210-L212) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L121-L124)

```diff
-       putDomTail(rr) {
-         this.tailRecordings.add(rr.recordingId), this.write(["domTail"], (Lr => {
-           Lr.objectStore("domTail").put(rr)
-         }))
+       static FromPoints(UU, oU, yU) {
+         const qU = new RU(0, 0, 0, 0);
+         return qU.copyFromPoints(UU, oU, yU), qU
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L126-L129` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L214-L216) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L126-L129)

```diff
-       removeDomTail(rr, Lr) {
-         this.write(["domTail"], (tr => {
-           tr.objectStore("domTail").delete(kr(rr, Lr))
-         }))
+       static FromPositionAndNormal(UU, oU) {
+         const yU = new RU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, oU, yU)
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L131-L134` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L218-L219) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L131-L134)

```diff
-       removeDom(rr, Lr) {
-         this.write(["dom"], (tr => {
-           tr.objectStore("dom").delete([rr, Lr])
-         }))
+       static FromPositionAndNormalToRef(UU, oU, yU) {
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L136-L159` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L221-L223) · [Before (L136-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L136-L159)

```diff
-       async listRecordings() {
-         const rr = await this.open();
-         return await Kr(rr.transaction("recordings", "readonly").objectStore("recordings").getAll())
-       }
-       async read(rr) {
-         const Lr = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
-           tr = br(rr.recordingId),
-           pr = rr => Kr(Lr.objectStore(rr).getAll(tr)),
-           [sr, Cr, kr, Sr, Rr, Nr, yr] = await Promise.all([pr("videoHeaders"), pr("videoChunks"), pr("videoSequences"), pr("videoProgress"), pr("telemetry"), pr("dom"), pr("domTail")]);
-         return {
-           recording: rr,
-           telemetry: Rr,
-           dom: Nr,
-           domTails: yr,
-           video: sr.map((rr => {
-             var Lr, tr, pr;
- ... (8 more removed lines; see GitHub link above)
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, oU, yU) {
+         const RU = -(oU.x * UU.x + oU.y * UU.y + oU.z * UU.z);
+         return qU.q.Dot(yU, oU) + RU
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L161-L195` → after: `L225-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L225-L234) · [Before (L161-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L161-L195)

```diff
-       async deleteRecording(rr) {
-         const Lr = (await this.open()).transaction([...sr], "readwrite");
-         Lr.objectStore("recordings").delete(rr);
-         for (const tr of sr.slice(1)) Lr.objectStore(tr).delete(br(rr));
-         await Cr(Lr)
-       }
-       async forgetSent(rr, Lr) {
-         const tr = (await this.open()).transaction([...sr], "readwrite"),
-           {
-             recordingId: pr
-           } = rr;
-         tr.objectStore("recordings").put(rr);
-         for (const sr of Lr.videoSegmentIds) tr.objectStore("videoHeaders").delete([pr, sr]), tr.objectStore("videoChunks").delete(kr(pr, sr)), tr.objectStore("videoSequences").delete([pr, sr]), tr.objectStore("videoProgress").delete([pr, sr]);
-         for (const sr of Lr.telemetrySequences) tr.objectStore("telemetry").delete([pr, sr]);
-         for (const sr of Lr.domSequences) tr.objectStore("dom").delete([pr, sr]);
-         for (const sr of Lr.domTailChunks) tr.objectStore("domTail").delete(kr(pr, sr));
- ... (19 more removed lines; see GitHub link above)
+     }
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   41034: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     class qU {
+       constructor(UU, oU, yU, qU) {
+         this.x = UU, this.y = oU, this.width = yU, this.height = qU
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L197-L198` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L236-L237) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L197-L198)

```diff
-       fail(rr) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", rr), this.dropTails())
+       toGlobal(UU, oU) {
+         return new qU(this.x * UU, this.y * oU, this.width * UU, this.height * oU)
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L200-L211` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L239-L240) · [Before (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L200-L211)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const rr = rr => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", rr)
-         };
-         try {
-           const Lr = this.db.transaction(["domTail"], "readwrite");
-           for (const rr of this.tailRecordings) Lr.objectStore("domTail").delete(br(rr));
-           Cr(Lr).catch(rr)
-         } catch (Lr) {
-           rr(Lr)
-         }
+       toGlobalToRef(UU, oU, yU) {
+         return yU.x = this.x * UU, yU.y = this.y * oU, yU.width = this.width * UU, yU.height = this.height * oU, this
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L213-L247` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L242-L243) · [Before (L213-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L213-L247)

```diff
-       open() {
-         return this.opening ??= new Promise(((rr, Lr) => {
-           const tr = indexedDB.open(pr.l, 4);
-           tr.onupgradeneeded = rr => {
-             const Lr = tr.result;
-             rr.oldVersion < 1 && (Lr.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), Lr.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Lr.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), Lr.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), Lr.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), rr.oldVersion < 2 && Lr.createObjectStore("videoProgress", {
- ... (19 more removed lines; see GitHub link above)
+       clone() {
+         return new qU(this.x, this.y, this.width, this.height)
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L251` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L247) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L251)

```diff
-   42285: (rr, Lr, tr) => {
+   41678: (UU, oU, yU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L253-L255` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L249) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L253-L255)

```diff
-       e: () => kr,
-       h: () => Kr,
-       l: () => br
+       e: () => DU
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L257-L264` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L251-L254) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L257-L264)

```diff
-     var pr = tr(42271);
-     const sr = new TextEncoder;
- 
-     function Kr(rr, Lr) {
-       return new Blob([sr.encode(`${JSON.stringify(rr)}\n`), Lr], {
-         type: "text/plain"
-       })
-     }
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L266-L292` → after: `L256-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L256-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L256-L285) · [Before (L266-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L266-L292)

```diff
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = rr, this.relay = Lr, this.nowMs = tr, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(rr, Lr, tr, sr, Cr) {
-         if (this.goesDirect(Lr, tr)) return null;
-         const br = Kr({
-             token: this.token,
-             contentType: tr,
-             target: rr
-           }, Lr),
-           kr = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
- ... (11 more removed lines; see GitHub link above)
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const kU = function(UU) {
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
+           return oU
+         }(UU);
+         for (const ZU of kU) {
+           if ("_" === ZU[0] && (!DU || -1 === DU.indexOf(ZU))) continue;
+           if (ZU.endsWith("Observable")) continue;
+           if (yU && -1 !== yU.indexOf(ZU)) continue;
+           const kU = UU[ZU],
+             nU = typeof kU;
+ ... (14 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L309-L311` → after: `L289-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L289-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L289-L295) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L309-L311)

```diff
- 
-     function br(rr) {
-       return void 0 === (null === rr || void 0 === rr ? void 0 : rr.relay) ? null : new Cr(rr.token, rr.relay)
+   },
+   40832: (UU, oU, yU) => {
+     function qU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L314-L319` → after: `L306-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L306-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L306-L355) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L314-L319)

```diff
-       constructor() {
-         this.relays = new Map
-       }
-       for (rr) {
-         let Lr = this.relays.get(rr.recordingId);
-         return void 0 === Lr && (Lr = br(rr.partJoiner), this.relays.set(rr.recordingId, Lr)), Lr
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+       static _GenerateLimitMessage(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const yU = qU._LogLimitOutputs[UU];
+         if (!yU || !qU.MessageLimitReached) return;
+         const RU = this._Levels[oU];
+         yU.current === yU.limit && qU[RU.name](qU.MessageLimitReached.replace(/%LIMIT%/g, "" + yU.limit).replace(/%TYPE%/g, RU.name ?? ""))
+       }
+       static _AddLogEntry(UU) {
+         qU._LogCache = UU + qU._LogCache, qU.OnNewCacheEntry && qU.OnNewCacheEntry(UU)
+ ... (34 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L323-L327` → after: `L372-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L372-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L372-L381) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L323-L327)

```diff
-   42297: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Br,
-       d: () => qr,
-       f: () => kr
+   66763: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       CreateScreenshot: () => zU,
+       CreateScreenshotAsync: () => vU,
+       CreateScreenshotForFrameGraphAsync: () => IU,
+       CreateScreenshotUsingRenderTarget: () => gU,
+       CreateScreenshotUsingRenderTargetAsync: () => LU,
+       CreateScreenshotWithResizeAsync: () => tU,
+       RegisterScreenshotTools: () => dU,
+       ScreenshotTools: () => jU
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L329-L346` → after: `L383-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L383-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L383-L396) · [Before (L329-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L329-L346)

```diff
-     var pr = tr(42271),
-       sr = tr(1344),
-       Kr = tr(42290);
-     const Cr = 1024;
- 
-     function br(rr) {
-       return 6e4 + Math.ceil(rr / 16384 * 1e3)
-     }
- 
-     function kr(rr, Lr, tr) {
-       const sr = new FormData;
-       let Kr = Lr.byteLength + Cr;
-       for (const [Cr, br] of Object.entries(rr.fields)) sr.append(Cr, br), Kr += (0, pr.k)(Cr) + (0, pr.k)(br);
-       return sr.append("file", new Blob([Lr], {
-         type: tr
-       })), {
- ... (2 more removed lines; see GitHub link above)
+     var qU = yU(43857),
+       RU = yU(56255),
+       DU = yU(56240),
+       VU = yU(43411),
+       kU = yU(56242),
+       MU = yU(39996),
+       ZU = yU(39975);
+     class nU extends kU.d {
+       static _GetDefines(UU) {
+         if (!UU) return null;
+         return UU.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(UU, oU) {
+         UU ? (this._webGPUReady = !0, oU.push(Promise.all([yU.e(724).then((() => yU(66991))), yU.e(725).then((() => yU(66999)))]))) : oU.push(Promise.all([yU.e(726).then((() => yU(67002))), yU.e(727).then((() => yU(67007)))]))
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L374-L376` → after: `L399-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L399-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L399-L412) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L374-L376)

```diff
-         var Lr;
-         let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = rr, this.deadline = void 0, this.relay = void 0, this.deadline = tr.deadline, this.relay = null !== (Lr = tr.relay) && void 0 !== Lr ? Lr : null
+         const oU = {
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: UU,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || MU.c.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           vertexShader: nU.VertexUrl,
+           fragmentShader: nU.FragmentUrl,
+           uniforms: nU.Uniforms
+         };
+         super({
+           ...oU,
+           defines: nU._GetDefines(oU.engine)
+         }), this.texelSize = new ZU.p(0, 0)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L378-L379` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L414-L416) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L378-L379)

```diff
-       requestPutUrl(rr) {
-         return this.presign(rr)
+       bind() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         super.bind(UU), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L381-L382` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L418-L422) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L381-L382)

```diff
-       requestPostTargets(rr) {
-         return this.presign(rr)
+     }
+     nU.VertexUrl = "fxaa", nU.FragmentUrl = "fxaa", nU.Uniforms = ["texelSize"];
+     class TU extends DU.b {
+       getClassName() {
+         return "FxaaPostProcess"
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L384-L402` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L424-L429) · [Before (L384-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L384-L402)

```diff
-       async presign(rr) {
-         const Lr = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(rr),
-           signal: this.signal(6e4)
-         });
-         if (!Lr.ok) throw new Kr.b(`Segment presign failed with ${Lr.status}`, Lr.status);
-         return await Lr.json()
-       }
-       async put(rr, Lr, tr, sr) {
-         const Kr = await this.sendThroughRelay({
-           method: "PUT",
-           url: rr,
- ... (3 more removed lines; see GitHub link above)
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           RU = arguments.length > 3 ? arguments[3] : void 0,
+           DU = arguments.length > 4 ? arguments[4] : void 0,
+           VU = arguments.length > 5 ? arguments[5] : void 0,
+           kU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
```

#### 39. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L404-L439` → after: `L431-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L431-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L431-L448) · [Before (L404-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L404-L439)

```diff
-             method: "PUT",
-             headers: {
-               "Content-Type": tr,
-               ...sr ? {
-                 "If-None-Match": "*"
-               } : {}
-             },
-             body: Lr,
-             signal: this.signal(br(Lr.byteLength))
-           },
-           kr = Lr.byteLength <= pr.e ? await pr.h.fetch(rr, Cr, Lr.byteLength, tr) : await fetch(rr, Cr);
-         Nr(kr.status, sr, await yr(kr))
-       }
-       async post(rr, Lr, tr) {
-         const sr = await this.sendThroughRelay({
-           method: "POST",
- ... (20 more removed lines; see GitHub link above)
+           uniforms: nU.Uniforms,
+           size: "number" === typeof oU ? oU : void 0,
+           camera: yU,
+           samplingMode: RU || qU.f.BILINEAR_SAMPLINGMODE,
+           engine: DU,
+           reusable: VU,
+           textureType: kU,
+           ...oU
+         };
+         super(UU, nU.FragmentUrl, {
+           effectWrapper: "number" !== typeof oU && oU.effectWrapper ? void 0 : new nU(UU, DU, MU),
+           ...MU
+         }), this.onApplyObservable.add((UU => {
+           this._effectWrapper.texelSize = this.texelSize
+         }))
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L443-L447` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L458-L459) · [Before (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L443-L447)

```diff
-       async requestPutUrl(rr) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
+       constructor(UU, oU, yU) {
+         this.name = UU, this._parentTask = oU, this._context = yU, this.disabled = !1
```

#### 41. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L449-L458` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L461-L462) · [Before (L449-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L449-L458)

```diff
-       async requestPostTargets(rr) {
-         return {
-           targets: Array.from({
-             length: rr.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
-         }
+       setInitializeFunc(UU) {
+         this._initFunc = UU
```

#### 42. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L460-L461` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L464-L465) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L460-L461)

```diff
-       put() {
-         return Promise.resolve()
+       setExecuteFunc(UU) {
+         this._executeFunc = UU
```

#### 43. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L463-L464` → after: `L467-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L467-L471) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L463-L464)

```diff
-       post() {
-         return Promise.resolve()
+       _execute() {
+         this.disabled || this._executeFunc(this._context)
+       }
+       _initialize() {
+         this._initFunc?.(this._context)
```

#### 44. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L467-L476` → after: `L478-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L478-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L478-L550) · [Before (L467-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L467-L476)

```diff
-   },
-   42246: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(38044),
-       sr = tr.n(pr);
- 
-     function Kr() {
-       return sr()('(()=>{var rr={7:(rr,Lr,tr)=>{function pr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sr(rr){return rr instanceof Uint8Array&&(!pr()||!Buffer.isBuffer(rr))}function Kr(rr){return rr i … [truncated]
+     class FU extends KU {
+       static IsObjectListPass(UU) {
+         return void 0 !== UU.setObjectList
+       }
+       get objectList() {
+         return this._objectList
+       }
+       setObjectList(UU) {
+         this._objectList = UU
+       }
+       constructor(UU, oU, yU, qU) {
+         super(UU, oU, yU), this._engine = qU
+       }
+       _isValid() {
+         const UU = super._isValid();
+         return UU || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+ ... (57 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L479-L498` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L554-L555) · [Before (L479-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L479-L498)

```diff
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(rr) {
-         return new Promise(((Lr, tr) => {
-           var pr;
-           const sr = null !== (pr = this.worker) && void 0 !== pr ? pr : this.start();
-           if (null === sr) return void tr(this.failure);
-           const Kr = this.nextId++;
-           this.waiting.set(Kr, {
-             resolve: Lr,
-             reject: tr
-           });
-           const Cr = {
-             id: Kr,
- ... (4 more removed lines; see GitHub link above)
+       get name() {
+         return this._name
```

#### 46. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L500-L501` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L557-L558) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L500-L501)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       set name(UU) {
+         this._name = UU
```

#### 47. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L503-L504` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L560-L561) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       get disabled() {
+         return this._disabled
```

#### 48. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L506-L511` → after: `L563-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L563-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L563-L606) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new Kr
-         } catch (rr) {
-           return this.broke(`didn't start: ${String(rr)}`), null
+       set disabled(UU) {
+         this._disabled = UU
+       }
+       get passes() {
+         return this._passes
+       }
+       get passesDisabled() {
+         return this._passesDisabled
+       }
+       getClassName() {
+         return "FrameGraphTask"
+       }
+       initAsync() {
+         return Promise.resolve()
+       }
+       isReady() {
+ ... (28 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L513-L546` → after: `L608-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L608-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L608-L628) · [Before (L513-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L513-L546)

```diff
-         return this.worker.onmessage = rr => {
-           const {
-             id: Lr,
-             bytes: tr,
-             inflatedBytes: pr
-           } = rr.data, sr = this.waiting.get(Lr);
-           this.waiting.delete(Lr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sr || void 0 === sr || sr.resolve({
-             bytes: tr,
-             inflatedBytes: pr
-           })
-         }, this.worker.onerror = rr => {
-           this.broke(rr.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         let qU, RU = null,
+           DU = [],
+           VU = null;
+         for (const kU of this._passesDisabled) {
+           const UU = kU._isValid();
+           if (UU) throw new Error(`Pass "${kU.name}" is not valid. ${UU}`);
+           if (eU.IsRenderPass(kU)) {
+             const UU = Array.isArray(kU.renderTarget) ? kU.renderTarget : [kU.renderTarget];
+             RU = [];
+             for (const oU of UU) void 0 !== oU && RU.push(this._frameGraph.textureManager.getTextureFromHandle(oU));
+             DU = UU, VU = void 0 !== kU.renderTargetDepth ? this._frameGraph.textureManager.getTextureFromHandle(kU.renderTargetDepth) : null
+           } else FU.IsObjectListPass(kU) && (qU = kU.objectList)
+         }
+         if (this._passesDisabled.length > 0) {
+           if (!this._checkSameRenderTarget(oU, RU)) {
+             let UU = !0;
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L548-L549` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L630-L632) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L548-L549)

```diff
-           of this.waiting.values()) tr(rr);
-         this.waiting.clear()
+           if (yU !== VU && null !== VU) throw new Error(`The output depth texture of the task "${this.name}" is different when it is enabled or disabled.`);
+           if (UU !== qU && null !== qU) throw new Error(`The output object list of the task "${this.name}" is different when it is enabled or disabled.`)
+         }
```

#### 51. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L551-L563` → after: `L634-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L634-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L634-L658) · [Before (L551-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L551-L563)

```diff
-     }
-   },
-   42229: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr
-     });
-     var pr = tr(42233);
- 
-     function sr(rr) {
-       const Lr = (new TextEncoder).encode(rr);
-       return {
-         bytes: (0, pr.d)(Lr),
-         inflatedBytes: Lr.byteLength
+       _execute() {
+         const UU = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
+         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const oU of UU) oU._execute()
+         } finally {
+           this._frameGraph.engine._debugPopGroup?.()
+         }
+         this.onAfterTaskExecute.notifyObservers(this)
+       }
+       _initializePasses() {
+         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
+         try {
+           for (const UU of this._passes) UU._initialize();
+           for (const UU of this._passesDisabled) UU._initialize()
+         } finally {
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L566-L577` → after: `L661-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L661-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L661-L707) · [Before (L566-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L566-L577)

```diff
-   },
-   42252: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr
-     });
-     const pr = 20;
-     let sr = Date.now() - performance.now();
- 
-     function Kr() {
-       const rr = performance.now(),
-         Lr = Date.now();
-       return Math.abs(Lr - (rr + sr)) > pr && (sr = Lr - rr), rr + sr
+     class rU extends sU {
+       get alphaMode() {
+         return this.postProcess.alphaMode
+       }
+       set alphaMode(UU) {
+         this.postProcess.alphaMode = UU
+       }
+       get drawWrapper() {
+         return this._postProcessDrawWrapper
+       }
+       constructor(UU, oU, yU) {
+         super(UU, oU), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = yU, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       }
+       isReady() {
+         return this.postProcess.isReady()
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L579-L590` → after: `L709-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L709-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L709-L721) · [Before (L579-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L579-L590)

```diff
-   },
-   42261: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr
-     });
-     var pr = tr(42268),
-       sr = tr(1330);
- 
-     function Kr() {
-       return {
-         segmentUploadUrl: `${sr.clientSideServerUrls.indexUrl}${pr.l}`,
-         manifestUrl: `${sr.clientSideServerUrls.indexUrl}${pr.j}`
+     class aU extends rU {
+       constructor(UU, oU, yU) {
+         super(UU, oU, yU || new nU(UU, oU.engine))
+       }
+       getClassName() {
+         return "FrameGraphFXAATask"
+       }
+       record() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           oU = arguments.length > 1 ? arguments[1] : void 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         const qU = super.record(UU, oU, yU);
+         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, qU
```

#### 54. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L593-L603` → after: `L724-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L724-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L724-L731) · [Before (L593-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L593-L603)

```diff
-   },
-   42271: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr,
-       h: () => Kr,
-       k: () => sr
-     });
-     const pr = 32768;
- 
-     function sr(rr) {
-       return (new TextEncoder).encode(rr).byteLength
+     var OU = yU(56260);
+     class JU extends rU {
+       constructor(UU, oU, yU) {
+         super(UU, oU, yU || new OU.d(UU, oU.engine))
+       }
+       getClassName() {
+         return "FrameGraphPassTask"
+       }
```

#### 55. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L605-L624` → after: `L733-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L733-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L733-L743) · [Before (L605-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L605-L624)

```diff
-     const Kr = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(rr, Lr, tr, pr) {
-         if (this.inFlightBytes + tr > 49152) return await fetch(rr, Lr);
-         this.inFlightBytes += tr, this.countLabel(pr, 1);
-         const sr = () => {
-           this.inFlightBytes -= tr, this.countLabel(pr, -1)
-         };
-         let Kr;
-         try {
-           Kr = await fetch(rr, {
-             ...Lr,
-             keepalive: !0
-           })
- ... (4 more removed lines; see GitHub link above)
+     var GU = yU(43476),
+       YU = yU(43555),
+       QU = yU(43518),
+       AU = yU(43625),
+       HU = yU(40088);
+     class bU {
+       getRenderCamera(UU) {
+         if (this._renderCamera) return this._renderCamera;
+         {
+           let oU;
+           return oU = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, UU && oU && oU.isRigCamera ? oU.rigParent : oU
```

#### 56. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L628-L630` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L746-L747) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L628-L630)

```diff
-       isInFlight(rr) {
-         var Lr;
-         return (null !== (Lr = this.inFlightLabels.get(rr)) && void 0 !== Lr ? Lr : 0) > 0
+       setRenderCamera(UU) {
+         this._renderCamera = UU
```

#### 57. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L632-L636` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L749-L750) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L632-L636)

```diff
-       sendBeacon(rr, Lr) {
-         const tr = sr(Lr);
-         return !(this.inFlightBytes + tr > 57344) && this.beaconSent(navigator.sendBeacon(rr, new Blob([Lr], {
-           type: "text/plain"
-         })), tr)
+       _getSharedGizmoLight() {
+         return this._sharedGizmoLight || (this._sharedGizmoLight = new AU.c("shared gizmo light", new ZU.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = HU.d.Gray()), this._sharedGizmoLight
```

#### 58. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L638-L639` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L752-L753) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L638-L639)

```diff
-       sendUploadBeacon(rr, Lr, tr) {
-         return !(this.inFlightBytes + tr > 40960) && this.beaconSent(navigator.sendBeacon(rr, Lr), tr)
+       static get DefaultUtilityLayer() {
+         return null == bU._DefaultUtilityLayer ? bU._CreateDefaultUtilityLayerFromScene(MU.c.LastCreatedScene) : bU._DefaultUtilityLayer
```

#### 59. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L641-L643` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L755-L758) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L641-L643)

```diff
-       countLabel(rr, Lr) {
-         var tr;
-         void 0 !== rr && this.inFlightLabels.set(rr, (null !== (tr = this.inFlightLabels.get(rr)) && void 0 !== tr ? tr : 0) + Lr)
+       static _CreateDefaultUtilityLayerFromScene(UU) {
+         return bU._DefaultUtilityLayer = new bU(UU), bU._DefaultUtilityLayer.originalScene.fW.addOnce((() => {
+           bU._DefaultUtilityLayer = null
+         })), bU._DefaultUtilityLayer
```

#### 60. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L645-L648` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L760-L761) · [Before (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L645-L648)

```diff
-       beaconSent(rr, Lr) {
-         return rr && (this.inFlightBytes += Lr, setTimeout((() => {
-           this.inFlightBytes -= Lr
-         }), 1e4)), rr
+       static get DefaultKeepDepthUtilityLayer() {
+         return null == bU._DefaultKeepDepthUtilityLayer ? bU._CreateDefaultKeepUtilityLayerFromScene(MU.c.LastCreatedScene) : bU._DefaultKeepDepthUtilityLayer
```

#### 61. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L650-L676` → after: `L763-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L763-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L763-L819) · [Before (L650-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L650-L676)

```diff
-     }
-   },
-   42275: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Cr
-     });
-     var pr = tr(42271),
-       sr = tr(1344);
-     const Kr = 6e4;
-     async function Cr(rr, Lr) {
-       const tr = JSON.stringify(Lr);
-       try {
-         const Lr = await pr.h.fetch(rr, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
- ... (11 more removed lines; see GitHub link above)
+       static _CreateDefaultKeepUtilityLayerFromScene(UU) {
+         return bU._DefaultKeepDepthUtilityLayer = new bU(UU), bU._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, bU._DefaultKeepDepthUtilityLayer.originalScene.fW.addOnce((() => {
+           bU._DefaultKeepDepthUtilityLayer = null
+         })), bU._DefaultKeepDepthUtilityLayer
+       }
+       constructor(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.originalScene = UU, this.handleEvents = oU, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
+           virtual: !0,
+           useFloatingOrigin: UU.floatingOriginMode
+         }), this.utilityLayerScene.useRightHandedSystem = UU.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), oU && (this._originalPointerObserver = UU.onPrePoi … [truncated]
+           if (!this.utilityLayerScene.activeCamera) return;
+           if (!this.pickingEnabled) return;
+           if (!this.processAllEvents && oU.type !== YU.b.POINTERMOVE && oU.type !== YU.b.POINTERUP && oU.type !== YU.b.POINTERDOWN && oU.type !== YU.b.POINTERDOUBLETAP) return;
+           this.utilityLayerScene.pointerX = UU.pointerX, this.utilityLayerScene.pointerY = UU.pointerY;
+ ... (41 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L679-L688` → after: `L822-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L822-L845) · [Before (L679-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L679-L688)

```diff
-   },
-   42277: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => br,
-       d: () => kr
-     });
-     var pr = tr(42271);
-     const sr = 16384,
-       Kr = 100,
-       Cr = (0, pr.k)(',"domSegments":[]');
+     bU._DefaultUtilityLayer = null, bU._DefaultKeepDepthUtilityLayer = null;
+     const xU = {
+       FindMainCamera: function(UU) {
+         return UU.findMainCamera()
+       },
+       FindMainObjectRenderer: function(UU) {
+         return UU.findMainObjectRenderer()
+       },
+       CreateUtilityLayerRenderer: function(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         const yU = UU.kC,
+           qU = new bU(yU, oU, !0);
+         qU.utilityLayerScene.activeCamera = yU.activeCamera;
+         let RU = xU.FindMainCamera(yU.frameGraph);
+         !RU && yU.cameras.length > 0 && (RU = yU.cameras[0]), RU && (qU.setRenderCamera(RU), qU.utilityLayerScene.activeCamera = RU);
+         const DU = yU.onAfterRenderObservable.add((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L690-L691` → after: `L847-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L847-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L847-L852) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L690-L691)

```diff
-     function br(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr;
+     function zU(UU, oU, yU, qU) {
+       let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
+         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         VU = arguments.length > 6 ? arguments[6] : void 0,
+         kU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         MU = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
```

#### 64. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L693-L701` → after: `L854-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L854-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L854-L1024) · [Before (L693-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L693-L701)

```diff
-         domSegments: br,
-         ...kr
-       } = rr.manifest, Sr = () => ({
-         ...rr,
-         manifest: {
-           ...kr,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
+         height: ZU,
+         width: nU
+       } = BU(UU, oU, yU);
+       if (!ZU || !nU) return void hU.d.Error("Invalid 'size' parameter !");
+       const TU = oU.iW();
+       let pU = TU.activeCamera !== oU;
+       if (TU.frameGraph) {
+         const UU = xU.FindMainObjectRenderer(TU.frameGraph);
+         UU && (pU = UU.camera !== oU)
+       }
+       pU ? gU(UU, oU, yU, (UU => {
+         if (DU) {
+           const oU = new Blob([UU]);
+           PU.m.DownloadBlob(oU), qU && qU("")
+         } else qU && qU(UU)
+       }), RU, 1, UU.getCreationOptions().antialias, void 0, void 0, void 0, void 0, VU) : UU.onEndFrameObservable.addOnce((() => {
+ ... (155 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L703-L707` → after: `L1026-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1026-L1040) · [Before (L703-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L703-L707)

```diff
-         creatorGrants: []
-       }), Rr = (0, pr.k)(JSON.stringify(Sr())), Nr = [];
-       let yr = {
-           request: Sr(),
-           items: []
+         eU = MU || pU.DumpData,
+         lU = UU.tasks,
+         sU = lU.length,
+         rU = UU.pausedExecution,
+         OU = TU.getCaps().parallelShaderCompile;
+       hU.setBackBufferTextures(0, 0, {
+         size: FU,
+         options: {
+           createMipMaps: !1,
+           samples: RU,
+           types: [0],
+           formats: [5],
+           useSRGBBuffers: [!1],
+           creationFlags: [0],
+           labels: ["screenshot color"]
```

#### 66. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L709-L712` → after: `L1042-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1042-L1052) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L709-L712)

```diff
-         qr = Rr;
-       const Br = (rr, Lr) => {
-           var tr;
-           return "domSegments" === Lr ? null !== (tr = rr.manifest.domSegments) && void 0 !== tr ? tr : [] : "creatorGrants" === Lr ? rr.creatorGrants : rr.manifest[Lr]
+         sizeIsPercentage: !1
+       }, {
+         size: FU,
+         options: {
+           createMipMaps: !1,
+           samples: RU,
+           types: [0],
+           formats: [TU.isStencilEnable ? 13 : 14],
+           useSRGBBuffers: [!1],
+           creationFlags: [0],
+           labels: ["screenshot depth"]
```

#### 67. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L714-L750` → after: `L1054-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1054-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1054-L1091) · [Before (L714-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L714-L750)

```diff
-         ar = (rr, Lr, tr) => tr + (rr.length > 0 ? 1 : "domSegments" === Lr.list ? Cr : 0);
-       for (const sr of Lr) {
-         const rr = (0, pr.k)(JSON.stringify(sr.value));
-         let Lr = Br(yr.request, sr.list);
-         yr.items.length > 0 && (qr + ar(Lr, sr, rr) > tr || Lr.length >= Kr) && (Nr.push(yr), yr = {
-           request: Sr(),
-           items: []
-         }, qr = Rr, Lr = Br(yr.request, sr.list)), qr += ar(Lr, sr, rr), "domSegments" === sr.list && (yr.request.manifest.domSegments = Lr), Lr.push(sr.value), yr.items.push(sr)
-       }
-       return Nr.push(yr), Nr
-     }
- 
-     function kr(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
-       return br(rr, function(rr) {
-         var Lr;
- ... (21 more removed lines; see GitHub link above)
+         sizeIsPercentage: !1
+       });
+       let GU = wU;
+       if (DU) {
+         const oU = new aU("fxaa", UU);
+         oU.sourceTexture = GU, GU = oU.outputTexture, UU.addTask(oU)
+       }
+       if (CU !== mU || KU !== PU) {
+         const oU = new JU("pass", UU);
+         oU.sourceTexture = GU, oU.targetTexture = UU.textureManager.createRenderTargetTexture("pass_output", {
+           size: {
+             width: CU,
+             height: KU
+           },
+           options: {
+             createMipMaps: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L753-L761` → after: `L1094-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1094-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1094-L1108) · [Before (L753-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L753-L761)

```diff
-   },
-   42290: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr extends Error {
-       constructor(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(rr), this.status = Lr, this.storageCode = tr
+ 
+     function BU(UU, oU, yU) {
+       let qU = 0,
+         RU = 0,
+         DU = 0,
+         VU = 0;
+       if ("object" === typeof yU) {
+         const kU = yU.precision ? Math.abs(yU.precision) : 1;
+         yU.width && yU.height ? (qU = yU.height * kU, RU = yU.width * kU) : yU.width && !yU.height ? (RU = yU.width * kU, qU = Math.round(RU / UU.getAspectRatio(oU))) : yU.height && !yU.width ? (qU = yU.height * kU, RU = Math.round(qU * UU.getAspectRatio(oU))) : (RU = Math.round( … [truncated]
+       } else isNaN(yU) || (qU = yU, RU = yU, DU = yU, VU = yU);
+       return RU && (RU = Math.floor(RU)), qU && (qU = Math.floor(qU)), DU && (DU = Math.floor(DU)), VU && (VU = Math.floor(VU)), {
+         height: 0 | qU,
+         width: 0 | RU,
+         finalWidth: 0 | DU,
+         finalHeight: 0 | VU
```

#### 69. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L764-L776` → after: `L1111-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1111-L1119) · [Before (L764-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L764-L776)

```diff
-   },
-   42268: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br,
-       f: () => kr,
-       j: () => sr,
-       k: () => Kr,
-       l: () => pr,
-       p: () => Cr
-     });
-     const pr = "/index/replay/segment-upload-url",
-       sr = "/index/replay/manifest";
-     const Kr = 65536;
+     const jU = {
+       CreateScreenshot: zU,
+       CreateScreenshotAsync: vU,
+       CreateScreenshotWithResizeAsync: tU,
+       CreateScreenshotUsingRenderTarget: gU,
+       CreateScreenshotUsingRenderTargetAsync: LU,
+       CreateScreenshotForFrameGraphAsync: IU
+     };
+     let SU = !1;
```

#### 70. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L778-L782` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1121-L1124) · [Before (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L778-L782)

```diff
-     function Cr(rr) {
-       return {
-         count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
-       }
+     function dU() {
+       if (SU) return;
+       SU = !0;
+       PU.m.CreateScreenshot = zU, PU.m.CreateScreenshotAsync = vU, PU.m.CreateScreenshotUsingRenderTarget = gU, PU.m.CreateScreenshotUsingRenderTargetAsync = LU
```

#### 71. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L784-L785` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/296.js#L1126) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/296.js#L784-L785)

```diff
-     const br = 24576,
-       kr = (Math.ceil(br / 3), 432e5)
+     dU()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   42332: (rr, Lr, tr) => {
+   40653: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L6-L7)

```diff
-       d: () => xS,
-       e: () => hq
+       d: () => RU
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L231` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L8-L13) · [Before (L9-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L9-L231)

```diff
-     const pr = "0.9.4",
-       sr = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: pr
-       };
-     var Kr = sr;
-     const Cr = "$early_access_features",
-       br = "$active_feature_flags",
-       kr = "$feature_flag_details",
-       Sr = "$feature_flag_errors",
-       Rr = "$feature_flag_evaluated_at",
-       Nr = "$feature_flag_request_id",
-       yr = "$minimal_flag_called_events",
-       qr = "$enabled_feature_flags",
- ... (207 more removed lines; see GitHub link above)
+     var qU = yU(40662);
+     class RU {
+       static GetPlanes(UU) {
+         const oU = [];
+         for (let yU = 0; yU < 6; yU++) oU.push(new qU.b(0, 0, 0, 0));
+         return RU.GetPlanesToRef(UU, oU), oU
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L233-L251` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L15-L17) · [Before (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L233-L251)

```diff
-       br.done ? Lr(kr) : Promise.resolve(kr).then(pr, sr)
-     }
- 
-     function Xt(rr) {
-       return function() {
-         var Lr = this,
-           tr = arguments;
-         return new Promise((function(pr, sr) {
-           var Kr = rr.apply(Lr, tr);
- 
-           function Cr(rr) {
-             It(Kr, pr, sr, Cr, br, "next", rr)
-           }
- 
-           function br(rr) {
-             It(Kr, pr, sr, Cr, br, "throw", rr)
- ... (3 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[2], oU.normal.y = yU[7] + yU[6], oU.normal.z = yU[11] + yU[10], oU.d = yU[15] + yU[14], oU.normalize()
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L253-L279` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L19-L21) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L253-L279)

```diff
-     }
-     const Mt = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       ht = new Map,
-       mt = function(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!rr) return !1;
-         const tr = function(rr, Lr) {
-             let tr = "";
-             for (let pr = 0; Lr.length > pr; pr++) {
-               const rr = Lr[pr];
-               tr += rr.length + ":" + rr
-             }
-             return rr.length + ":" + rr + "|" + Lr.length + ":" + tr
-           }(rr, Lr),
-           pr = ht.get(tr);
-         if (void 0 !== pr) return pr;
- ... (11 more removed lines; see GitHub link above)
+       static GetFarPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[2], oU.normal.y = yU[7] - yU[6], oU.normal.z = yU[11] - yU[10], oU.d = yU[15] - yU[14], oU.normalize()
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L281-L283` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L23-L25) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L281-L283)

```diff
-       _applyRefill(rr, Lr) {
-         const tr = Math.floor((Lr - rr.lastAccess) / this._refillInterval);
-         tr > 0 && (rr.tokens = Math.min(rr.tokens + tr * this._refillRate, this._bucketSize), rr.lastAccess = rr.lastAccess + tr * this._refillInterval)
+       static GetLeftPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[0], oU.normal.y = yU[7] + yU[4], oU.normal.z = yU[11] + yU[8], oU.d = yU[15] + yU[12], oU.normalize()
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L285-L293` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L27-L29) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L285-L293)

```diff
-       consumeRateLimit(rr) {
-         var Lr;
-         const tr = Date.now(),
-           pr = String(rr);
-         let sr = this._buckets[pr];
-         return sr ? this._applyRefill(sr, tr) : (sr = {
-           tokens: this._bucketSize,
-           lastAccess: tr
-         }, this._buckets[pr] = sr), 0 === sr.tokens || (sr.tokens--, 0 === sr.tokens && (null === (Lr = this._onBucketRateLimited) || void 0 === Lr || Lr.call(this, rr)), 0 === sr.tokens)
+       static GetRightPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[0], oU.normal.y = yU[7] - yU[4], oU.normal.z = yU[11] - yU[8], oU.d = yU[15] - yU[12], oU.normalize()
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L295-L296` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L31-L33) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       static GetTopPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] - yU[1], oU.normal.y = yU[7] - yU[5], oU.normal.z = yU[11] - yU[9], oU.d = yU[15] - yU[13], oU.normalize()
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L298-L484` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L35-L37) · [Before (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L298-L484)

```diff
-     };
-     const Vt = "Mobile",
-       zt = "Android",
-       Ut = "Tablet",
-       rp = "Android Tablet",
-       Lp = "iPad",
-       tp = "Apple Watch",
-       pp = "Safari",
-       sp = "BlackBerry",
-       Kp = "Samsung Internet",
-       Cp = "Chrome",
-       bp = "Chrome iOS",
-       kp = "Internet Explorer",
-       Sp = "Internet Explorer Mobile",
-       Rp = "Opera",
-       Np = "Microsoft Edge",
- ... (171 more removed lines; see GitHub link above)
+       static GetBottomPlaneToRef(UU, oU) {
+         const yU = UU.m;
+         oU.normal.x = yU[3] + yU[1], oU.normal.y = yU[7] + yU[5], oU.normal.z = yU[11] + yU[9], oU.d = yU[15] + yU[13], oU.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L486-L495` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L39-L40) · [Before (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L486-L495)

```diff
-       return Lr
-     }
- 
-     function Cs(rr, Lr) {
-       if (!Lr) return rr;
-       let tr = [];
-       try {
-         tr = Object.keys(Lr)
-       } catch (rr) {
-         tr = []
+       static GetPlanesToRef(UU, oU) {
+         RU.GetNearPlaneToRef(UU, oU[0]), RU.GetFarPlaneToRef(UU, oU[1]), RU.GetLeftPlaneToRef(UU, oU[2]), RU.GetRightPlaneToRef(UU, oU[3]), RU.GetTopPlaneToRef(UU, oU[4]), RU.GetBottomPlaneToRef(UU, oU[5])
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L497-L509` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L42-L45) · [Before (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L497-L509)

```diff
-       for (const pr of tr) {
-         let tr;
-         try {
-           tr = Lr[pr]
-         } catch (rr) {
-           tr = ss
-         }
-         Object.defineProperty(rr, pr, {
-           value: tr,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
+       static IsPointInFrustum(UU, oU) {
+         for (let yU = 0; yU < 6; yU++)
+           if (oU[yU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L513-L530` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L48-L56) · [Before (L513-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L513-L530)

```diff
-     Date, Date;
-     const bs = 3e5;
-     var ks = class {
-       record(rr) {
-         if ("too-large" === rr.kind) return;
-         if ("retry-later" !== rr.kind) return void this.reset();
-         if (!rr.retryAfterMs) return;
-         const Lr = this.isOpen(),
-           tr = Date.now(),
-           pr = Math.min(rr.retryAfterMs, bs);
-         if (!Lr) return this._installedAt = tr, void(this._until = tr + pr);
-         this._until = Math.max(this._until, Math.min(tr + pr, this._installedAt + bs))
-       }
-       remainingMs() {
-         const rr = Date.now();
-         if (this._installedAt - 5e3 > rr) return this.reset(), 0;
- ... (2 more removed lines; see GitHub link above)
+   },
+   40662: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU
+     });
+     var qU = yU(39975);
+     class RU {
+       constructor(UU, oU, yU, RU) {
+         this.normal = new qU.q(UU, oU, yU), this.d = RU
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L532-L533` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L58-L59) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L532-L533)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
+       LVU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L535-L536` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L61-L62) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       clone() {
+         return new RU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L538-L539` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L64-L65) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       getClassName() {
+         return "Plane"
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L541-L570` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L67-L69) · [Before (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L541-L570)

```diff
-     };
-     const Ss = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function Rs(rr, Lr) {
-       return "string" == typeof(tr = rr) && Ss.test(tr) ? rr : Lr();
-       var tr
-     }
- 
-     function Ns(rr, Lr) {
-       const tr = new Error(Lr);
-       try {
-         Object.defineProperty(tr, "name", {
-           value: rr,
-           writable: !0,
-           enumerable: !0,
-           configurable: !0
- ... (14 more removed lines; see GitHub link above)
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L572-L584` → after: `L71-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L71-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L71-L103) · [Before (L572-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L572-L584)

```diff
-     }
- 
-     function Bs(rr, Lr) {
-       const tr = setTimeout(rr, Lr);
-       return null != tr && tr.unref && (null == tr || tr.unref()), tr
-     }
- 
-     function as(rr, Lr, tr) {
-       return es.apply(this, arguments)
-     }
- 
-     function es() {
-       return (es = Xt((function*(rr, Lr, tr) {
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let oU = 0;
+         return 0 !== UU && (oU = 1 / UU), this.normal.x *= oU, this.normal.y *= oU, this.normal.z *= oU, this.d *= oU, this
+       }
+       transform(UU) {
+         const oU = RU._TmpMatrix;
+         UU.invertToRef(oU);
+         const yU = oU.m,
+           qU = this.normal.x,
+           DU = this.normal.y,
+           VU = this.normal.z,
+           kU = this.d,
+           MU = qU * yU[0] + DU * yU[1] + VU * yU[2] + kU * yU[3],
+           ZU = qU * yU[4] + DU * yU[5] + VU * yU[6] + kU * yU[7],
+           nU = qU * yU[8] + DU * yU[9] + VU * yU[10] + kU * yU[11],
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L586-L1305` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L105) · [Before (L586-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L586-L1305)

```diff
-         try {
-           return yield Promise.race([rr, new Promise(((rr, sr) => {
-             pr = Bs((() => {
-               try {
-                 null == tr || tr(), rr()
-               } catch (rr) {
-                 sr(rr)
-               }
-             }), Lr)
-           }))])
-         } finally {
-           clearTimeout(pr)
-         }
-       }))).apply(this, arguments)
-     }
- 
- ... (704 more removed lines; see GitHub link above)
+         return PU = 0 !== hU ? 1 / hU : 0, this.normal.x = ZU * PU, this.normal.y = nU * PU, this.normal.z = TU * PU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1307-L1311` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L107-L108) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const rr = this._entries.shift();
-           rr && (this._totalBytes -= rr.bytes)
-         }
+       isFrontFacingTo(UU, oU) {
+         return qU.q.Dot(this.normal, UU) <= oU
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1313-L1325` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L110-L111) · [Before (L1313-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1313-L1325)

```diff
-     };
- 
-     function aK(rr, Lr) {
-       if (!Yt(rr) || 1 / 0 === rr || -1 / 0 === rr) return Lr;
-       const tr = Math.floor(rr);
-       return 0 > tr ? Lr : tr
-     }
-     const eK = rr => {
-       if ("string" != typeof rr) return rr;
-       try {
-         return JSON.parse(rr)
-       } catch (sr) {
-         return rr
+       signedDistanceTo(UU) {
+         return qU.q.Dot(UU, this.normal) + this.d
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1327-L1412` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L113-L114) · [Before (L1327-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1327-L1412)

```diff
-     };
- 
-     function ZK(rr) {
-       return "string" == typeof rr || rr
-     }
- 
-     function vK(rr) {
-       return "string" == typeof rr ? rr : void 0
-     }
-     const wK = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       xK = "NativeGzipValidationError",
-       jK = rr => rr.length >= 2 && 31 === rr[0] && 139 === rr[1],
-       gK = (rr, Lr) => rr === St.GZipJS || Lr === St.GZipJS || "gzip" === Lr,
-       cK = rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : "");
-     let lK;
-     const fK = rr => {
- ... (70 more removed lines; see GitHub link above)
+       static FromArray(UU) {
+         return new RU(UU[0], UU[1], UU[2], UU[3])
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1414-L1470` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L116-L118) · [Before (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1414-L1470)

```diff
-       return sr
-     }
-     const FK = "[redacted]",
-       iK = /^[A-Za-z0-9+/\n\r]+=*$/,
-       nK = /^[A-Za-z0-9_-]+={0,2}$/,
-       DK = /[-_]/,
-       TK = /^data:[^,\s]*;base64,/i,
-       JK = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       WK = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       PK = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       oK = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       OK = /[\s<>"]/,
-       AK = new RegExp(oK.source, "i"),
-       dK = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       IK = new RegExp(`^${dK.source}`, "i"),
-       XK = new RegExp(dK.source, "gi"),
- ... (41 more removed lines; see GitHub link above)
+       static FromPoints(UU, oU, yU) {
+         const qU = new RU(0, 0, 0, 0);
+         return qU.copyFromPoints(UU, oU, yU), qU
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1472-L1475` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L120-L122) · [Before (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1472-L1475)

```diff
-       return {
-         changed: pr,
-         lastFieldSensitive: sr,
-         serialized: tr.toString()
+       static FromPositionAndNormal(UU, oU) {
+         const yU = new RU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, oU, yU)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1477-L1487` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L124-L125) · [Before (L1477-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1477-L1487)

```diff
-     }
- 
-     function bC(rr, Lr) {
-       if (!rr.includes("=")) return {
-         value: kC(rr, Lr),
-         lastFieldSensitive: !1
-       };
-       const tr = CC(rr, Lr);
-       return {
-         value: tr.changed ? tr.serialized : rr,
-         lastFieldSensitive: tr.lastFieldSensitive
+       static FromPositionAndNormalToRef(UU, oU, yU) {
+         return yU.normal.Av(oU), yU.normal.normalize(), yU.d = -UU.dot(yU.normal), yU
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1489-L1523` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L127-L129) · [Before (L1489-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1489-L1523)

```diff
-     }
- 
-     function kC(rr, Lr) {
-       return Lr ? NC(rr, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : AK.test(rr) ? FK : rr
-     }
- 
-     function SC(rr, Lr, tr) {
-       return "#" === rr ? !Lr.fragment && (Lr.fragment = !0) : "?" === rr && (Lr.fragment ? "=" !== tr && !Lr.fragmentQuery && (Lr.fragmentQuery = !0) : !Lr.query && (Lr.query = !0))
-     }
- 
-     function RC(rr, Lr) {
-       var tr;
-       if (rr.length > 8192 && IK.test(rr)) return FK;
- ... (19 more removed lines; see GitHub link above)
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, oU, yU) {
+         const RU = -(oU.x * UU.x + oU.y * UU.y + oU.z * UU.z);
+         return qU.q.Dot(yU, oU) + RU
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1554-L1556` → after: `L132-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L132-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L132-L144) · [Before (L1554-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1554-L1556)

```diff
- 
-     function NC(rr, Lr) {
-       return rr.replace(oK, (tr => function(rr, Lr) {
+     RU._TmpMatrix = qU.e.Identity()
+   },
+   41678: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => DU
+     });
+     var qU = yU(41680);
+     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
+       ...UU
+     } : null : UU.clone(oU) : null;
+     class DU {
+       static DeepCopy(UU, oU, yU, DU) {
+         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1558-L1573` → after: `L146-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L146-L150) · [Before (L1558-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1558-L1573)

```diff
-           if (!rr.includes("://")) return [];
-           const Lr = [...rr.matchAll(XK)].map((rr => rr.index)),
-             tr = [],
-             pr = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
-             };
-           let sr = 0,
-             Kr = !1,
-             Cr = "";
-           for (let br = 0; rr.length > br && Lr.length > sr; br++) {
-             Lr[sr] === br && (br > 0 && "=" !== Cr && tr.push(br), sr++);
-             const kr = rr[br];
-             SC(kr, pr, Cr) ? (Cr = kr, Kr = !0) : Kr && "=&".includes(kr) && (Cr = kr)
-           }
+           const oU = [];
+           do {
+             const yU = Object.getOwnPropertyNames(UU);
+             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
+           } while (UU = Object.getPrototypeOf(UU));
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1859-L1861` → after: `L154-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L154-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L154-L169) · [Before (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1859-L1861)

```diff
-           let rr;
-           try {
-             rr = Rr[tr]
+           if ("_" === ZU[0] && (!DU || -1 === DU.indexOf(ZU))) continue;
+           if (ZU.endsWith("Observable")) continue;
+           if (yU && -1 !== yU.indexOf(ZU)) continue;
+           const kU = UU[ZU],
+             nU = typeof kU;
+           if ("function" !== nU) try {
+             if ("object" === nU)
+               if (kU instanceof Uint8Array) oU[ZU] = Uint8Array.from(kU);
+               else if (kU instanceof Array) {
+               if (oU[ZU] = [], kU.length > 0)
+                 if ("object" == typeof kU[0])
+                   for (let UU = 0; UU < kU.length; UU++) {
+                     const yU = RU(kU[UU], oU, VU); - 1 === oU[ZU].indexOf(yU) && oU[ZU].push(yU)
+                   } else oU[ZU] = kU.slice(0)
+             } else oU[ZU] = RU(kU, oU, VU);
+             else oU[ZU] = kU
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1863` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L171) · [Before (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1863)

```diff
-             rr = ss
+             qU.d.Warn(MU.message)
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1906-L1925` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L176-L177) · [Before (L1906-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1906-L1925)

```diff
-     var FC = class {
-       constructor(rr) {
-         this._onFire = rr, this._firesAt = 0
-       }
-       get pending() {
-         return !!this._timer
-       }
-       arm(rr) {
-         this.clear(), this._firesAt = Date.now() + rr, this._timer = Bs((() => {
-           this._timer = void 0, this._onFire()
-         }), rr)
-       }
-       armNoEarlierThan(rr) {
-         this._timer && Date.now() + rr <= this._firesAt || this.arm(rr)
-       }
-       clear() {
- ... (4 more removed lines; see GitHub link above)
+   },
+   40832: (UU, oU, yU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1927-L2082` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L179-L182) · [Before (L1927-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L1927-L2082)

```diff
-       return .75 + .5 * Math.random()
-     }
- 
-     function nC(rr, Lr, tr, pr) {
-       const sr = Math.min(Math.max(0, Lr - 1), 6),
-         Kr = rr * Math.pow(2, sr);
-       return Math.round((void 0 === pr ? Kr : Math.min(Kr, Math.max(pr, rr))) * tr)
-     }
-     var DC = class {
-       constructor(rr, Lr, tr, pr, sr) {
-         let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           Cr = arguments.length > 6 ? arguments[6] : void 0;
-         var br;
-         this._instance = rr, this._config = Lr, this._logger = tr, this._getContext = pr, this._onReady = sr, this._waitForStoragePersist = Kr, this._scopeName = Cr, this._flushTimer = new FC((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
- ... (140 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const oU = 16 * Math.random() | 0;
+         return ("x" === UU ? oU : 3 & oU | 8).toString(16)
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2084-L2091` → after: `L184-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L184-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L184-L218) · [Before (L2084-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L2084-L2091)

```diff
-     var PC = class {
-       constructor(rr, Lr, tr) {
-         this._instance = rr, this._config = Lr, this._logger = tr, this._series = new Map, this._flushTimer = new FC((() => this.flush().catch((rr => {
-           this._logger.error("Metrics flush failed:", rr)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new ks, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+     yU.d(oU, {
+       c: () => qU
+     })
+   },
+   41680: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
+     });
+     class qU {
+       static _CheckLimit(UU, oU) {
+         let yU = qU._LogLimitOutputs[UU];
+         return yU ? yU.current++ : (yU = {
+           limit: oU,
+           current: 1
+         }, qU._LogLimitOutputs[UU] = yU), yU.current <= yU.limit
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2093-L2991` → after: `L220-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L220-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L220-L237) · [Before (L2093-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L2093-L2991)

```diff
-         this._capture({
-           name: rr,
-           type: "count",
-           value: Lr,
-           unit: null == tr ? void 0 : tr.unit,
-           attributes: null == tr ? void 0 : tr.attributes
-         })
-       }
-       gauge(rr, Lr, tr) {
-         this._capture({
-           name: rr,
-           type: "gauge",
-           value: Lr,
-           unit: null == tr ? void 0 : tr.unit,
-           attributes: null == tr ? void 0 : tr.attributes
-         })
- ... (883 more removed lines; see GitHub link above)
+         const RU = Array.isArray(oU) ? oU[0] : oU;
+         if (void 0 !== yU && !qU._CheckLimit(RU, yU)) return;
+         const DU = qU._FormatMessage(RU),
+           VU = this._Levels[UU],
+           kU = Array.isArray(oU) ? oU.slice(1) : [];
+         VU.logFunc && VU.logFunc("BJS - " + DU, ...kU);
+         const MU = `<div style='color:${VU.color}'>${DU}</div><br>`;
+         qU._AddLogEntry(MU), qU._GenerateLimitMessage(RU, UU)
+       }
+       static get LogCache() {
+         return qU._LogCache
+       }
+       static ClearLogCache() {
+         qU._LogCache = "", qU._LogLimitOutputs = {}, qU.errorsCount = 0
+       }
+       static set LogLevels(UU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2993-L12783` → after: `L239-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L239-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/297.js#L239-L257) · [Before (L2993-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/297.js#L2993-L12783)

```diff
-           if (rk(tr)) return Lk(tr);
-         for (const tr of Lr) {
-           try {
-             if ("pointer" !== (null == QL ? void 0 : QL.getComputedStyle(tr).getPropertyValue("cursor"))) break
-           } catch (rr) {
-             break
-           }
-           const Lr = Lk(tr);
-           if (Lr.safeText || Lr.ariaLabel) return Lr
-         }
-         return Lk(rr)
-       }(rr, br)) || Xb(br, tr))
-     }
-     const Kk = rr => !rr || nb(rr, "html") || !ib(rr),
-       Ck = (rr, Lr) => {
-         if (!QL || Kk(rr)) return {
- ... (9775 more removed lines; see GitHub link above)
+           if ((UU & yU) === yU) {
+             const UU = this._Levels[yU];
+             qU[UU.name] = qU._LogEnabled.bind(qU, yU)
+           }
+       }
+     }
+     qU.NoneLogLevel = 0, qU.MessageLogLevel = 1, qU.WarningLogLevel = 2, qU.ErrorLogLevel = 4, qU.AllLogLevel = 7, qU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", qU._LogCache = "", qU._LogLimitOutputs = {}, qU._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298];
+ export const ids = [297, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   42578: (rr, Lr, tr) => {
+   66768: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L71` → after: `L6-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L6-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/298.js#L6-L184) · [Before (L6-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/298.js#L6-L71)

```diff
-       playDocsSound: () => kr
-     });
-     var pr = tr(6136),
-       sr = tr(38565),
-       Kr = tr(1330),
-       Cr = tr(38573);
-     const br = new Map;
- 
-     function kr(rr, Lr, tr, kr, Sr) {
-       let Rr, Nr = 0;
-       if (Lr) Rr = new pr.Howl({
-         src: [`${Kr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
-         html5: !0,
-         volume: tr
-       });
-       else {
- ... (50 more removed lines; see GitHub link above)
+       RegisterShaderMaterial: () => qU.e,
+       ShaderMaterial: () => qU.x,
+       ShaderMaterialCreateFromSnippetAsync: () => qU.i,
+       ShaderMaterialParse: () => qU.u,
+       ShaderMaterialParseFromFileAsync: () => qU.m,
+       ShaderMaterialParseFromSnippetAsync: () => qU.q
+     });
+     var qU = yU(43849);
+     (0, qU.e)()
+   },
+   40653: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU
+     });
+     var qU = yU(40662);
+     class RU {
+ ... (163 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   42593: (rr, Lr, tr) => {
+   41451: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       e: () => kU,
+       f: () => MU,
+       i: () => nU,
+       j: () => TU,
+       n: () => ZU
+     });
+     const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       RU = [0, 1, 2, 0, 2, 3],
+       DU = [4, 5];
+ 
+     function VU(UU, oU, yU, qU, RU) {
+       for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
+     }
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8-L52` → after: `L93-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L93-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L93-L153) · [Before (L8-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L8-L52)

```diff
-     tr(7717);
-     var pr = tr(72),
-       sr = tr(42601),
-       Kr = tr(42860),
-       Cr = tr(42970),
-       br = tr(43027),
-       kr = tr(43050),
-       Sr = tr(39402),
-       Rr = tr(39277),
-       Nr = tr(43183),
-       yr = tr(43233),
-       qr = (tr(43258), tr(1362)),
-       Br = tr(192),
-       ar = tr(1317),
-       er = tr(26),
-       Zr = tr(4122),
- ... (29 more removed lines; see GitHub link above)
+     var qU = yU(68);
+     const RU = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L54-L56` → after: `L155-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L155-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L155-L183) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L54-L56)

```diff
-         name: "Y",
-         direction: [0, 1, 0],
-         colour: "#57ab5a"
+         nameKey: "tierVoltaic",
+         cost: [{
+           item: "Logic Board",
+           amount: 12
+         }, {
+           item: "Steel Bar",
+           amount: 48
+         }, {
+           item: "Motor",
+           amount: 16
+         }, {
+           item: "Raw Voltite",
+           amount: 8
+         }, {
+           item: "Diamond",
+           amount: 2
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L58-L60` → after: `L185-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L185-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L185-L549) · [Before (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L58-L60)

```diff
-         name: "Z",
-         direction: [0, 0, 1],
-         colour: "#539bf5"
+         nameKey: "tierStarforge",
+         cost: [{
+           item: "Voltite Cell",
+           amount: 12
+         }, {
+           item: "Logic Board",
+           amount: 16
+         }, {
+           item: "Machine Hull",
+           amount: 8
+         }, {
+           item: "Steel Bar",
+           amount: 128
+         }, {
+           item: "Moonstone",
+           amount: 4
+ ... (349 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L62-L66` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L551-L552) · [Before (L62-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L62-L66)

```diff
-       dr = 24,
-       Ir = 7,
-       Xr = 4,
-       Mr = .01,
-       hr = 4;
+       DU = 10;
+     let VU = !0;
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L68-L447` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L554-L555) · [Before (L68-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L68-L447)

```diff
-     function mr(rr) {
-       let {
-         heatmap: Lr,
-         scale: tr,
-         fullyOpaqueFrom: nr,
-         bounds: Pr,
-         fitBounds: or,
-         schematic: Or,
-         controls: Ar,
-         onStepTime: dr,
-         onShowAllTime: Ir,
-         onTogglePlaying: Xr,
-         getReadout: hr = null
-       } = rr;
-       const {
-         t: mr
- ... (364 more removed lines; see GitHub link above)
+     function kU() {
+       return VU
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L451-L556` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L559-L570) · [Before (L451-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L451-L556)

```diff
-       let {
-         heading: Lr,
-         pitch: tr,
-         onViewFrom: sr,
-         onTurn: Kr,
-         onFlip: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, ar.z)(), kr = (0, pr.useRef)(null), Sr = rL({
-         heading: Lr,
-         pitch: tr
-       }), Rr = LL(Lr), Nr = SL(Sr, Rr), yr = dr + Ir + 2, qr = Ar.flatMap((rr => [1, -1].map((Lr => {
-         const tr = bL(rr.direction, Lr);
-         return {
-           ...rr,
- ... (90 more removed lines; see GitHub link above)
+       VU = UU
+     }
+     const ZU = {
+       11: "uraniumLine",
+       12: "centrifuge",
+       13: "reactorOnline",
+       14: "cryoCoolant",
+       15: "moreLasers"
+     };
+ 
+     function nU() {
+       return VU ? RU.length : DU
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L560-L582` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L574-L575) · [Before (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L560-L582)

```diff
-       var Lr, tr, pr;
-       const {
-         chunkGridOrigin: sr,
-         camera: Kr
-       } = rr;
-       if (null === sr) return;
-       const Cr = [Kr.position.x, Kr.position.y, Kr.position.z],
-         br = [0, 2].map((rr => Math.floor((Cr[rr] + sr[rr]) / Br.i.EN))),
-         kr = rr.chunkGridCentre;
-       if (null !== kr && kr.every(((rr, Lr) => rr === br[Lr]))) return;
-       const Nr = null === (Lr = null === (tr = rr.chunkGrid) || void 0 === tr ? void 0 : tr.isVisible) || void 0 === Lr || Lr;
-       null === (pr = rr.chunkGrid) || void 0 === pr || pr.dispose();
-       const [qr, ar] = [0, 2].map(((rr, Lr) => {
-         const tr = [];
-         for (let pr = br[Lr] - Dr; pr <= br[Lr] + Dr + 1; pr++) tr.push(pr * Br.i.EN - sr[rr]);
-         return tr
- ... (7 more removed lines; see GitHub link above)
+       var oU, yU;
+       return null !== (oU = null === (yU = RU[UU - 1]) || void 0 === yU ? void 0 : yU.reactorTier) && void 0 !== oU ? oU : 0
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L585-L590` → after: `L578-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L578-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L578-L592) · [Before (L585-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L585-L590)

```diff
-     function Vr(rr, Lr, tr, pr) {
-       rr.atr("matrix", function(rr, Lr) {
-         const tr = new Float32Array(16 * Lr);
-         for (let pr = 0; pr < Lr; pr++) {
-           const Lr = 16 * pr;
-           tr[Lr] = 1, tr[Lr + 5] = 1, tr[Lr + 10] = 1, tr[Lr + 12] = rr[3 * pr], tr[Lr + 13] = rr[3 * pr + 1], tr[Lr + 14] = rr[3 * pr + 2], tr[Lr + 15] = 1
+     function hU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TU(UU) > 0;
+       return yU && !VU ? "hidden" : UU <= oU ? "open" : yU ? oU < 5 ? "hidden" : oU < DU ? "teaser" : "locked" : "locked"
+     }
+ 
+     function PU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const {
+         kind: qU,
+         n: RU
+       } = CU(UU);
+       return {
+         key: oU[qU],
+         params: {
+           [qU]: yU ? String(RU) : RU
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L592-L593` → after: `L594-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L594-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L594-L603) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L592-L593)

```diff
-         return tr
-       }(Lr, pr), 16, !0), rr.atr("color", tr, 4, !0), rr.isVisible = pr > 0
+       }
+     }
+     const pU = {
+       tier: "coreTierName",
+       stage: "coreStageName",
+       atomic: "coreAtomicName"
+     };
+ 
+     function mU(UU, oU) {
+       return TU(UU) > 0 && oU < DU
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L597-L609` → after: `L607-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L607-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L607-L623) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L597-L609)

```diff
-       const {
-         camera: Lr,
-         translucent: tr
-       } = rr, pr = [Lr.position.x, Lr.position.y, Lr.position.z], sr = rr.translucentSortedFrom;
-       if (null !== sr && Math.hypot(pr[0] - sr[0], pr[1] - sr[1], pr[2] - sr[2]) < nr) return;
-       rr.translucentSortedFrom = pr;
-       const Kr = new Float64Array(tr.count),
-         Cr = new Uint32Array(tr.count);
-       for (let Sr = 0; Sr < tr.count; Sr++) {
-         const rr = tr.ge[3 * Sr] - pr[0],
-           Lr = tr.ge[3 * Sr + 1] - pr[1],
-           sr = tr.ge[3 * Sr + 2] - pr[2];
-         Kr[Sr] = rr * rr + Lr * Lr + sr * sr, Cr[Sr] = Sr
+       const oU = TU(UU);
+       if (oU > 0) return {
+         kind: "atomic",
+         n: oU,
+         short: `A${oU}`
+       };
+       const yU = function(UU) {
+         return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
+       }(UU);
+       return yU > 0 ? {
+         kind: "stage",
+         n: yU,
+         short: `S${yU}`
+       } : {
+         kind: "tier",
+         n: UU,
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L611-L616` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L625-L628) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L611-L616)

```diff
-       Cr.sort(((rr, Lr) => Kr[Lr] - Kr[rr]));
-       const br = new Float32Array(3 * tr.count),
-         kr = new Float32Array(4 * tr.count);
-       Cr.forEach(((rr, Lr) => {
-         br.set(tr.ge.subarray(3 * rr, 3 * rr + 3), 3 * Lr), kr.set(tr.colours.subarray(4 * rr, 4 * rr + 4), 4 * Lr)
-       })), Vr(rr.translucentCells, br, kr, tr.count), rr.needsRender = !0
+     }
+ 
+     function wU(UU) {
+       return RU[Math.max(1, Math.min(UU, RU.length)) - 1]
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L620-L624` → after: `L632-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L632-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L632-L635) · [Before (L620-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L620-L624)

```diff
-       const tr = (tr, pr, sr) => new Rr.ra(0 === tr ? rr[0] : Lr[0], 0 === pr ? rr[1] : Lr[1], 0 === sr ? rr[2] : Lr[2]),
-         pr = [];
-       for (const sr of [0, 1])
-         for (const rr of [0, 1]) pr.push([tr(0, sr, rr), tr(1, sr, rr)], [tr(sr, 0, rr), tr(sr, 1, rr)], [tr(sr, rr, 0), tr(sr, rr, 1)]);
-       return pr
+       return UU < oU ? function(UU) {
+         var oU;
+         return null !== (oU = RU[UU]) && void 0 !== oU ? oU : null
+       }(UU) : null
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L628` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L640-L641) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L628)

```diff
-       return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
+       var oU;
+       return null !== (oU = UU.baf2CoreOpen) && void 0 !== oU ? oU : DU
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L632` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L646) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L632)

```diff
-       return [Math.cos(rr), 0, -Math.sin(rr)]
+       return lU.includes(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L635-L658` → after: `L652-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L652-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L652-L654) · [Before (L635-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L635-L658)

```diff
-     function tL(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: Pr,
-         pitch: or
-       };
-       const sr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
-         Kr = rL(pr),
-         Cr = LL(pr.heading),
-         br = SL(Kr, Cr),
-         kr = Math.tan(tr / 2),
-         Sr = kr * Lr;
-       let Rr = 1;
-       for (const Nr of [-sr[0] / 2, sr[0] / 2])
-         for (const rr of [-sr[1] / 2, sr[1] / 2])
-           for (const Lr of [-sr[2] / 2, sr[2] / 2]) {
-             const tr = [Nr, rr, Lr],
- ... (8 more removed lines; see GitHub link above)
+     function OU(UU) {
+       var oU;
+       return null !== (oU = aU[UU]) && void 0 !== oU ? oU : ["Workbench"]
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L661-L665` → after: `L657-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L657-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L657-L670) · [Before (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L661-L665)

```diff
-     function pL(rr, Lr, tr) {
-       const pr = KL(rr),
-         sr = KL(tr),
-         Kr = CL(rr.position, bL(Lr, -1)),
-         Cr = [0, 1, 2].reduce(((rr, Lr) => CL(rr, bL(sr[Lr], kL(Kr, pr[Lr])))), [0, 0, 0]);
+     function JU(UU) {
+       return OU(UU)[0]
+     }
+     RU.slice(1).map(((UU, oU) => `Core Tier ${oU+2}`));
+     var GU = yU(11120);
+     const YU = ["on", "hud", "off"];
+ 
+     function QU(UU) {
+       return "on" === UU
+     }
+     const AU = "baf2RxRequest";
+ 
+     function HU(UU, oU) {
+       for (var yU = arguments.length, qU = new Array(yU > 2 ? yU - 2 : 0), RU = 2; RU < yU; RU++) qU[RU - 2] = arguments[RU];
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L667-L669` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L672-L674) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L667-L669)

```diff
-         position: CL(Lr, Cr),
-         heading: tr.heading,
-         pitch: tr.pitch
+         baf2RxAt: [UU[0], UU[1], UU[2]],
+         baf2RxVerb: oU,
+         baf2RxArgs: qU
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L674` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L709) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L674)

```diff
-       return bL(CL(rr.min, rr.max), .5)
+       return `lifeform:${(0,BU.Pe)(UU)}`
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L678-L680` → after: `L713-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L713-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L713-L722) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L678-L680)

```diff
-       const Lr = rL(rr),
-         tr = LL(rr.heading);
-       return [Lr, tr, SL(Lr, tr)]
+       if (!UU) return null;
+       if (UU.startsWith(XU)) {
+         const oU = UU.slice(6);
+         return dU.includes(oU) ? oU : null
+       }
+       if (UU.endsWith(EU)) {
+         const oU = UU.slice(0, -14);
+         return void 0 !== SU[oU] ? oU : null
+       }
+       return null
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L683-L684` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L725-L726) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L683-L684)

```diff
-     function CL(rr, Lr) {
-       return [rr[0] + Lr[0], rr[1] + Lr[1], rr[2] + Lr[2]]
+     function iU(UU) {
+       return !0 === UU.mobFarm
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L688` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L730) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L688)

```diff
-       return [rr[0] * Lr, rr[1] * Lr, rr[2] * Lr]
+       return uU[SU[oU]] * UU.opMs / 1e3
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L691-L692` → after: `L736-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L736-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L736-L738) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L691-L692)

```diff
-     function kL(rr, Lr) {
-       return rr[0] * Lr[0] + rr[1] * Lr[1] + rr[2] * Lr[2]
+     function qo(UU) {
+       const oU = RU.findIndex((oU => oU.unlocks.includes(UU)));
+       return oU < 0 ? 1 : oU + 1
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L696` → after: `L748-L17648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L748-L17648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/299.js#L748-L17648) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/299.js#L696)

```diff
-       return [rr[1] * Lr[2] - rr[2] * Lr[1], rr[2] * Lr[0] - rr[0] * Lr[2], rr[0] * Lr[1] - rr[1] * Lr[0]]
+       const yU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : oU;
+       return Math.min(oU, yU)
+     }
+     const Mo = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];
+ 
+     function Zo(UU) {
+       return [0, 1, 2, 3].map((oU => 0 !== (UU & 1 << oU)))
+     }
+ 
+     function no(UU) {
+       const oU = [];
+       for (let yU = 8; yU + 2 < UU.length; yU += 3) oU.push([UU[yU], UU[yU + 1], UU[yU + 2]]);
+       return {
+         focus: [UU[0], UU[1], UU[2]],
+         lasers: Zo(UU[3]),
+         open: Zo(UU[4]),
+ ... (16885 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L6324` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L4-L17) · [Before (L4-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L4-L6324)

```diff
-   42982: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => er,
-       h: () => wr
-     });
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(42879),
-       Cr = tr(39312),
-       br = tr(39282),
-       kr = tr(42988),
-       Sr = tr(41029),
-       Rr = tr(39332),
-       Nr = tr(42666),
-       yr = tr(40320),
-       qr = tr(39991),
- ... (6305 more removed lines; see GitHub link above)
+   55765: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       PostMatchWinners: () => pU
+     });
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(36501),
+       kU = yU(55768),
+       MU = yU(55772),
+       ZU = yU(2385),
+       nU = yU(39561),
+       TU = yU(39568),
+       hU = yU(1548);
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6326-L6328` → after: `L19-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L19-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L19-L71) · [Before (L6326-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L6326-L6328)

```diff
-     function Ur() {
-       zr || (zr = !0, (0, or.h)("BABYLON.Mesh", Vr))
-     }(pr = Vr.prototype).vG ?? (pr.vG = (0, Or.h)("Mesh", "vG")), (sr = Vr.prototype).simplify ?? (sr.simplify = (0, Or.h)("Mesh", "simplify")), (Kr = Vr.prototype).thinInstanceAdd ?? (Kr.thinInstanceAdd = (0, Or.h)("Mesh", "thinInstanceAdd")), (Cr = Vr.prototype).thinInstanceAdd … [truncated]
+     function PU(UU) {
+       return VU.f.openMobLineup(UU)
+     }
+     const pU = (0, qU.memo)((function(UU) {
+       var oU, yU;
+       let {
+         view: RU
+       } = UU;
+       const VU = (0, ZU.i)("players"),
+         pU = (0, qU.useRef)(null),
+         mU = RU.winners.slice(0, (0, nU.l)(RU)),
+         CU = RU.winners.length - mU.length,
+         wU = (0, qU.useMemo)((() => mU.map((UU => ({
+           cosmetics: (0, nU.e)(UU, VU.byId),
+           size: 1.15,
+           sG: null,
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6330` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L73) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L6330)

```diff
-   43195: (rr, Lr, tr) => {
+   55772: (UU, oU, yU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6332` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L75) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L6332)

```diff
-       b: () => Br
+       c: () => DU
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6334-L6889` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L77-L78) · [Before (L6334-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L6334-L6889)

```diff
-     var pr = tr(42778),
-       sr = tr(39282),
-       Kr = tr(42911),
-       Cr = tr(42666),
-       br = tr(39406),
-       kr = tr(41029),
-       Sr = tr(42784),
-       Rr = tr(43191),
-       Nr = tr(42818),
-       yr = tr(43079);
-     class qr {}
-     let Br = (() => {
-       var rr;
-       let Lr, tr, Br, ar, er = [];
-       return rr = class {
-         constructor() {
- ... (540 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(4404);
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6892-L6905` → after: `L81-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L81-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L81-L95) · [Before (L6892-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L6892-L6905)

```diff
-       tr && (rr.x -= rr.x * tr.x + tr.y, rr.y -= rr.y * tr.x + tr.y, rr.z -= rr.z * tr.x + tr.y, Lr.x += Lr.x * tr.x + tr.y, Lr.y += Lr.y * tr.x + tr.y, Lr.z += Lr.z * tr.x + tr.y)
-     }
- 
-     function yr(rr, Lr, tr, sr, Kr) {
-       const Cr = pr.k.ra[7],
-         br = pr.k.ra[8];
-       for (let kr = 0; kr < 2; ++kr)
-         for (let Sr = 0; Sr < 2; ++Sr)
-           for (let Rr = 0; Rr < 2; ++Rr) Cr.set(kr ? Lr.x : rr.x, Sr ? Lr.y : rr.y, Rr ? Lr.z : rr.z), pr.r.TransformCoordinatesToRef(Cr, tr, br), sr.minimizeInPlace(br), Kr.maximizeInPlace(br)
-     }
- 
-     function qr(rr, Lr, tr, sr, Kr) {
-       const Cr = pr.k.ra[7];
-       for (let br = 0; br < 3 * Lr; br += 3) pr.r.TransformCoordinatesFromFloatsToRef(rr[br], rr[br + 1], rr[br + 2], tr, Cr), sr.minimizeInPlace(Cr), Kr.maximizeInPlace(Cr)
+       const DU = (0, qU.useRef)(null),
+         {
+           width: VU,
+           height: kU
+         } = (0, RU.e)(UU);
+       (0, qU.useEffect)((() => {
+         const yU = oU(UU.current);
+         return DU.current = yU, () => {
+           yU.close(), DU.current = null
+         }
+       }), [UU, oU]), (0, qU.useEffect)((() => {
+         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
+       }), [VU, kU]), (0, qU.useEffect)((() => {
+         DU.current.show(yU)
+       }), [yU])
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7071` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L98) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7071)

```diff
-   43223: (rr, Lr, tr) => {
+   55768: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7073-L7074` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L100-L102) · [Before (L7073-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7073-L7074)

```diff
-       d: () => vr,
-       h: () => ar
+       c: () => hU,
+       f: () => TU,
+       g: () => MU
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7076-L7464` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L104-L113) · [Before (L7076-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7076-L7464)

```diff
-     var pr, sr, Kr, Cr, br = tr(42778),
-       kr = tr(42784),
-       Sr = tr(42797),
-       Rr = tr(39312),
-       Nr = tr(39282),
-       yr = tr(42988),
-       qr = tr(39332),
-       Br = tr(42666);
-     let ar = (() => {
-       var rr;
-       let Lr, tr, pr, sr, Kr, Cr, qr, Br, ar, er = yr.d,
-         Zr = [],
-         vr = [],
-         wr = [],
-         xr = [],
-         jr = [],
- ... (373 more removed lines; see GitHub link above)
+     var qU = yU(40044),
+       RU = yU(41635);
+ 
+     function DU(UU, oU) {
+       let [yU, qU, RU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           Ro: "catmull-rom-spline",
+           point: [yU, qU, RU + (.5 === UU ? oU : 0)]
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7466-L7477` → after: `L115-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L115-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L115-L128) · [Before (L7466-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7466-L7477)

```diff
-         resetLocalMatrix() {
-           let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           if (this.computeWorldMatrix(), rr) {
-             const rr = this.getChildren();
-             for (let Lr = 0; Lr < rr.length; ++Lr) {
-               const tr = rr[Lr];
-               if (tr) {
-                 tr.computeWorldMatrix();
-                 const rr = Nr.k.Matrix[0];
-                 tr._localMatrix.multiplyToRef(this._localMatrix, rr);
-                 const Lr = Nr.k.Quaternion[0];
-                 rr.decompose(tr.JN, Lr, tr.position), tr.rotationQuaternion ? tr.rotationQuaternion.gJ(Lr) : Lr.toEulerAnglesToRef(tr.rotation)
+       })))
+     }
+ 
+     function VU(UU, oU, yU) {
+       return {
+         fU: 3200,
+         loop: !0,
+         oo: {
+           Root: {
+             timeline: [0, .5, 1].map((UU => ({
+               timeFraction: UU,
+               position: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .5 === UU ? .18 : 0, 0]
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7479-L7636` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L130) · [Before (L7479-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7479-L7636)

```diff
-             }
-           }
-           this.JN.jtr(1, 1, 1), this.position.jtr(0, 0, 0), this.rotation.jtr(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = Nr.e.Identity()), this._worldMatrix = Nr.c.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(rr) {
-           return this.onAfterWorldMatrixUpdateObservable.add(rr), this
-         }
-         unregisterAfterWorldMatrixUpdate(rr) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(rr), this
-         }
-         getPositionInCameraSpace() {
-           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return rr || (rr = this.rM().activeCamera), Nr.r.TransformCoordinates(this.getAbsolutePosition(), rr.getViewMatrix())
-         }
-         getDistanceToCamera() {
- ... (142 more removed lines; see GitHub link above)
+             })))
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7638-L7649` → after: `L132-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L132-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L132-L139) · [Before (L7638-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7638-L7649)

```diff
-           metadata: Sr
-         }, Yr, Fr), (0, br.h)(null, null, Br, {
-           kind: "field",
-           name: "ignoreNonUniformScaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "ignoreNonUniformScaling" in rr,
-             get: rr => rr.ignoreNonUniformScaling,
-             set: (rr, Lr) => {
-               rr.ignoreNonUniformScaling = Lr
-             }
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((UU => ({
+               timeFraction: UU,
+               rotation: {
+                 Ro: "catmull-rom-spline",
+                 point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
+               }
+             })))
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7651-L7662` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L141-L142) · [Before (L7651-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7651-L7662)

```diff
-           metadata: Sr
-         }, ir, nr), (0, br.h)(null, null, ar, {
-           kind: "field",
-           name: "reIntegrateRotationIntoRotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "reIntegrateRotationIntoRotationQuaternion" in rr,
-             get: rr => rr.reIntegrateRotationIntoRotationQuaternion,
-             set: (rr, Lr) => {
-               rr.reIntegrateRotationIntoRotationQuaternion = Lr
-             }
+           ArmLeftMesh: {
+             timeline: DU(UU, yU)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7664-L7680` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L144-L146) · [Before (L7664-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7664-L7680)

```diff
-           metadata: Sr
-         }, Dr, Tr), Sr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Sr
-         })
-       })(), rr.BILLBOARDMODE_NONE = 0, rr.BILLBOARDMODE_X = 1, rr.BILLBOARDMODE_Y = 2, rr.BILLBOARDMODE_Z = 4, rr.BILLBOARDMODE_ALL = 7, rr.BILLBOARDMODE_USE_POSITION = 128, rr.BillboardUseParentOrientation = !1, rr._TmpRotation = Nr.e.Zero(), rr._TmpScaling = Nr.r.Zero(), rr._Tm … [truncated]
-     })();
- 
-     function er(rr, Lr, tr) {
-       const pr = Sr.e.Parse((() => new ar(rr.name, Lr)), rr, Lr, tr);
-       if (rr.localMatrix ? pr.setPreTransformMatrix(Nr.c.FromArray(rr.localMatrix)) : rr.pivotMatrix && pr.setPivotMatrix(Nr.c.FromArray(rr.pivotMatrix)), pr.UH(rr.isEnabled), pr._waitingParsedUniqueId = rr.uniqueId, void 0 !== rr.parentId && (pr._waitingParentId = rr.parentId),  … [truncated]
-         for (let Lr = 0; Lr < rr.animations.length; Lr++) {
-           const tr = rr.animations[Lr],
-             sr = (0, qr.d)("BABYLON.Animation");
- ... (1 more removed lines; see GitHub link above)
+           ArmRightMesh: {
+             timeline: DU(oU, -yU)
+           }
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7686-L7690` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L150-L155) · [Before (L7686-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7686-L7690)

```diff
-     let Zr = !1;
- 
-     function vr() {
-       Zr || (Zr = !0, ar.Parse = er)
-     }(pr = ar.prototype).y_ ?? (pr.y_ = (0, Br.h)("TransformNode", "y_")), (sr = ar.prototype).applyImpulse ?? (sr.applyImpulse = (0, Br.h)("TransformNode", "applyImpulse")), (Kr = ar.prototype).applyAngularImpulse ?? (Kr.applyAngularImpulse = (0, Br.h)("TransformNode", "applyAng … [truncated]
+     const kU = VU([0, 0, 0], [0, 0, 0], .07),
+       MU = (0, RU.d)((0, qU.h)(kU), "mobIdle"),
+       ZU = VU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       nU = VU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       TU = (0, RU.d)((0, qU.h)(ZU), "gunReady"),
+       hU = (0, RU.d)((0, qU.h)(nU), "gunAimed")
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7692-L7725` → after: `L157-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L157-L162) · [Before (L7692-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7692-L7725)

```diff
-   43191: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr) {
-       try {
-         const pr = rr.next();
-         pr.done ? Lr(pr) : pr.value ? pr.value.then((() => {
-           pr.value = void 0, Lr(pr)
-         }), tr) : Lr(pr)
-       } catch (pr) {
-         tr(pr)
-       }
-     }
- 
-     function sr() {
-       let rr, Lr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (tr, sr, Kr) => {
-         const Cr = performance.now();
- ... (18 more removed lines; see GitHub link above)
+   41635: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       h: () => DU
+     });
+     const qU = new WeakMap;
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7728-L7736` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L165) · [Before (L7728-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7728-L7736)

```diff
-       let tr;
-       return Kr(rr, pr, (rr => tr = rr), (rr => {
-         throw rr
-       }), Lr), tr
-     }
-     async function br(rr, Lr, tr) {
-       return await new Promise(((pr, sr) => {
-         Kr(rr, Lr, pr, sr, tr)
-       }))
+       return qU.set(UU, oU), UU
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7739-L7742` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/300.js#L168-L170) · [Before (L7739-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/300.js#L7739-L7742)

```diff
-     function kr(rr, Lr) {
-       return function() {
-         return Cr(rr(...arguments), Lr)
-       }
+     function DU(UU) {
+       var oU;
+       return null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (486 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L4)

```diff
-   42911: (rr, Lr, tr) => {
+   56053: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L6-L9)

```diff
-       e: () => br,
-       h: () => ar,
-       k: () => Sr,
-       m: () => kr
+       d: () => DU
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L8-L9) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L11-L14)

```diff
-     var pr = tr(42702),
-       sr = tr(41029),
-       Kr = tr(42830),
-       Cr = tr(42746);
+     var qU = yU(43497),
+       RU = yU(56061);
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L16-L17` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L11-L13) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L16-L17)

```diff
-       get fn() {
-         return this._isDisposed
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = yU, this.AZU = [], this._maxBlockCapacity = oU || 64, this._selectionContent = new qU.d(1024), this._creationFunc = UU
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L26` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L15-L16) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L19-L26)

```diff
-       constructor(rr, Lr, tr) {
-         let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           kr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           Sr = arguments.length > 7 ? arguments[7] : void 0,
-           Rr = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, Cr.e)(), rr && rr.rM ? this._engine = rr.rM().zB() : this._engine = rr, this._updatable = tr, this._instanced = br, this._divisor = Sr || 1, this._label = Rr, Lr instanceof pr.b ? (this._data = null, this._buffer = Lr) … [truncated]
+       update(UU, oU, yU) {
+         RU.c._CreateBlocks(UU, oU, yU, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L28-L33` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L18-L21) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L28-L33)

```diff
-       createVertexBuffer(rr, Lr, tr, pr, sr) {
-         let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Cr = arguments.length > 6 ? arguments[6] : void 0;
-         const br = Kr ? Lr : Lr * Float32Array.BYTES_PER_ELEMENT,
-           Sr = pr ? Kr ? pr : pr * Float32Array.BYTES_PER_ELEMENT : this.byteStride;
-         return new kr(this._engine, this, rr, this._updatable, !0, Sr, void 0 === sr ? this._instanced : sr, br, tr, void 0, void 0, !0, this._divisor || Cr)
+       vVU(UU) {
+         for (let oU = 0; oU < this.blocks.length; oU++) {
+           this.blocks[oU].addEntry(UU)
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L35-L36` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L23-L26) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L35-L36)

```diff
-       isUpdatable() {
-         return this._updatable
+       B3(UU) {
+         for (let oU = 0; oU < this.blocks.length; oU++) {
+           this.blocks[oU].removeEntry(UU)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L38-L39` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L28-L33) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L38-L39)

```diff
-       getData() {
-         return this._data
+       select(UU, oU) {
+         this._selectionContent.reset();
+         for (let yU = 0; yU < this.blocks.length; yU++) {
+           this.blocks[yU].select(UU, this._selectionContent, oU)
+         }
+         return oU ? this._selectionContent.concat(this.AZU) : this._selectionContent.concatWithNoDuplicate(this.AZU), this._selectionContent
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L41-L42` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L35-L40) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L41-L42)

```diff
-       getBuffer() {
-         return this._buffer
+       intersects(UU, oU, yU) {
+         this._selectionContent.reset();
+         for (let qU = 0; qU < this.blocks.length; qU++) {
+           this.blocks[qU].intersects(UU, oU, this._selectionContent, yU)
+         }
+         return yU ? this._selectionContent.concat(this.AZU) : this._selectionContent.concatWithNoDuplicate(this.AZU), this._selectionContent
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L44-L45` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L42-L47) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L44-L45)

```diff
-       getStrideSize() {
-         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       intersectsRay(UU) {
+         this._selectionContent.reset();
+         for (let oU = 0; oU < this.blocks.length; oU++) {
+           this.blocks[oU].intersectsRay(UU, this._selectionContent)
+         }
+         return this._selectionContent.concatWithNoDuplicate(this.AZU), this._selectionContent
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L47-L49` → after: `L49-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L49-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L49-L65) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L47-L49)

```diff
-       create() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !rr && this._buffer || (rr = rr || this._data, rr && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, rr), this._data = rr) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(rr, this._label), this._data = rr … [truncated]
+     }
+     DU.CreationFuncForMeshes = (UU, oU) => {
+       const yU = UU.n_();
+       !UU.isBlocked && yU.boundingBox.intersectsMinMax(oU.rZU, oU.sZU) && oU.entries.push(UU)
+     }, DU.CreationFuncForSubMeshes = (UU, oU) => {
+       UU.n_().boundingBox.intersectsMinMax(oU.rZU, oU.sZU) && oU.entries.push(UU)
+     }
+   },
+   56061: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
+     });
+     var qU = yU(39975),
+       RU = yU(43682);
+     class DU {
+       constructor(UU, oU, yU, qU, RU, DU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L51-L57` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L67-L68) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L51-L57)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.Ky > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.Ky, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.Ky, void 0, this._label));
-           sr.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
-         }
+       get capacity() {
+         return this._capacity
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L59-L60` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L70-L71) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L59-L60)

```diff
-       update(rr) {
-         this.create(rr)
+       get rZU() {
+         return this._minPoint
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L62-L64` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L73-L74) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L62-L64)

```diff
-       updateDirectly(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, rr, pr ? Lr : Lr * Float32Array.BYTES_PER_ELEMENT, tr ? tr * this.byteStride : void 0), this._data = 0 === Lr && void 0 === tr ? rr : null)
+       get sZU() {
+         return this._maxPoint
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L66-L67` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L76-L80) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L66-L67)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       addEntry(UU) {
+         if (this.blocks)
+           for (let oU = 0; oU < this.blocks.length; oU++) {
+             this.blocks[oU].addEntry(UU)
+           } else this._creationFunc(UU, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L69-L70` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L82-L90) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L69-L70)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       removeEntry(UU) {
+         if (this.blocks) {
+           for (let oU = 0; oU < this.blocks.length; oU++) {
+             this.blocks[oU].removeEntry(UU)
+           }
+           return
+         }
+         const oU = this.entries.indexOf(UU);
+         oU > -1 && this.entries.splice(oU, 1)
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L72-L75` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L92-L96) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L72-L75)

```diff
-     }
-     class kr {
-       get fn() {
-         return this._isDisposed
+       addEntries(UU) {
+         for (let oU = 0; oU < UU.length; oU++) {
+           const yU = UU[oU];
+           this.addEntry(yU)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L77-L119` → after: `L98-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L98-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L98-L117) · [Before (L77-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L77-L119)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(rr) {
-         const Lr = 0 != rr;
-         this._instanceDivisor = rr, Lr !== this._instanced && (this._instanced = Lr, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const rr = this.getData();
-         return rr ? Array.isArray(rr) ? rr.length / (this.byteStride / 4) - this.byteOffset / 4 : (rr.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(rr, Lr, tr, pr, sr, Cr, Nr, yr, qr, Br) {
-         let ar, er = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           Zr = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           vr = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           wr = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
- ... (27 more removed lines; see GitHub link above)
+       select(UU, oU, yU) {
+         if (RU.e.IsInFrustum(this.HZU, UU)) {
+           if (this.blocks) {
+             for (let qU = 0; qU < this.blocks.length; qU++) {
+               this.blocks[qU].select(UU, oU, yU)
+             }
+             return
+           }
+           yU ? oU.concat(this.entries) : oU.concatWithNoDuplicate(this.entries)
+         }
+       }
+       intersects(UU, oU, yU, qU) {
+         if (RU.e.IntersectsSphere(this._minPoint, this._maxPoint, UU, oU)) {
+           if (this.blocks) {
+             for (let RU = 0; RU < this.blocks.length; RU++) {
+               this.blocks[RU].intersects(UU, oU, yU, qU)
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L122-L123` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L120-L129) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L122-L123)

```diff
-       _computeHashCode() {
-         this.hashCode = (kr._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       intersectsRay(UU, oU) {
+         if (UU.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let yU = 0; yU < this.blocks.length; yU++) {
+               this.blocks[yU].intersectsRay(UU, oU)
+             }
+             return
+           }
+           oU.concatWithNoDuplicate(this.entries)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L125-L126` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L131-L132) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L125-L126)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       createInnerBlocks() {
+         DU._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L128-L129` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L134-L144) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L128-L129)

```diff
-       getKind() {
-         return this._kind
+       static _CreateBlocks(UU, oU, yU, RU, VU, kU, MU, ZU) {
+         MU.blocks = new Array;
+         const nU = new qU.q((oU.x - UU.x) / 2, (oU.y - UU.y) / 2, (oU.z - UU.z) / 2);
+         for (let qU = 0; qU < 2; qU++)
+           for (let oU = 0; oU < 2; oU++)
+             for (let TU = 0; TU < 2; TU++) {
+               const hU = UU.add(nU.multiplyByFloats(qU, oU, TU)),
+                 PU = UU.add(nU.multiplyByFloats(qU + 1, oU + 1, TU + 1)),
+                 pU = new DU(hU, PU, RU, VU + 1, kU, ZU);
+               pU.addEntries(yU), MU.blocks.push(pU)
+             }
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L131-L132` → after: `L146-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L146-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L146-L161) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L131-L132)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+     }
+   },
+   56066: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => nU
+     });
+     var qU = yU(43476),
+       RU = yU(39975),
+       DU = yU(43809),
+       VU = yU(56001),
+       kU = yU(43553),
+       MU = yU(39996),
+       ZU = yU(56053);
+     class nU {
+       constructor(UU) {
+         this.name = kU.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new VU.x(RU.q.Zero(), new RU.q(1, 1, 1)), (UU = UU || MU.c.LastCreatedScene) && (this.kC = UU, this.kC.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.kC.getActiveSubMeshCandidat … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L135` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L163-L172) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L134-L135)

```diff
-       getData() {
-         return this._buffer.getData()
+       register() {
+         this.kC.onMeshRemovedObservable.add((UU => {
+           const oU = this.kC.selectionOctree;
+           if (void 0 !== oU && null !== oU) {
+             const yU = oU.AZU.indexOf(UU); - 1 !== yU && oU.AZU.splice(yU, 1)
+           }
+         })), this.kC.onMeshImportedObservable.add((UU => {
+           const oU = this.kC.selectionOctree;
+           void 0 !== oU && null !== oU && oU.vVU(UU)
+         }))
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L137-L139` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L174-L175) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L137-L139)

```diff
-       getFloatData(rr, Lr) {
-         const tr = this.getData();
-         return tr ? (0, Kr.o)(tr, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, rr, Lr) : null
+       getActiveMeshCandidates() {
+         return this.kC.tZU?.select(this.kC.frustumPlanes) || this.kC._getDefaultMeshCandidates()
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L141-L142` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L177-L181) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L141-L142)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       getActiveSubMeshCandidates(UU) {
+         if (UU._submeshesOctree && UU.useOctreeForRenderingSelection) {
+           return UU._submeshesOctree.select(this.kC.frustumPlanes)
+         }
+         return this.kC._getDefaultSubMeshCandidates(UU)
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L144-L145` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L183-L188) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L144-L145)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       getIntersectingSubMeshCandidates(UU, oU) {
+         if (UU._submeshesOctree && UU.useOctreeForPicking) {
+           VU.x.TransformToRef(oU, UU.getWorldMatrix(), this._tempRay);
+           return UU._submeshesOctree.intersectsRay(this._tempRay)
+         }
+         return this.kC._getDefaultSubMeshCandidates(UU)
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L147-L148` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L190-L195) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L147-L148)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, Kr.s)(this.type)
+       getCollidingSubMeshCandidates(UU, oU) {
+         if (UU._submeshesOctree && UU.useOctreeForCollisions) {
+           const yU = oU._velocityWorldLength + Math.max(oU._radius.x, oU._radius.y, oU._radius.z);
+           return UU._submeshesOctree.intersects(oU._basePointWorld, yU)
+         }
+         return this.kC._getDefaultSubMeshCandidates(UU)
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L150-L151` → after: `L197-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L197-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L197-L251) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L150-L151)

```diff
-       Msr() {
-         return this.byteOffset / (0, Kr.s)(this.type)
+       rebuild() {}
+       dispose() {}
+     }
+     let TU = !1;
+     TU || (TU = !0, qU.i.prototype.createOrUpdateSelectionOctree = function() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
+         oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
+         yU = this._getComponent(kU.e.NAME_OCTREE);
+       yU || (yU = new nU(this), this.KVU(yU)), this.tZU || (this.tZU = new ZU.d(ZU.d.CreationFuncForMeshes, UU, oU));
+       const qU = this.getWorldExtends();
+       return this.tZU.update(qU.min, qU.max, this.meshes), this.tZU
+     }, Object.defineProperty(qU.i.prototype, "selectionOctree", {
+       get: function() {
+         return this.tZU
+       },
+       enumerable: !0,
+ ... (39 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L153-L154` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L253-L254) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L153-L154)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Kr.s)(this.type) : this._size
+       clone() {
+         return new TU(this.origin.clone(), this.direction.clone(), this.length)
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L156-L157` → after: `L256-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L256-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L256-L271) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L156-L157)

```diff
-       getIsInstanced() {
-         return this._instanced
+       intersectsBoxMinMax(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const qU = TU._TmpVector3[0].KqU(UU.x - yU, UU.y - yU, UU.z - yU),
+           RU = TU._TmpVector3[1].KqU(oU.x + yU, oU.y + yU, oU.z + yU);
+         let DU, VU, kU, MU, ZU = 0,
+           nU = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < qU.x || this.origin.x > RU.x) return !1
+         } else if (DU = 1 / this.direction.x, VU = (qU.x - this.origin.x) * DU, kU = (RU.x - this.origin.x) * DU, kU === -1 / 0 && (kU = 1 / 0), VU > kU && (MU = VU, VU = kU, kU = MU), ZU = Math.max(VU, ZU), nU = Math.min(kU, nU), ZU > nU) return !1;
+         if (Math.abs(this.direction.y) < 1e-7) {
+           if (this.origin.y < qU.y || this.origin.y > RU.y) return !1
+         } else if (DU = 1 / this.direction.y, VU = (qU.y - this.origin.y) * DU, kU = (RU.y - this.origin.y) * DU, kU === -1 / 0 && (kU = 1 / 0), VU > kU && (MU = VU, VU = kU, kU = MU), ZU = Math.max(VU, ZU), nU = Math.min(kU, nU), ZU > nU) return !1;
+         if (Math.abs(this.direction.z) < 1e-7) {
+           if (this.origin.z < qU.z || this.origin.z > RU.z) return !1
+         } else if (DU = 1 / this.direction.z, VU = (qU.z - this.origin.z) * DU, kU = (RU.z - this.origin.z) * DU, kU === -1 / 0 && (kU = 1 / 0), VU > kU && (MU = VU, VU = kU, kU = MU), ZU = Math.max(VU, ZU), nU = Math.min(kU, nU), ZU > nU) return !1;
+         return !0
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L159-L160` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L273-L275) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L159-L160)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       intersectsBox(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.intersectsBoxMinMax(UU.minimum, UU.maximum, oU)
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L162-L163` → after: `L277-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L277-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L277-L316) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L162-L163)

```diff
-       create(rr) {
-         this._buffer.create(rr), this._alignBuffer()
+       intersectsSphere(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const yU = UU.center.x - this.origin.x,
+           qU = UU.center.y - this.origin.y,
+           RU = UU.center.z - this.origin.z,
+           DU = yU * yU + qU * qU + RU * RU,
+           VU = UU.radius + oU,
+           kU = VU * VU;
+         if (DU <= kU) return !0;
+         const MU = yU * this.direction.x + qU * this.direction.y + RU * this.direction.z;
+         if (MU < 0) return !1;
+         return DU - MU * MU <= kU
+       }
+       intersectsTriangle(UU, oU, yU) {
+         const qU = TU._TmpVector3[0],
+           DU = TU._TmpVector3[1],
+ ... (24 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L165-L166` → after: `L318-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L318-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L318-L335) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L165-L166)

```diff
-       update(rr) {
-         this._buffer.update(rr), this._alignBuffer()
+       intersectsAxis(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         switch (UU) {
+           case "y": {
+             const UU = (this.origin.y - oU) / this.direction.y;
+             return UU > 0 ? null : new RU.q(this.origin.x + this.direction.x * -UU, oU, this.origin.z + this.direction.z * -UU)
+           }
+           case "x": {
+             const UU = (this.origin.x - oU) / this.direction.x;
+             return UU > 0 ? null : new RU.q(oU, this.origin.y + this.direction.y * -UU, this.origin.z + this.direction.z * -UU)
+           }
+           case "z": {
+             const UU = (this.origin.z - oU) / this.direction.z;
+             return UU > 0 ? null : new RU.q(this.origin.x + this.direction.x * -UU, this.origin.y + this.direction.y * -UU, oU)
+           }
+           default:
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L168-L170` → after: `L337-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L337-L342) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L168-L170)

```diff
-       updateDirectly(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(rr, Lr, void 0, tr), this._alignBuffer()
+       ynU(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           DU = arguments.length > 4 ? arguments[4] : void 0,
+           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const kU = RU.l.Matrix[0];
+         return UU.getWorldMatrix().invertToRef(kU), this._tmpRay ? TU.TransformToRef(this, kU, this._tmpRay) : this._tmpRay = TU.Transform(this, kU), UU.intersects(this._tmpRay, oU, yU, qU, DU, VU)
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L172-L173` → after: `L344-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L344-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L344-L419) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L172-L173)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       intersectsMeshes(UU, oU, yU) {
+         yU ? yU.length = 0 : yU = [];
+         for (let qU = 0; qU < UU.length; qU++) {
+           const RU = this.ynU(UU[qU], oU);
+           RU.hit && yU.push(RU)
+         }
+         return yU.sort(this._comparePickingInfo), yU
+       }
+       _comparePickingInfo(UU, oU) {
+         return UU.distance < oU.distance ? -1 : UU.distance > oU.distance ? 1 : 0
+       }
+       intersectionSegment(UU, oU, yU) {
+         const qU = this.origin,
+           DU = RU.l.cp[0],
+           VU = RU.l.cp[1],
+           kU = RU.l.cp[2],
+ ... (60 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L175-L178` → after: `L421-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L421-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L421-L430) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L175-L178)

```diff
-       forEach(rr, Lr) {
-         (0, Kr.k)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, rr, this.normalized, ((rr, tr) => {
-           for (let pr = 0; pr < this._size; pr++) Lr(rr[pr], tr + pr)
-         }))
+       unprojectRayToRef(UU, oU, yU, qU, DU, VU, kU) {
+         const ZU = RU.l.Matrix[0];
+         DU.multiplyToRef(VU, ZU), ZU.multiplyToRef(kU, ZU), ZU.invert();
+         const nU = MU.c.LastCreatedEngine,
+           TU = RU.l.cp[0];
+         TU.x = UU / yU * 2 - 1, TU.y = -(oU / qU * 2 - 1), TU.z = nU?.tVU ? 1 : nU?.isNDCHalfZRange ? 0 : -1;
+         const hU = RU.l.cp[1].KqU(TU.x, TU.y, 1 - 1e-8),
+           PU = RU.l.cp[2],
+           pU = RU.l.cp[3];
+         RU.q.TransformCoordinatesToRef(TU, ZU, PU), RU.q.TransformCoordinatesToRef(hU, ZU, pU), this.origin.Av(PU), pU.subtractToRef(PU, this.direction), this.direction.normalize()
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L183-L205` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L434-L437) · [Before (L183-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L183-L205)

```diff
-     function Sr(rr) {
-       switch (rr) {
-         case kr.UVKind:
-         case kr.UV2Kind:
-         case kr.UV3Kind:
-         case kr.UV4Kind:
-         case kr.UV5Kind:
-         case kr.UV6Kind:
-           return 2;
-         case kr.NormalKind:
-         case kr.PositionKind:
-           return 3;
-         case kr.ColorKind:
-         case kr.ColorInstanceKind:
-         case kr.MatricesIndicesKind:
-         case kr.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function hU(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const VU = TU.Zero();
+       return PU(UU, oU, yU, qU, VU, RU, DU), VU
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L208-L209` → after: `L440-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L440-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L440-L454) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L208-L209)

```diff
-     function Rr(rr) {
-       return rr instanceof Int8Array ? kr.BYTE : rr instanceof Uint8Array ? kr.UNSIGNED_BYTE : rr instanceof Int16Array ? kr.SHORT : rr instanceof Uint16Array ? kr.UNSIGNED_SHORT : rr instanceof Int32Array ? kr.INT : rr instanceof Uint32Array ? kr.UNSIGNED_INT : kr.FLOAT
+     function PU(UU, oU, yU, qU, DU, VU) {
+       let kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const ZU = UU.Ep();
+       if (!VU && !(VU = UU.activeCamera) && !(VU = UU.cameraToUseForPointers)) return UU;
+       const nU = VU.viewport,
+         TU = ZU.getRenderHeight(),
+         {
+           x: hU,
+           y: PU,
+           width: pU,
+           height: mU
+         } = nU.toGlobal(ZU.getRenderWidth(), TU),
+         CU = 1 / ZU.getHardwareScalingLevel();
+       return oU = oU * CU - hU, yU = yU * CU - (TU - PU - mU), DU.update(oU, yU, pU, mU, qU || RU.e.IdentityReadOnly, kU ? RU.e.IdentityReadOnly : VU.getViewMatrix(), VU.getProjectionMatrix(), MU), UU
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L212-L213` → after: `L457-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L457-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L457-L476) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L212-L213)

```diff
-     function Nr(rr) {
-       return (0, Kr.s)(rr)
+     function pU(UU, oU, yU, qU) {
+       const RU = TU.Zero();
+       return mU(UU, oU, yU, RU, qU), RU
+     }
+ 
+     function mU(UU, oU, yU, qU, DU) {
+       if (!kU.d) return UU;
+       const VU = UU.Ep();
+       if (!DU && !(DU = UU.activeCamera) && !(DU = UU.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const MU = DU.viewport,
+         ZU = VU.getRenderHeight(),
+         {
+           x: nU,
+           y: TU,
+           width: hU,
+           height: PU
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L217-L219` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L480) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L217-L219)

```diff
-       (0, Kr.k)(rr, Lr, tr, pr, sr, Cr, br, ((rr, Lr) => {
-         for (let tr = 0; tr < pr; tr++) kr(rr[tr], Lr + tr)
-       }))
+       return wU(UU, yU, qU, oU(qU, yU.enableDistantPicking), RU, DU, VU, kU)
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L223` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L484-L485) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L223)

```diff
-       return (0, Kr.o)(rr, Lr, tr, pr, sr, Cr, br, kr)
+       const MU = oU.intersects(qU, RU, VU, DU, yU, kU);
+       return MU && MU.hit ? !RU && null != UU && MU.distance >= UU.distance ? null : MU : null
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L228-L229` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L488-L489) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L228-L229)

```diff
-     function ar() {
-       Br || (Br = !0, kr.DeduceStride = Sr, kr.GetDataType = Rr, kr.GetTypeByteLength = Nr, kr.ForEach = yr, kr.GetFloatData = qr)
+     function KU(UU, oU) {
+       return "InstancedLinesMesh" === UU || "LinesMesh" === UU ? oU.intersectionThreshold : 0
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L231-L241` → after: `L491-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L491-L501) · [Before (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L231-L241)

```diff
-   },
-   42702: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.Ky = 0, this.is32Bits = !1, this.uniqueId = pr._Counter++
+ 
+     function FU(UU) {
+       const oU = UU.getClassName();
+       if ("GreasedLineMesh" === oU) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const yU = UU.rawBoundingInfo;
+       return {
+         rawBoundingInfo: yU,
+         intersectionThreshold: yU ? KU(oU, UU) : 0
```

#### 44. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L244-L264` → after: `L504-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L504-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L504-L517) · [Before (L244-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L244-L264)

```diff
-     pr._Counter = 0
-   },
-   42903: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr
-     });
-     var pr = tr(39282),
-       sr = tr(42911);
-     class Kr {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || Lr && !this.pickedMesh.isVerticesDataPresent(sr.m.NormalKind)) return null;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function eU(UU, oU, yU, qU, RU) {
+       const DU = UU(yU, oU.enableDistantPicking);
+       return DU.intersectsSphere(qU.LZU, RU) && DU.intersectsBox(qU.boundingBox, RU) ? DU : null
+     }
+ 
+     function lU(UU, oU, yU, qU, DU, VU) {
+       let MU = null;
+       const ZU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         TU = UU.cameraToUseForPointers || UU.activeCamera,
+         hU = nU.internalPickerForMesh || CU,
+         PU = hU === CU;
+       for (let kU = 0; kU < UU.meshes.length; kU++) {
+         const nU = UU.meshes[kU];
```

#### 45. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L266-L270` → after: `L519-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L519-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L519-L544) · [Before (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L266-L270)

```diff
-           const rr = this.pickedMesh.getVerticesData(sr.m.NormalKind);
-           let Lr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId], Cr) : Cr.jtr(rr[3 * this.faceId * 3], rr[3 * this.faceId * 3 + 1], rr[3 * this.faceId * 3 + 2]),
-             Sr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 1], br) : br.jtr(rr[3 * (3 * this.faceId + 1)], rr[3 * (3 * this.faceId + 1) + 1], rr[3 * (3 * this.faceId + 1) + 2]),
-             Rr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 2], kr) : kr.jtr(rr[3 * (3 * this.faceId + 2)], rr[3 * (3 * this.faceId + 2) + 1], rr[3 * (3 * this.faceId + 2) + 2]);
-           Lr = Lr.scale(this.bu), Sr = Sr.scale(this.bv), Rr = Rr.scale(1 - this.bu - this.bv), tr = new pr.r(Lr.x + Sr.x + Rr.x, Lr.y + Sr.y + Rr.y, Lr.z + Sr.z + Rr.z)
+           if (!yU(nU, -1)) continue
+         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
+         const pU = ZU && nU.isWorldMatrixCameraDependent(),
+           mU = nU.computeWorldMatrix(pU, TU);
+         if (nU.hasThinInstances && nU.cRU) {
+           const UU = hU(MU, oU, nU, mU, !0, !0, VU);
+           if (UU) {
+             if (DU) return UU;
+             const {
+               rawBoundingInfo: kU,
+               intersectionThreshold: ZU
+             } = FU(nU), TU = nU._thinInstanceDataStorage.matrixData;
+             if (TU) {
+               const UU = RU.l.Matrix[0],
+                 pU = RU.l.Matrix[1],
+                 CU = Math.min(nU.cyU, TU.length >> 4);
+ ... (10 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L272-L278` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L546-L547) · [Before (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L272-L278)

```diff
-           const rr = this.pickedMesh.getVerticesData(sr.m.PositionKind),
-             Lr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId], Cr) : Cr.jtr(rr[3 * this.faceId * 3], rr[3 * this.faceId * 3 + 1], rr[3 * this.faceId * 3 + 2]),
-             Sr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 1], br) : br.jtr(rr[3 * (3 * this.faceId + 1)], rr[3 * (3 * this.faceId + 1) + 1], rr[3 * (3 * this.faceId + 1) + 2]),
-             Rr = Kr ? pr.r.FromArrayToRef(rr, 3 * Kr[3 * this.faceId + 2], kr) : kr.jtr(rr[3 * (3 * this.faceId + 2)], rr[3 * (3 * this.faceId + 2) + 1], rr[3 * (3 * this.faceId + 2) + 2]),
-             Nr = Lr.subtract(Sr),
-             yr = Rr.subtract(Sr);
-           tr = pr.r.Cross(Nr, yr)
+           const UU = hU(MU, oU, nU, mU, qU, DU, VU);
+           if (UU && (MU = UU, qU)) return MU
```

#### 47. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L280-L286` → after: `L549-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L549-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L549-L584) · [Before (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L280-L286)

```diff
-         const Sr = (rr, Lr) => {
-           if (-1 !== this.thinInstanceIndex) {
-             const tr = rr._thinInstanceDataStorage.matrixData,
-               sr = this.thinInstanceIndex << 4;
-             if (tr && tr.length > sr) {
-               const rr = pr.k.Matrix[0];
-               pr.c.FromArrayToRef(tr, sr, rr), pr.r.TransformNormalToRef(Lr, rr, Lr)
+       }
+       return MU || new kU.d
+     }
+ 
+     function sU(UU, oU, yU, qU) {
+       if (!kU.d) return null;
+       const DU = [],
+         VU = !!(UU.activeCameras && UU.activeCameras.length > 1 && UU.cameraToUseForPointers !== UU.activeCamera),
+         MU = UU.cameraToUseForPointers || UU.activeCamera,
+         ZU = nU.internalPickerForMesh || CU,
+         TU = ZU === CU;
+       for (let kU = 0; kU < UU.meshes.length; kU++) {
+         const nU = UU.meshes[kU];
+         if (yU) {
+           if (!yU(nU, -1)) continue
+         } else if (!nU.isEnabled() || !nU.isVisible || !nU.ZC) continue;
+ ... (20 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L289-L294` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L587-L589) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L289-L294)

```diff
-           let tr = rr.getWorldMatrix();
-           rr.nonUniformScaling && (pr.k.Matrix[0].gJ(tr), tr = pr.k.Matrix[0], tr.setTranslationFromFloats(0, 0, 0), tr.invert(), tr.transposeToRef(pr.k.Matrix[1]), tr = pr.k.Matrix[1]), pr.r.TransformNormalToRef(Lr, tr, Lr)
-         };
-         if (rr && Sr(this.pickedMesh, tr), this.ray) {
-           const Lr = pr.k.ra[0].gJ(tr);
-           rr || Sr(this.pickedMesh, Lr), pr.r.Dot(Lr, this.ray.direction) > 0 && tr.negateInPlace()
+         } else {
+           const UU = ZU(null, oU, nU, PU, !1, !1, qU);
+           UU && DU.push(UU)
```

#### 49. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L319-L326` → after: `L595-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L595-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L595-L639) · [Before (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L319-L326)

```diff
-     function Kr() {
-       sr || (sr = !0, pr.ThinEngine.prototype.updateDynamicIndexBuffer = function(rr, Lr) {
-         let tr;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(rr), tr = rr.is32Bits ? Lr instanceof Uint32Array ? Lr : new Uint32Array(Lr) : Lr instanceof Uint16Array ? Lr : new Uint16Array(Lr), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, tr, … [truncated]
-       }, pr.ThinEngine.prototype.updateDynamicVertexBuffer = function(rr, Lr, tr, pr) {
-         this.bindArrayBuffer(rr), void 0 === tr && (tr = 0);
-         const sr = Lr.byteLength || Lr.length;
-         void 0 === pr || pr >= sr && 0 === tr ? Lr instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, new Float32Array(Lr)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, Lr) : Lr instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, tr, new Floa … [truncated]
+     function rU(UU, oU, yU, qU, DU, VU) {
+       if (!kU.d) return null;
+       const MU = lU(UU, (qU => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null), UU._tempPickingRay)), qU, DU, !0);
+       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
+     }
+ 
+     function aU(UU, oU, yU, qU, DU, VU, kU) {
+       const MU = lU(UU, ((qU, RU) => (UU._tempPickingRay || (UU._tempPickingRay = TU.Zero()), PU(UU, oU, yU, qU, UU._tempPickingRay, VU || null, !1, RU), UU._tempPickingRay)), qU, DU, !1, kU);
+       return MU && (MU.ray = hU(UU, oU, yU, RU.e.Identity(), VU || null)), MU
+     }
+ 
+     function OU(UU, oU, yU, qU, DU) {
+       const VU = lU(UU, (yU => (UU._pickWithRayInverseMatrix || (UU._pickWithRayInverseMatrix = RU.e.Identity()), yU.invertToRef(UU._pickWithRayInverseMatrix), UU._cachedRayForTransform || (UU._cachedRayForTransform = TU.Zero()), TU.TransformToRef(oU, UU._pickWithRayInverseMatrix … [truncated]
+       return VU && (VU.ray = oU), VU
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L330` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L644) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L330)

```diff
-   42710: (rr, Lr, tr) => {
+   55996: (UU, oU, yU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L332` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L646) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L332)

```diff
-       e: () => pr
+       c: () => DU.x
```

#### 52. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L334-L367` → after: `L648-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L648-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L648-L671) · [Before (L334-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L334-L367)

```diff
-     class pr {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Lr = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Lr, !rr && (rr = Lr.createTexture(), !rr)) throw new Error("Unable to create webGL texture");
-         this.set(rr)
-       }
-       setUsage() {}
-       set(rr) {
-         this._webGLTexture = rr
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
- ... (18 more removed lines; see GitHub link above)
+     var qU = yU(43476),
+       RU = yU(43587),
+       DU = yU(56001);
+     let VU = !1;
+     VU || (VU = !0, (0, DU.d)(qU.i, RU.d), qU.i.prototype.createPickingRayToRef = function(UU, oU, yU, qU, RU) {
+       let VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, DU.l)(this, UU, oU, yU, qU, RU, VU, kU)
+     }, qU.i.prototype.createPickingRayInCameraSpace = function(UU, oU, yU) {
+       return (0, DU.j)(this, UU, oU, yU)
+     }, qU.i.prototype.createPickingRayInCameraSpaceToRef = function(UU, oU, yU, qU) {
+       return (0, DU.f)(this, UU, oU, yU, qU)
+     }, qU.i.prototype.pickWithBoundingInfo = function(UU, oU, yU, qU, RU) {
+       return (0, DU.r)(this, UU, oU, yU, qU, RU)
+     }, qU.i.prototype.OP = function(UU, oU, yU, qU, RU, VU) {
+       let kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L369` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L673) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L369)

```diff
-   42680: (rr, Lr, tr) => {
+   56005: (UU, oU, yU) => {
```

#### 54. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L371` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L675) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L371)

```diff
-       e: () => vr
+       d: () => nU
```

#### 55. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L373-L510` → after: `L677-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L677-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L677-L916) · [Before (L373-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L373-L510)

```diff
-     var pr = tr(39312),
-       sr = tr(42631),
-       Kr = tr(39303),
-       Cr = tr(41029),
-       br = tr(39301),
-       kr = tr(42683);
-     class Sr {
-       constructor() {
-         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, rr && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
- ... (122 more removed lines; see GitHub link above)
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(39975),
+       VU = yU(43633),
+       kU = yU(56012),
+       MU = yU(43595),
+       ZU = yU(40021);
+     let nU = (() => {
+         var UU;
+         let oU, yU, MU, ZU, nU, TU, hU, PU, pU = kU.e,
+           mU = [],
+           CU = [],
+           wU = [],
+           KU = [],
+           FU = [],
+           eU = [],
+ ... (224 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L512-L513` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L918-L919) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L512-L513)

```diff
-       get enabled() {
-         return this._enabled
+       getColorToRef(UU) {
+         this.color2 ? qU.e.LerpToRef(this.color1, this.color2, Math.random(), UU) : UU.Av(this.color1)
```

#### 57. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L515-L516` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L921-L924) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L515-L516)

```diff
-       set enabled(rr) {
-         this._enabled !== rr && (this._enabled = rr, this._isStencilTestDirty = !0)
+     }
+     class DU {
+       constructor(UU, oU) {
+         this.gradient = UU, this.color = oU
```

#### 58. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L518-L520` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L926-L929) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L518-L520)

```diff
-       constructor() {
-         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, rr && this.reset()
+     }
+     class VU {
+       constructor(UU, oU, yU) {
+         this.gradient = UU, this.factor1 = oU, this.factor2 = yU
```

#### 59. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L522-L523` → after: `L931-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L931-L932) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L522-L523)

```diff
-       reset() {
-         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
```

#### 60. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L525-L528` → after: `L934-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L934-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L934-L946) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L525-L528)

```diff
-       apply(rr) {
-         if (!rr) return;
-         const Lr = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
-         this.enabled = Lr ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = Lr ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = Lr ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = Lr ? this.stencilMaterial. … [truncated]
+     }
+     class kU {
+       static GetCurrentGradient(UU, oU, yU) {
+         if (oU[0].gradient > UU) return void yU(oU[0], oU[0], 1);
+         for (let RU = 0; RU < oU.length - 1; RU++) {
+           const qU = oU[RU],
+             DU = oU[RU + 1];
+           if (UU >= qU.gradient && UU <= DU.gradient) {
+             return void yU(qU, DU, (UU - qU.gradient) / (DU.gradient - qU.gradient))
+           }
+         }
+         const qU = oU.length - 1;
+         yU(oU[qU], oU[qU], 1)
```

#### 61. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L533` → after: `L959-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L959-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L959-L977) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L533)

```diff
-         this.reset()
+         this.direction1 = new qU.q(0, 1, 0), this.direction2 = new qU.q(0, 1, 0), this.minEmitBox = new qU.q(-.5, -.5, -.5), this.maxEmitBox = new qU.q(.5, .5, .5)
+       }
+       startDirectionFunction(UU, oU, yU, DU) {
+         const VU = (0, RU.RandomRange)(this.direction1.x, this.direction2.x),
+           kU = (0, RU.RandomRange)(this.direction1.y, this.direction2.y),
+           MU = (0, RU.RandomRange)(this.direction1.z, this.direction2.z);
+         if (DU) return oU.x = VU, oU.y = kU, void(oU.z = MU);
+         qU.q.TransformNormalFromFloatsToRef(VU, kU, MU, UU, oU)
+       }
+       startPositionFunction(UU, oU, yU, DU) {
+         const VU = (0, RU.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+           kU = (0, RU.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
+           MU = (0, RU.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
+         if (DU) return oU.x = VU, oU.y = kU, void(oU.z = MU);
+         qU.q.TransformCoordinatesFromFloatsToRef(VU, kU, MU, UU, oU)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L535-L536` → after: `L979-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L979-L980) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L535-L536)

```diff
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Nr.ALWAYS, this.opStencilFail = Nr.KEEP, this.opDepthFail = Nr.KEEP, this.opStencilDepthPass = Nr.REPLACE, this.backFunc = Nr.ALWAYS, this.backOpStencilFail = Nr.KEEP, this.backOpDepthF … [truncated]
+       applyToShader(UU) {
+         UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2), UU.setVector3("minEmitBox", this.minEmitBox), UU.setVector3("maxEmitBox", this.maxEmitBox)
```

#### 63. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L538-L539` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L982-L983) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L538-L539)

```diff
-       get stencilFunc() {
-         return this.func
+       buildUniformLayout(UU) {
+         UU.addUniform("direction1", 3), UU.addUniform("direction2", 3), UU.addUniform("minEmitBox", 3), UU.addUniform("maxEmitBox", 3)
```

#### 64. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L541-L542` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L985-L986) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L541-L542)

```diff
-       set stencilFunc(rr) {
-         this.func = rr
+       getEffectDefines() {
+         return "#define BOXEMITTER"
```

#### 65. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L544-L545` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L988-L989) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L544-L545)

```diff
-       get stencilBackFunc() {
-         return this.backFunc
+       getClassName() {
+         return "BoxParticleEmitter"
```

#### 66. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L547-L548` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L991-L993) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L547-L548)

```diff
-       set stencilBackFunc(rr) {
-         this.backFunc = rr
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU.minEmitBox = this.minEmitBox.LVU(), UU.maxEmitBox = this.maxEmitBox.LVU(), UU
```

#### 67. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L550-L551` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L995-L996) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L550-L551)

```diff
-       get stencilFuncRef() {
-         return this.funcRef
+       parse(UU) {
+         qU.q.FromArrayToRef(UU.direction1, 0, this.direction1), qU.q.FromArrayToRef(UU.direction2, 0, this.direction2), qU.q.FromArrayToRef(UU.minEmitBox, 0, this.minEmitBox), qU.q.FromArrayToRef(UU.maxEmitBox, 0, this.maxEmitBox)
```

#### 68. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L553-L554` → after: `L998-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L998-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L998-L1014) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L553-L554)

```diff
-       set stencilFuncRef(rr) {
-         this.funcRef = rr
+     }
+   },
+   41669: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+       e: () => VU
+     });
+     var qU = yU(39975),
+       RU = yU(40012),
+       DU = yU(41678);
+     class VU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+ ... (1 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L556-L557` → after: `L1016-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1016-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1016-L1020) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L556-L557)

```diff
-       get stencilFuncMask() {
-         return this.funcMask
+       startDirectionFunction(UU, oU, yU, DU, VU) {
+         yU.position.subtractToRef(UU.getTranslation(), this._tempVector), this._tempVector.normalize(), qU.q.TransformNormalToRef(this._tempVector, VU, this._tempVector);
+         const kU = (0, RU.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let MU = Math.atan2(this._tempVector.x, this._tempVector.z);
+         MU += (0, RU.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = kU, this._tempVector.x = Math.sin(MU), this._tempVector.z = Math.cos(MU), this._tempVector.normalize(), DU ? oU.Av(this._tempVector) : qU.q.TransformNormalFromFloatsToRef … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L559-L560` → after: `L1022-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1022-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1022-L1029) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L559-L560)

```diff
-       set stencilFuncMask(rr) {
-         this.funcMask = rr
+       startPositionFunction(UU, oU, yU, DU) {
+         const VU = (0, RU.RandomRange)(-this.height / 2, this.height / 2),
+           kU = (0, RU.RandomRange)(0, 2 * Math.PI),
+           MU = (0, RU.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
+           ZU = Math.sqrt(MU) * this.radius,
+           nU = ZU * Math.cos(kU),
+           TU = ZU * Math.sin(kU);
+         DU ? oU.KqU(nU, VU, TU) : qU.q.TransformCoordinatesFromFloatsToRef(nU, VU, TU, UU, oU)
```

#### 71. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L562-L563` → after: `L1031-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1031-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1031-L1033) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L562-L563)

```diff
-       get stencilOpStencilFail() {
-         return this.opStencilFail
+       clone() {
+         const UU = new VU(this.radius, this.directionRandomizer);
+         return DU.e.DeepCopy(this, UU), UU
```

#### 72. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L565-L566` → after: `L1035-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1035-L1036) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L565-L566)

```diff
-       set stencilOpStencilFail(rr) {
-         this.opStencilFail = rr
+       applyToShader(UU) {
+         UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
```

#### 73. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L568-L569` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1038-L1039) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L568-L569)

```diff
-       get stencilOpDepthFail() {
-         return this.opDepthFail
+       buildUniformLayout(UU) {
+         UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
```

#### 74. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L571-L572` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1041-L1042) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L571-L572)

```diff
-       set stencilOpDepthFail(rr) {
-         this.opDepthFail = rr
+       getEffectDefines() {
+         return "#define CYLINDEREMITTER"
```

#### 75. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L574-L575` → after: `L1044-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1044-L1045) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L574-L575)

```diff
-       get stencilOpStencilDepthPass() {
-         return this.opStencilDepthPass
+       getClassName() {
+         return "CylinderParticleEmitter"
```

#### 76. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L577-L578` → after: `L1047-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1047-L1049) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L577-L578)

```diff
-       set stencilOpStencilDepthPass(rr) {
-         this.opStencilDepthPass = rr
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.radius = this.radius, UU.height = this.height, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
```

#### 77. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L580-L581` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1051-L1052) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L580-L581)

```diff
-       get stencilBackOpStencilFail() {
-         return this.backOpStencilFail
+       parse(UU) {
+         this.radius = UU.radius, this.height = UU.height, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
```

#### 78. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L583-L584` → after: `L1054-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1054-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1054-L1062) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L583-L584)

```diff
-       set stencilBackOpStencilFail(rr) {
-         this.backOpStencilFail = rr
+     }
+     class kU extends VU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new qU.q(0, 1, 0),
+           DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new qU.q(0, 1, 0);
+         super(UU, oU, yU), this.direction1 = RU, this.direction2 = DU
```

#### 79. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L586-L587` → after: `L1064-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1064-L1068) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L586-L587)

```diff
-       get stencilBackOpDepthFail() {
-         return this.backOpDepthFail
+       startDirectionFunction(UU, oU, yU, DU) {
+         const VU = (0, RU.RandomRange)(this.direction1.x, this.direction2.x),
+           kU = (0, RU.RandomRange)(this.direction1.y, this.direction2.y),
+           MU = (0, RU.RandomRange)(this.direction1.z, this.direction2.z);
+         DU ? oU.KqU(VU, kU, MU) : qU.q.TransformNormalFromFloatsToRef(VU, kU, MU, UU, oU)
```

#### 80. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L589-L590` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1070-L1072) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L589-L590)

```diff
-       set stencilBackOpDepthFail(rr) {
-         this.backOpDepthFail = rr
+       clone() {
+         const UU = new kU(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
+         return DU.e.DeepCopy(this, UU), UU
```

#### 81. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L592-L593` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1074-L1075) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L592-L593)

```diff
-       get stencilBackOpStencilDepthPass() {
-         return this.backOpStencilDepthPass
+       applyToShader(UU) {
+         UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
```

#### 82. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L595-L596` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1077-L1078) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L595-L596)

```diff
-       set stencilBackOpStencilDepthPass(rr) {
-         this.backOpStencilDepthPass = rr
+       buildUniformLayout(UU) {
+         UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
```

#### 83. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L598-L599` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1080-L1081) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L598-L599)

```diff
-       get stencilMask() {
-         return this.mask
+       getEffectDefines() {
+         return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
```

#### 84. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L601-L602` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1083-L1084) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L601-L602)

```diff
-       set stencilMask(rr) {
-         this.mask = rr
+       getClassName() {
+         return "CylinderDirectedParticleEmitter"
```

#### 85. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L604-L605` → after: `L1086-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1086-L1088) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L604-L605)

```diff
-       get stencilTest() {
-         return this.enabled
+       serialize() {
+         const UU = super.serialize();
+         return UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
```

#### 86. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L607-L608` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1090-L1091) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L607-L608)

```diff
-       set stencilTest(rr) {
-         this.enabled = rr
+       parse(UU) {
+         super.parse(UU), qU.q.FromArrayToRef(UU.direction1, 0, this.direction1), qU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
```

#### 87. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L611-L632` → after: `L1094-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1094-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1094-L1109) · [Before (L611-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L611-L632)

```diff
-     Nr.ALWAYS = 519, Nr.KEEP = 7680, Nr.REPLACE = 7681;
-     var yr = tr(42686),
-       qr = tr(42666),
-       Br = tr(42611),
-       ar = tr(42648),
-       er = tr(42664);
- 
-     function Zr(rr, Lr) {
-       if (Lr) {
-         const {
-           requestAnimationFrame: tr
-         } = Lr;
-         if ("function" === typeof tr) return tr(rr)
-       }
-       if ((0, ar.n)()) {
-         const {
- ... (6 more removed lines; see GitHub link above)
+   },
+   56024: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => Xo
+     });
+     var qU = yU(41710),
+       RU = yU(40003),
+       DU = yU(39975),
+       VU = yU(43520),
+       kU = yU(56029),
+       MU = yU(39996),
+       ZU = yU(43653),
+       nU = yU(40088),
+       TU = yU(41715),
+       hU = yU(41678),
+       PU = yU(40012);
```

#### 88. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L634-L635` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1111-L1112) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L634-L635)

```diff
-       get frameId() {
-         return this._frameId
+       constructor() {
+         this.direction1 = new DU.q(0, 1, 0), this.direction2 = new DU.q(0, 1, 0)
```

#### 89. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L637-L638` → after: `L1114-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1114-L1118) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L637-L638)

```diff
-       get isWebGPU() {
-         return this._isWebGPU
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = (0, PU.RandomRange)(this.direction1.x, this.direction2.x),
+           VU = (0, PU.RandomRange)(this.direction1.y, this.direction2.y),
+           kU = (0, PU.RandomRange)(this.direction1.z, this.direction2.z);
+         qU ? oU.KqU(RU, VU, kU) : DU.q.TransformNormalFromFloatsToRef(RU, VU, kU, UU, oU)
```

#### 90. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L640-L641` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1120-L1121) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L640-L641)

```diff
-       _getShaderProcessor(rr) {
-         return this._shaderProcessor
+       startPositionFunction(UU, oU, yU, qU) {
+         qU ? oU.KqU(0, 0, 0) : DU.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, UU, oU)
```

#### 91. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L643-L644` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1123-L1125) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L643-L644)

```diff
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
+       clone() {
+         const UU = new pU;
+         return hU.e.DeepCopy(this, UU), UU
```

#### 92. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L646-L647` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1127-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1127-L1128) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L646-L647)

```diff
-       get shaderPlatformName() {
-         return this._shaderPlatformName
+       applyToShader(UU) {
+         UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
```

#### 93. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L649-L650` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1130-L1131) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L649-L650)

```diff
-       _clearEmptyResources() {
-         this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
+       buildUniformLayout(UU) {
+         UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
```

#### 94. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L652-L653` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1133-L1134) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L652-L653)

```diff
-       get GKr() {
-         return this._useReverseDepthBuffer
+       getEffectDefines() {
+         return "#define POINTEMITTER"
```

#### 95. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L655-L656` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1136-L1137) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L655-L656)

```diff
-       set GKr(rr) {
-         rr !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = rr, this._depthCullingState.depthFunc = rr ? 518 : 515)
+       getClassName() {
+         return "PointParticleEmitter"
```

#### 96. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L658-L659` → after: `L1139-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1139-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1139-L1141) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L658-L659)

```diff
-       setColorWrite(rr) {
-         rr !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = rr)
+       serialize() {
+         const UU = {};
+         return UU.type = this.getClassName(), UU.direction1 = this.direction1.LVU(), UU.direction2 = this.direction2.LVU(), UU
```

#### 97. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L661-L662` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1143-L1144) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L661-L662)

```diff
-       getColorWrite() {
-         return this._colorWrite
+       parse(UU) {
+         DU.q.FromArrayToRef(UU.direction1, 0, this.direction1), DU.q.FromArrayToRef(UU.direction2, 0, this.direction2)
```

#### 98. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L664-L665` → after: `L1146-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1146-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1146-L1182) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L664-L665)

```diff
-       get depthCullingState() {
-         return this._depthCullingState
+     }
+     class mU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.radius = UU, this.radiusRange = oU, this.directionRandomizer = yU
+       }
+       startDirectionFunction(UU, oU, yU, qU) {
+         const RU = yU.position.subtract(UU.getTranslation()).normalize(),
+           VU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           kU = (0, PU.RandomRange)(0, this.directionRandomizer),
+           MU = (0, PU.RandomRange)(0, this.directionRandomizer);
+         RU.x += VU, RU.y += kU, RU.z += MU, RU.normalize(), qU ? oU.Av(RU) : DU.q.TransformNormalFromFloatsToRef(RU.x, RU.y, RU.z, UU, oU)
+       }
+       startPositionFunction(UU, oU, yU, qU) {
+ ... (21 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L667-L668` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/301.js#L1184-L1185) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/301.js#L667-L668)

```diff
-       get alphaState() {
-         return this._alphaState
+       getClassName() {
+         return "HemisphericParticleEmitter"
```
