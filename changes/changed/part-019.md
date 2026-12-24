# Changed — Bundle Modifications Report (Part 019 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `19 / 84` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L123` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L148-L159) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L123)

```diff
-         secrets: GV
+         player: ui
+       } = ii;
+       const Ui = (0, Gi.usePlayerAchievements)((0, Gi.getPlayerAchievementsRequest)(ui));
+       return "loaded" === Ui.status && null !== Ui.response.achView && (0, Ii.l)(Ui.response.achView, !1) ? (0, vi.jsx)(Pi, {
+         view: Ui.response.achView
+       }) : null
+     }
+ 
+     function Pi(ii) {
+       var ui;
+       let {
+         view: Ui
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L128-L157` → after: `L164-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L164-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L164-L182) · [Before (L128-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L128-L157)

```diff
-       } = (0, IV.D)();
-       return (0, tV.jsxs)(XV.e, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, tV.jsx)(gV.d, {
-           className: "AchievementRowIcon",
-           scope: GV[0].scope,
-           id: GV[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, tV.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, tV.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === GV.length ? FV("achievements:secretCountOne") : FV("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Ri.H)();
+       if (!ei.b && 0 === Ui.achShowcase.length) return null;
+       const Si = (0, ei.l)(null !== (ui = Ui.achXp) && void 0 !== ui ? ui : 0);
+       return (0, vi.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [ei.b && (0, vi.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, li.Z)(Gi, Ii.code, Si),
+           style: {
+             color: (0, ei.i)(Si.level)
+           },
+           children: [(0, vi.jsx)(Wi.e, {
+             name: "trophy"
+           }), Gi("achievements:accountLevel", {
+             level: Si.level.toLocaleString(Ii.code)
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L161-L164` → after: `L186-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L186-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L186-L344) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L161-L164)

```diff
-     var pV = FV(41979);
-     const aV = 6;
- 
-     function BV(VV) {
+   },
+   42068: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getPlayerAchievementsRequest: () => Oi,
+       invalidatePlayerAchievements: () => Xi,
+       prefetchPlayerAchievements: () => ti,
+       usePlayerAchievements: () => Ti
+     });
+     var ei = Ui(80),
+       Ri = Ui(2240),
+       Wi = Ui.n(Ri),
+       mi = Ui(433),
+       li = Ui(458),
+       Gi = Ui(2396),
+       Ii = Ui(1996),
+       vi = Ui(2248),
+ ... (143 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L166-L170` → after: `L346-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L346-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L346-L490) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: FV,
-         inEventPanel: kV
-       } = VV;
-       const iV = function(VV) {
+       return ui || (null !== (Ui = ii.achXp) && void 0 !== Ui ? Ui : 0) > 0 || mi(ii)
+     }
+ 
+     function Gi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.g;
+       const mi = [],
+         li = [];
+       let Gi = 0;
+       for (const ei of ii) {
+         const ii = Ui.getDefinition(ei);
+         ii && Ui.givesClaimAt(ei, ui) && (Ui.isClaimableIn(ei, []) ? (mi.push(ei), Gi += (0, Ri.fb)(ii)) : li.push((0, Wi.k)(ei).scope))
+       }
+       if (0 === mi.length && 0 === li.length) return null;
+       const Ii = new Set(li);
+       return {
+         keys: mi,
+ ... (129 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L172-L259` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L492-L495) · [Before (L172-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L172-L259)

```diff
-           return null !== (GV = KV.e.getAchievementSetsForGame((0, fV.f)(VV, !0))[0]) && void 0 !== GV ? GV : null
-         }(FV),
-         lV = (0, pV.usePlayerAchievements)(iV && {
-           achScope: iV.scope
-         }),
-         IV = "loaded" === lV.status ? lV.response : null;
-       return iV && null !== (null === IV || void 0 === IV ? void 0 : IV.achView) && (0, yV.g)(null !== (GV = null === IV || void 0 === IV ? void 0 : IV.achReleasedScopes) && void 0 !== GV ? GV : yV.b.releasedSets, iV.scope) ? (0, tV.jsx)(mV, {
-         set: iV,
-         response: IV,
-         inEventPanel: kV
-       }) : null
-     }
- 
-     function mV(VV) {
-       let {
-         set: GV,
- ... (72 more removed lines; see GitHub link above)
+           return "string" === typeof ii && (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Wi.mb
+         }))),
+         Ui = mi.d.filter((ii => ui.has(ii)));
+       return [...new Set([...Ui, ...ui])].slice(0, vi)
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L262` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/294.js#L498) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/294.js#L262)

```diff
-   39427: (VV, GV, FV) => {
+   39455: (ii, ui, Ui) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [292, 295];
+ export const ids = [293, 295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   44539: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => LV
+   44344: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       GameAchievementsPanel: () => Vi,
+       default: () => ni
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L9-L11)

```diff
-     FV(44444);
-     var kV = FV(76),
-       iV = FV(1414),
+     Ui(42023);
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L13-L21` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L13-L35) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L13-L21)

```diff
-       fV = FV(1565),
-       KV = FV(1649),
-       yV = FV(41933),
-       IV = FV(44435),
-       dV = FV(41961),
-       XV = FV(44546),
-       MV = FV(1444);
- 
-     function LV() {
+       mi = Ui(1294),
+       li = Ui(42039),
+       Gi = Ui(44367),
+       Ii = Ui(1470),
+       vi = Ui(44350),
+       Si = Ui(1557),
+       Pi = Ui(1939),
+       Di = Ui(1845),
+       Zi = Ui(44376),
+       Xi = Ui(44399),
+       Qi = (Ui(44408), Ui(4729)),
+       zi = Ui(42034),
+       Yi = Ui(44410),
+       di = Ui(44418),
+       si = Ui(44433),
+       Oi = Ui(42056),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L24-L34` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L38-L50) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L24-L34)

```diff
-       } = (0, fV.D)();
-       return (0, MV.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: VV("achievements:unverifiedHint"),
-         children: VV("achievements:unverified")
-       })
-     }
- 
-     function jV(VV) {
-       let {
-         snapshot: GV
+       } = (0, Ii.H)(), Ri = (0, Oi.v)(ei, ui);
+       return null !== Ri && (0, ti.jsx)("span", {
+         className: Wi()("AchievementProgressNote", Ui),
+         title: ei("achievements:progressLimitDetail"),
+         children: Ri
+       })
+     }
+     var qi = Ui(44425);
+ 
+     function gi(ii) {
+       let {
+         view: ui,
+         context: Ui
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L39-L94` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L55-L57) · [Before (L39-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L39-L94)

```diff
-       } = (0, fV.D)(), iV = kV.code, KV = (0, XV.c)(GV);
-       return (0, MV.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, MV.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === KV.length ? FV("achievements:creatorGamesEmpty") : FV((0, dV.N)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), KV.map((VV => (0, MV.jsxs)("section", {
-           className: lV()("AchievementCreatorGame", {
-             Current: VV.current
-           }),
-           children: [(0, MV.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, MV.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: VV.name
-             }), (0, MV.jsx)(LV, {}), (0, MV.jsx)("span", {
- ... (40 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), mi = null === ui.unlockedAt, li = (0, Oi.n)(ei, ui), Gi = mi || ui.toClaim ? (0, Oi.S)(ei, Ri.code, ui.xp) : null, vi = Ui.rarities.get(ui.key), Pi = (0, di.g)(ei, Ri.code, ui, Date.now()), Zi = null === Ui.claims && ui.scope !== Qi.mb ? ei("achievements:cl … [truncated]
+         game: (0, Oi.B)(ei, ui.scope)
+       }) : ei("achievements:toClaimTag");
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L98` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L61) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L98)

```diff
-         className: lV()("AchievementRow", {
+         className: Wi()("AchievementRow", (0, Yi.g)(ui.difficulty), {
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L101` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L64) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L101)

```diff
-         children: [(0, MV.jsx)(yV.d, {
+         children: [(0, ti.jsx)(zi.c, {
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L105` → after: `L68-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L68-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L68-L138) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L105)

```diff
-           locked: iV
+           locked: mi,
+           hidden: ui.hidden
+         }), (0, ti.jsxs)("div", {
+           className: "AchievementRowBody",
+           children: [(0, ti.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, ti.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, Oi.I)(ei, ui), ui.tier && (0, ti.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, Oi.F)(ei, ui.tier),
+                 children: `${(0,qi.E)(ui.tier.index)}/${(0,qi.E)(ui.tier.count)}`
+               })]
+             }), null !== Gi && (0, ti.jsx)("span", {
+               className: "AchievementRowXp",
+               children: Gi
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L110-L121` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L143-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L143-L154) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L110-L121)

```diff
-             children: GV.title
-           }), (0, MV.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: GV.description
-           }), (0, MV.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [GV.progress && (0, MV.jsx)(IV.e, {
-               value: GV.progress.value,
-               target: GV.progress.target
-             }), null !== GV.unlockedAt && (0, MV.jsx)("span", {
-               children: FV("achievements:unlockedOn", {
-                 date: (0, dV.e)(kV.code, GV.unlockedAt)
+             children: 1 === ui.length ? Ui("achievements:secretCountOne") : Ui("achievements:secretCountMany", {
+               count: ui.length.toLocaleString(ei.code)
+             })
+           }), (0, qi.q)(ui).map((ii => {
+             let [ui, Ri] = ii;
+             return (0, ti.jsx)("span", {
+               className: "AchievementRowDescription",
+               children: 1 === Ri ? Ui("achievements:secretHint", {
+                 hint: ui
+               }) : Ui("achievements:secretHintShared", {
+                 hint: ui,
+                 count: Ri.toLocaleString(ei.code)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L123-L124` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L156-L157) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L123-L124)

```diff
-             })]
-           })]
+             }, ui)
+           }))]
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L128-L179` → after: `L161-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L161-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L161-L189) · [Before (L128-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L128-L179)

```diff
-   },
-   44450: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => KV
-     });
-     var kV = FV(4500),
-       iV = FV(1565),
-       lV = FV(41961),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       return `AchievementDifficulty-${VV}`
-     }
- 
-     function yV(VV) {
- ... (36 more removed lines; see GitHub link above)
+     var ki = Ui(42068);
+     const ji = 6;
+ 
+     function ni(ii) {
+       var ui;
+       let {
+         gameNameWithVariation: Ui,
+         inEventPanel: ei
+       } = ii;
+       const Ri = function(ii) {
+           var ui;
+           return null !== (ui = li.g.getAchievementSetsForGame((0, mi.e)(ii, !0))[0]) && void 0 !== ui ? ui : null
+         }(Ui),
+         Wi = (0, ki.usePlayerAchievements)(Ri && {
+           achScope: Ri.scope
+         }),
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L184-L190` → after: `L194-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L194-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L194-L217) · [Before (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L184-L190)

```diff
-       } = (0, lV.D)(), IV = KV("achievements:progress", {
-         value: GV.toLocaleString(yV.code),
-         target: FV.toLocaleString(yV.code)
-       });
-       return (0, fV.jsxs)("div", {
-         className: iV()("AchievementProgress", {
-           Compact: kV
+       } = (0, Ii.H)(), [Qi, zi] = (0, ei.useState)(!1), Yi = (0, ei.useMemo)((() => function(ii) {
+         var ui, Ui, ei, Ri, Wi, mi, li, Ii;
+         return (0, vi.e)({
+           hasRecord: null !== ii,
+           releasedScopes: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.achReleasedScopes) && void 0 !== ui ? ui : Gi.d.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (Ui = null === ii || void 0 === ii || null === (ei = ii.achOwnSet) || void 0 === ei ? void 0 : ei.achUnlocks) && void 0 !== Ui ? Ui : {},
+           claims: null !== (Ri = null === ii || void 0 === ii || null === (Wi = ii.achOwnSet) || void 0 === Wi ? void 0 : Wi.achClaims) && void 0 !== Ri ? Ri : {},
+           counters: null !== (mi = null === ii || void 0 === ii || null === (li = ii.achOwnSet) || void 0 === li ? void 0 : li.achCounters) && void 0 !== mi ? mi : {},
+           showcase: null !== (Ii = null === ii || void 0 === ii ? void 0 : ii.achView.achShowcase) && void 0 !== Ii ? Ii : [],
+           creatorGames: [],
+           creatorSet: null,
+           companions: {}
+         })
+       }(Ui)), [Ui]), di = (0, qi.t)(Yi, ui), si = di.filter((ii => !ii.hidden)), Oi = di.filter((ii => ii.hidden)), Ti = (0, qi.A)(Yi, ui), ki = {
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L192-L439` → after: `L219-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L219-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L219-L255) · [Before (L192-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L192-L439)

```diff
-         children: [(0, fV.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": FV,
-           "aria-valuenow": GV,
-           "aria-valuetext": IV,
-           children: (0, fV.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*GV/FV)}%`
-             }
-           })
-         }), (0, fV.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: IV
- ... (232 more removed lines; see GitHub link above)
+         children: (0, ti.jsxs)(Si.e, {
+           level: 3,
+           size: "medium",
+           surface: "panel",
+           className: "GameAchievementsPanelCard",
+           children: [(0, ti.jsxs)("div", {
+             className: "GameAchievementsPanelHeader",
+             children: [(0, ti.jsxs)("h2", {
+               className: "GameAchievementsPanelTitle",
+               children: [(0, ti.jsx)(Di.e, {
+                 name: "trophy"
+               }), mi("achievements:tab")]
+             }), null !== Ui && Ti.total > 0 && (0, ti.jsx)(Xi.d, {
+               value: Ti.unlocked,
+               target: Ti.total,
+               compact: !0
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L483-L596` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L259) · [Before (L483-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L483-L596)

```diff
-       },
-       isClaimable: VV => uV(VV, yV.achievementClientState.getSnapshot()),
-       show: rV
-     });
-     const WV = new class {
-       constructor(VV) {
-         this.options = VV, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
-       }
-       attach(VV) {
-         const GV = [VV.onUnlock((VV => {
-           this.push(VV)
-         })), VV.onBackfill((VV => {
-           this.pushBackfill(VV)
-         })), VV.onClaimed((VV => {
-           this.pushClaimed(VV)
-         })), VV.subscribe((() => {
- ... (98 more removed lines; see GitHub link above)
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L599-L779` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L262) · [Before (L599-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L599-L779)

```diff
-   44403: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       d: () => IV,
-       e: () => LV
-     });
-     var kV = FV(76),
-       iV = FV(44411);
- 
-     function lV(VV) {
-       let {
-         achRarities: GV
-       } = VV;
-       return new Map(Object.entries(GV).map((VV => {
-         let [GV, {
-           achPercent: FV,
- ... (165 more removed lines; see GitHub link above)
+   39455: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L784-L785` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/295.js#L267) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/295.js#L784-L785)

```diff
-   },
-   44444: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [293, 296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   39528: (VV, GV, FV) => {
+   44513: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L6-L7)

```diff
-       b: () => iV,
-       c: () => lV
+       c: () => Xi,
+       e: () => Di
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L9` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L9-L19) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L9)

```diff
-     var kV = FV(6291);
+     Ui(44408);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(42034),
+       Ii = Ui(44399),
+       vi = Ui(42056),
+       Si = Ui(44517),
+       Pi = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L12-L27` → after: `L22-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L22-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L22-L126) · [Before (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L12-L27)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const GV = new BroadcastChannel(kV.k);
-         GV.postMessage({
-           stored: VV
-         }), GV.close()
-       } catch {
-         return null
-       }
-       return VV
-     }
- 
-     function lV(VV) {
-       const GV = "object" === typeof VV && null !== VV ? VV.stored : null;
-       return "string" === typeof GV ? GV : null
+       const {
+         t: ii
+       } = (0, mi.H)();
+       return (0, Pi.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: ii("achievements:unverifiedHint"),
+         children: ii("achievements:unverified")
+       })
+     }
+ 
+     function Zi(ii) {
+       let {
+         snapshot: ui
+       } = ii;
+       const {
+         t: Ui,
+ ... (89 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L30` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L129) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L30)

```diff
-   39525: (VV, GV, FV) => {
+   44410: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L32-L33` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L131) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L32-L33)

```diff
-       b: () => fV,
-       c: () => iV,
+       e: () => Gi,
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L36-L46` → after: `L134-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L134-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L134-L162) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L36-L46)

```diff
-     var kV = FV(6291);
-     async function iV(VV, GV, FV) {
-       let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const lV = fV(await VV.getItem(kV.f, GV));
-       if (null === lV || iV()) return null;
-       const KV = await VV.getItem(kV.i, GV);
-       return iV() ? null : (await async function(VV) {
-         await Promise.all([VV.removeItem(kV.f), VV.removeItem(kV.i)])
-       }(VV).catch(FV), {
-         pack: lV,
-         source: "string" === typeof KV ? KV : null
+     var ei = Ui(4729),
+       Ri = Ui(1470),
+       Wi = Ui(42056),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       return `AchievementDifficulty-${ii}`
+     }
+ 
+     function Gi(ii) {
+       let {
+         difficulty: ui,
+         labelShown: Ui = !0
+       } = ii;
+       const {
+         t: Gi
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L62-L65` → after: `L166-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L166-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L166-L646) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L62-L65)

```diff
-   55267: (VV, GV, FV) => {
-     function kV(VV) {
-       return null === VV.gameSource ? "player" : "customGame"
-     }
+   44399: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         value: ui,
+         target: Ui,
+         compact: ei = !1
+       } = ii;
+       const {
+ ... (465 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L68-L70` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L649-L650) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L68-L70)

```diff
-       h: () => RV,
-       k: () => jV,
-       o: () => kV
+       f: () => Ii,
+       g: () => Di
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L72-L81` → after: `L652-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L652-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L652-L667) · [Before (L72-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L72-L81)

```diff
-     const iV = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function lV(VV) {
-       return "" === VV || "string" === typeof VV && iV.test(VV)
-     }
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV && ("earth" === VV.type || Object.entries(VV).every((VV => {
-         let [GV, FV] = VV;
-         return "type" === GV || lV(FV)
+     var ei = Ui(80),
+       Ri = Ui(44385);
+ 
+     function Wi(ii) {
+       let {
+         achRarities: ui
+       } = ii;
+       return new Map(Object.entries(ui).map((ii => {
+         let [ui, {
+           achPercent: Ui,
+           achTier: ei
+         }] = ii;
+         return [ui, {
+           percent: Ui,
+           tier: ei
+         }]
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L84-L160` → after: `L670-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L670-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L670-L728) · [Before (L84-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L84-L160)

```diff
-     const KV = /(?:src|image|image-set|cross-fade)\(/i,
-       yV = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       IV = /url\(/gi,
-       dV = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
-       XV = new Set([...dV.map((VV => new URL(VV).origin)), "https://fonts.gstatic.com"]),
-       MV = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
- 
-     function LV(VV) {
-       var GV, FV;
-       if (VV.includes("\\") || KV.test(VV)) return !0;
-       const kV = [...VV.matchAll(yV)];
-       return kV.length !== (null !== (GV = null === (FV = VV.match(IV)) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) || !kV.every((VV => {
-         var GV, FV, kV;
-         let {
-           groups: iV
-         } = VV;
- ... (61 more removed lines; see GitHub link above)
+     var mi = Ui(1996),
+       li = Ui(1399),
+       Gi = Ui(22);
+ 
+     function Ii() {
+       const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
+       return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
+         ui(Ri.achievementClientState.getSnapshot())
+       })))), []), ii
+     }
+     const vi = new class {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+ ... (43 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L163` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L731) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L163)

```diff
-   55270: (VV, GV, FV) => {
+   44531: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L167` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L735) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L167)

```diff
-       j: () => YV
+       i: () => Wi
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L251` → after: `L737-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L737-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L737-L793) · [Before (L169-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L169-L251)

```diff
-     var kV = FV(167),
-       iV = FV(3054),
-       lV = FV(6276),
-       fV = FV(6291),
-       KV = FV(39528),
-       yV = FV(39525),
-       IV = FV(55267),
-       dV = FV(44282),
-       XV = FV(44253),
-       MV = FV(8143);
-     const LV = {
-       pack: null,
-       gameSource: null
-     };
-     class jV {
-       constructor(VV) {
- ... (67 more removed lines; see GitHub link above)
+     const ei = 5e3;
+     let Ri = null;
+ 
+     function Wi(ii) {
+       Ri = {
+         key: ii,
+         atMs: performance.now()
+       }
+     }
+ 
+     function mi() {
+       return Ri && performance.now() - Ri.atMs < ei ? Ri.key : null
+     }
+ 
+     function li() {
+       Ri = null
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L253-L459` → after: `L795-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L795-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/296.js#L795-L832) · [Before (L253-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/296.js#L253-L459)

```diff
-         }(2e4);
-         try {
-           const VV = await Promise.race([GV.packKey(yV), jV.passed]);
-           if (null !== VV && this.onGamePack && this.state.gameSource === VV) return void KV();
-           if (null !== VV && VV === this.skippedKey) return void(this.jj || this.picks !== lV || this.usePlayerPack());
-           XV = null === VV ? null : await Promise.race([RV(yV, VV, GV), jV.passed])
-         } catch (YV) {
-           const VV = !this.jj && this.picks === lV && this.holdsOtherGamePack(yV);
-           this.host.warn(`the texture pack of ${yV} didn't load: ${VV?"the player's own shows":"the pack in play stays"}`, YV), VV && this.usePlayerPack(), KV(), LV = {
-             error: YV
-           }
-         } finally {
-           jV.clear()
-         }
-         if (null !== LV) return void(fV() || this.isUsingCustomGameTexturePack(yV) || !await this.retryAfterFailure(yV, LV.error) || fV() || await this.packForGame(VV, GV, void 0, iV));
-         if (fV()) return void KV();
- ... (191 more removed lines; see GitHub link above)
+         }));
+         Ui.push({
+           scope: Wi,
+           name: mi,
+           current: !0,
+           unlocked: Ri(ii, Wi),
+           total: li.length,
+           achievements: [...li.filter((ii => null !== ii.unlockedAt)), ...li.filter((ii => null === ii.unlockedAt))]
+         })
+       }
+       for (const ei of ii.creatorGames) ei.scope !== (null === ui || void 0 === ui ? void 0 : ui.game.scope) && Ui.push({
+         scope: ei.scope,
+         name: ei.name,
+         current: !1,
+         unlocked: Ri(ii, ei.scope),
+         total: null,
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L4-L9)

```diff
-   39537: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       packDisplayName: () => RV,
-       packModelMessage: () => eV,
-       packModelSummary: () => YV,
-       refusedPackModels: () => gV
+   39546: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       g: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L9-L13) · [Before (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L11-L39)

```diff
-     var kV = FV(6201),
-       iV = FV(6206);
-     const lV = "DRACO",
-       fV = 0,
-       KV = 1,
-       yV = 0,
-       IV = 1,
-       dV = 32768;
- 
-     function XV(VV) {
-       const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-       let FV = 0;
-       const kV = () => {
-           if (FV >= VV.byteLength) throw new RangeError("past the stream");
-           return VV[FV++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var ei = Ui(6574);
+ 
+     function Ri() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const ii = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L15-L18) · [Before (L41-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L41-L91)

```diff
-         for (let VV = 0; VV < lV.length; VV++)
-           if (kV() !== lV.charCodeAt(VV)) return null;
-         const GV = kV(),
-           MV = kV(),
-           LV = kV(),
-           jV = kV(),
-           RV = kV() | kV() << 8;
-         if (2 !== GV) return null;
-         0 !== (RV & dV) && function(VV, GV, FV) {
-           const kV = () => {
-               GV(FV())
-             },
-             iV = () => {
-               let FV = 1,
-                 iV = !0;
-               for (; FV > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const ui = new BroadcastChannel(ei.h);
+         ui.postMessage({
+           stored: ii
+         }), ui.close()
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L98-L100` → after: `L145-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L145-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L145-L292) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L98-L100)

```diff
-       var kV, iV;
-       if (null === (kV = null === (iV = VV.extensionsUsed) || void 0 === iV ? void 0 : iV.includes("KHR_draco_mesh_compression")) || void 0 === kV || !kV) return null;
-       for (const RV of null !== (lV = VV.meshes) && void 0 !== lV ? lV : []) {
+       const ei = Object.entries(Qi(ii) ? ii : {}),
+         Ri = ei.filter((ii => {
+           let [, Ui] = ii;
+           return !ui(Ui)
+         }));
+       if (Ri.length > 0) {
+         const ii = Ri.map((ii => {
+           let [ui] = ii;
+           return ui
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Ui} files that name another site: ${ii.join(", ")}`)
+       }
+       return Object.fromEntries(ei.filter((ii => {
+         let [, Ui] = ii;
+         return ui(Ui)
+       })))
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L102-L137` → after: `L294-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L294-L306) · [Before (L102-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L102-L137)

```diff
-         for (const kV of RV.primitives) {
-           var fV, KV, yV, IV, dV, MV;
-           const iV = null === (fV = kV.extensions) || void 0 === fV ? void 0 : fV.KHR_draco_mesh_compression;
-           if ("object" !== typeof iV || null === iV) continue;
-           const lV = null === (KV = VV.bufferViews) || void 0 === KV ? void 0 : KV[iV.bufferView];
-           if (null === GV || void 0 === lV) return LV;
-           const RV = null !== (yV = lV.byteOffset) && void 0 !== yV ? yV : 0,
-             eV = XV(GV.subarray(RV, RV + lV.byteLength));
-           if (null === eV && !FV) continue;
-           const gV = null !== (IV = VV.accessors) && void 0 !== IV ? IV : [],
-             YV = null === (dV = gV[kV.attributes.POSITION]) || void 0 === dV ? void 0 : dV.count,
-             wV = void 0 === kV.indices ? 0 : null === (MV = gV[kV.indices]) || void 0 === MV ? void 0 : MV.count;
-           if (null === eV || void 0 === YV || void 0 === wV || 3 * eV.faces !== wV || eV.vertices > YV) return LV;
-           if (FV && eV.minor < 2) return jV
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const ei = null === (Ui = this.confirmGamePack) || void 0 === Ui ? void 0 : Ui.failed;
+         if (void 0 === ei) return !1;
+         try {
+           return await ei(ii, ui)
+         } catch (ui) {
+           return this.host.warn(`the texture pack failure prompt of ${ii} failed: the pack is skipped`, ui), !1
+         }
+       }
+       async readPlayerPack() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== ii && this.ownAnnouncements.delete(ii)) return;
+         await this.ready;
+         const ui = this.ownChanges;
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L139-L146` → after: `L308-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L308-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L308-L413) · [Before (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L139-L146)

```diff
-         if (yV.startsWith("data:")) try {
-           const VV = new Uint8Array((0, iV.t)(yV));
-           if (GV = (0, kV.b)(VV), null === GV) {
-             const {
-               json: FV,
-               bin: kV
-             } = (0, iV.v)(VV);
-             GV = MV(FV, kV, lV)
+         try {
+           Ui = await this.host.store.getItem(mi.b, !0)
+         } catch (Ri) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Ri)
+         }
+         if (this.JD || this.ownChanges !== ui) return;
+         const ei = zi(Ui);
+         (0, Pi.g)(ei, this.playerPack) || (this.ownChanges++, this.setOwn(ei), this.onGamePack || this.change({
+           pack: ei,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L148-L161` → after: `L415-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/297.js#L415-L457) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/297.js#L148-L161)

```diff
-         } catch {
-           GV = "is not a binary glTF 2.0 file"
-         } else GV = "loads data from outside the file";
-         GV && (fV[KV] = GV, FV && console.warn(eV(VV, KV, GV)))
-       }
-       return fV
-     }
- 
-     function YV(VV, GV) {
-       const FV = Object.keys(GV);
-       if (0 === FV.length) return null;
-       if (1 === FV.length) return eV(VV, FV[0], GV[FV[0]]);
-       const kV = FV.map((VV => `"${VV}" ${GV[VV]}`)).join("; ");
-       return `Texture pack "${VV}": ${FV.length} models were not loaded (${kV}). The default models are used instead.`
+         }
+       }
+     }
+     async function Xi(ii, ui, Ui) {
+       const ei = (0, Gi.e)(await Ui.fetchPack(ui));
+       if (null !== ei) return {
+         pack: ei,
+         key: ui
+       };
+       const Ri = await Ui.packKey(ii);
+       if (null === Ri) return null;
+       const Wi = (0, Gi.e)(await Ui.fetchPack(Ri));
+       if (null === Wi) throw new Error(`no texture pack at ${Ri}`);
+       return {
+         pack: Wi,
+         key: Ri
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L5-L12` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L4-L18) · [Before (L5-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L5-L12)

```diff
-   42732: (VV, GV, FV) => {
-     function kV() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function iV(VV) {
-       return VV instanceof Uint8Array && (!kV() || !Buffer.isBuffer(VV))
-     }
+   39548: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       packDisplayName: () => Xi,
+       packModelMessage: () => Qi,
+       packModelSummary: () => Yi,
+       refusedPackModels: () => zi
+     });
+     var ei = Ui(6510),
+       Ri = Ui(6513);
+     const Wi = "DRACO",
+       mi = 0,
+       li = 1,
+       Gi = 0,
+       Ii = 1,
+       vi = 32768;
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L15-L35` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L21-L93) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L15-L35)

```diff
-       return VV instanceof ArrayBuffer
-     }
- 
-     function fV(VV) {
-       return !!kV() && Buffer.isBuffer(VV)
-     }
-     var KV = FV(42735).b,
-       yV = FV(42740).e,
-       IV = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     GV.b = function(VV) {
-       if (!iV(VV) && !lV(VV) && !fV(VV)) throw new TypeError(IV);
-       var GV = !1,
-         FV = !1;
-       iV(VV) ? GV = !0 : lV(VV) && (FV = !0, VV = new Uint8Array(VV));
-       var kV, KV, dV, XV = new yV(VV),
-         MV = XV.maxCompressedLength();
- ... (5 more removed lines; see GitHub link above)
+       const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
+       let Ui = 0;
+       const ei = () => {
+           if (Ui >= ii.byteLength) throw new RangeError("past the stream");
+           return ii[Ui++]
+         },
+         Ri = () => {
+           if (Ui + 4 > ii.byteLength) throw new RangeError("past the stream");
+           const ei = ui.getUint32(Ui, !0);
+           return Ui += 4, ei
+         },
+         Si = () => {
+           let ii = 0;
+           for (let ui = 0; ui < 35; ui += 7) {
+             const Ui = ei();
+             if (ii += (127 & Ui) * 2 ** ui, 0 === (128 & Ui)) return ii
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L52-L106` → after: `L98-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L98-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L98-L121) · [Before (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L52-L106)

```diff
-       return VV[GV] === VV[FV] && VV[GV + 1] === VV[FV + 1] && VV[GV + 2] === VV[FV + 2] && VV[GV + 3] === VV[FV + 3]
-     }
- 
-     function fV(VV, GV, FV, kV, iV) {
-       return FV <= 60 ? (kV[iV] = FV - 1 << 2, iV += 1) : FV < 256 ? (kV[iV] = 240, kV[iV + 1] = FV - 1, iV += 2) : (kV[iV] = 244, kV[iV + 1] = FV - 1 & 255, kV[iV + 2] = FV - 1 >>> 8, iV += 3),
-         function(VV, GV, FV, kV, iV) {
-           var lV;
-           for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
-         }(VV, GV, kV, iV, FV), iV + FV
-     }
- 
-     function KV(VV, GV, FV, kV) {
-       return kV < 12 && FV < 2048 ? (VV[GV] = 1 + (kV - 4 << 2) + (FV >>> 8 << 5), VV[GV + 1] = 255 & FV, GV + 2) : (VV[GV] = 2 + (kV - 1 << 2), VV[GV + 1] = 255 & FV, VV[GV + 2] = FV >>> 8, GV + 3)
-     }
- 
-     function yV(VV, GV, FV, kV) {
- ... (39 more removed lines; see GitHub link above)
+       var ei, Ri;
+       if (null === (ei = null === (Ri = ii.extensionsUsed) || void 0 === Ri ? void 0 : Ri.includes("KHR_draco_mesh_compression")) || void 0 === ei || !ei) return null;
+       for (const Xi of null !== (Wi = ii.meshes) && void 0 !== Wi ? Wi : []) {
+         var Wi;
+         for (const ei of Xi.primitives) {
+           var mi, li, Gi, Ii, vi, Pi;
+           const Ri = null === (mi = ei.extensions) || void 0 === mi ? void 0 : mi.KHR_draco_mesh_compression;
+           if ("object" !== typeof Ri || null === Ri) continue;
+           const Wi = null === (li = ii.bufferViews) || void 0 === li ? void 0 : li[Ri.bufferView];
+           if (null === ui || void 0 === Wi) return Di;
+           const Xi = null !== (Gi = Wi.byteOffset) && void 0 !== Gi ? Gi : 0,
+             Qi = Si(ui.subarray(Xi, Xi + Wi.byteLength));
+           if (null === Qi && !Ui) continue;
+           const zi = null !== (Ii = ii.accessors) && void 0 !== Ii ? Ii : [],
+             Yi = null === (vi = zi[ei.attributes.POSITION]) || void 0 === vi ? void 0 : vi.count,
+             di = void 0 === ei.indices ? 0 : null === (Pi = zi[ei.indices]) || void 0 === Pi ? void 0 : Pi.count;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L133` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L125) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L133)

```diff
-       for (lV = 0; lV < iV; lV++) FV[kV + lV] = VV[GV + lV]
+       return null !== (ui = ii.name) && void 0 !== ui ? ui : ii.fromFolderName || ii.id
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L136-L138` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L128-L129) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L136-L138)

```diff
-     function iV(VV, GV, FV, kV) {
-       var iV;
-       for (iV = 0; iV < kV; iV++) VV[GV + iV] = VV[GV - FV + iV]
+     function Qi(ii, ui, Ui) {
+       return `Texture pack "${ii}": model "${ui}" was not loaded because it ${Ui}. The default model is used instead.`
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L141-L1624` → after: `L132-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L132-L137) · [Before (L141-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L141-L1624)

```diff
-     function lV(VV) {
-       this.array = VV, this.pos = 0
-     }
-     lV.prototype.readUncompressedLength = function() {
-       for (var VV, GV, FV = 0, kV = 0; kV < 32 && this.pos < this.array.length;) {
-         if (VV = this.array[this.pos], this.pos += 1, (GV = 127 & VV) << kV >>> kV !== GV) return -1;
-         if (FV |= GV << kV, VV < 128) return FV;
-         kV += 7
-       }
-       return -1
-     }, lV.prototype.uncompressToBuffer = function(VV) {
-       for (var GV, lV, fV, KV, yV = this.array, IV = yV.length, dV = this.pos, XV = 0; dV < yV.length;)
-         if (GV = yV[dV], dV += 1, 0 === (3 & GV)) {
-           if ((lV = 1 + (GV >>> 2)) > 60) {
-             if (dV + 3 >= IV) return !1;
-             fV = lV - 60, lV = 1 + ((lV = yV[dV] + (yV[dV + 1] << 8) + (yV[dV + 2] << 16) + (yV[dV + 3] << 24)) & FV[fV]), dV += fV
- ... (1468 more removed lines; see GitHub link above)
+     function zi(ii, ui, Ui) {
+       let {
+         strictDraco: Wi = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const mi = {};
+       for (const [li, Gi] of Object.entries(ui)) {
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1626-L2336` → after: `L139-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L139-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L139-L146) · [Before (L1626-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L1626-L2336)

```diff
-         jV = iV < 3 ? fV[iV] / 1e3 : KV[yV] / 1e3;
-         return {
-           dataRate: Math.round((kV + 1) * jV / (16 * LV)),
-           substreams: [{
-             fscod: iV,
-             fscod2: yV,
-             bsid: MV,
-             bsmod: 0,
-             acmod: IV,
-             lfeon: XV,
-             numDepSub: 0,
-             chanLoc: 0
-           }]
-         }
-       },
-       kG = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
- ... (695 more removed lines; see GitHub link above)
+         if (Gi.startsWith("data:")) try {
+           const ii = new Uint8Array((0, Ri.n)(Gi));
+           if (ui = (0, ei.b)(ii), null === ui) {
+             const {
+               json: Ui,
+               bin: ei
+             } = (0, Ri.u)(ii);
+             ui = Pi(Ui, ei, Wi)
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2338-L2681` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L148-L151) · [Before (L2338-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L2338-L2681)

```diff
-           const GV = IV.profile,
-             FV = IV.level.toString().padStart(2, "0"),
-             fV = IV.tier ? "H" : "M",
-             KV = IV.bitDepth.toString().padStart(2, "0"),
-             yV = IV.monochrome ? "1" : "0",
-             dV = 100 * IV.chromaSubsamplingX + 10 * IV.chromaSubsamplingY + 1 * (IV.chromaSubsamplingX && IV.chromaSubsamplingY ? IV.chromaSamplePosition : 0);
-           let XV, LV, jV, eV;
-           (0, kV.n)(IV) ? (XV = IV.colourPrimaries, LV = IV.transferCharacteristics, jV = IV.matrixCoefficients, eV = IV.videoFullRangeFlag) : (XV = lV?.primaries ? iV.i[lV.primaries] : 1, LV = lV?.transfer ? iV.z[lV.transfer] : 1, jV = lV?.matrix ? iV.s[lV.matrix] : 1, eV = lV?. … [truncated]
-           let gV = `av01.${GV}.${FV}${fV}.${KV}`;
-           return gV += `.${yV}.${dV.toString().padStart(3,"0")}`, gV += `.${XV.toString().padStart(2,"0")}`, gV += `.${LV.toString().padStart(2,"0")}`, gV += `.${jV.toString().padStart(2,"0")}`, gV += `.${eV}`, gV.endsWith(RV) && (gV = gV.slice(0, -17)), gV
-         }
-         if ("prores" === GV) return dV ?? "apch";
-         throw null !== GV && (0, iV.L)(GV), new TypeError(`Unhandled codec '${GV}'.`)
-       },
-       qV = (VV, GV, FV) => {
-         if ("aac" === VV) return GV >= 2 && FV <= 24e3 ? "mp4a.40.29" : FV <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
- ... (328 more removed lines; see GitHub link above)
+         } catch {
+           ui = "is not a binary glTF 2.0 file"
+         } else ui = "loads data from outside the file";
+         ui && (mi[li] = ui, Ui && console.warn(Qi(ii, li, ui)))
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2684-L8303` → after: `L155-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L155-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/298.js#L155-L161) · [Before (L2684-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/298.js#L2684-L8303)

```diff
-     const LV = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       jV = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (5604 more removed lines; see GitHub link above)
+ 
+     function Yi(ii, ui) {
+       const Ui = Object.keys(ui);
+       if (0 === Ui.length) return null;
+       if (1 === Ui.length) return Qi(ii, Ui[0], ui[Ui[0]]);
+       const ei = Ui.map((ii => `"${ii}" ${ui[ii]}`)).join("; ");
+       return `Texture pack "${ii}": ${Ui.length} models were not loaded (${ei}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/299.js#L5) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/299.js#L4-L10)

```diff
-   43863: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => lV
-     });
-     var kV = FV(41449),
-       iV = FV.n(kV);
- 
+   42734: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12` → after: `L7-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L7-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/299.js#L7-L133) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/299.js#L12)

```diff
-       return iV()('/*! For license information please see replayMoments.worker.e50118d7.worker.js.LICENSE.txt */\n(()=>{var VV={9:(VV,GV,FV)=>{var kV=FV(13),iV=FV(34);VV.exports={Protocol:kV.Service,assemble:kV.assembleProtocol},iV.copyOwnProperties(kV,VV.exports)},13:(VV,GV,FV)= … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function Ri(ii) {
+       return ii instanceof Uint8Array && (!ei() || !Buffer.isBuffer(ii))
+     }
+ 
+     function Wi(ii) {
+       return ii instanceof ArrayBuffer
+     }
+ 
+     function mi(ii) {
+       return !!ei() && Buffer.isBuffer(ii)
+     }
+     var li = Ui(42741).c,
+       Gi = Ui(42747).c,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L15` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/299.js#L178) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/299.js#L15)

```diff
-   41449: VV => {
+   41539: ii => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   41451: (VV, GV, FV) => {
+   43845: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/300.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/300.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => lV,
-       reportCappedWasmFailure: () => yV,
-       reportUncappedWasmFailure: () => KV,
-       reportWasmCrash: () => iV,
-       reportWasmFailure: () => fV
+       default: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/300.js#L8-L9) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/300.js#L12)

```diff
-     var kV = FV(2461);
+     var ei = Ui(41539),
+       Ri = Ui.n(ei);
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/300.js#L11-L12) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/300.js#L14-L15)

```diff
-     function iV(VV) {
-       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
+     function Wi() {
+       return Ri()('/*! For license information please see replayMoments.worker.d74a9bb6.worker.js.LICENSE.txt */\n(()=>{var ii={4:(ii,ui,Ui)=>{var ei=Ui(13),Ri=Ui(29);ii.exports={Protocol:ei.Service,assemble:ei.assembleProtocol},Ri.copyOwnProperties(ei,ii.exports)},13:(ii,ui,Ui)= … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L17-L34` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/300.js#L14-L36) · [Before (L17-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/300.js#L17-L34)

```diff
-     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
- 
-     function fV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
-         context: iV
-       })
-     }
- 
-     function KV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
-         context: iV
-       })
-     }
- 
-     function yV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
- ... (2 more removed lines; see GitHub link above)
+   },
+   41539: ii => {
+     ii.exports = function(ii, ui, Ui, ei) {
+       var Ri = self || window;
+       try {
+         try {
+           var Wi;
+           try {
+             Wi = new Ri.Blob([ii])
+           } catch (Ii) {
+             (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
+           }
+           var mi = Ri.URL || Ri.webkitURL,
+             li = mi.createObjectURL(Wi),
+             Gi = new Ri[ui](li, Ui);
+           return mi.revokeObjectURL(li), Gi
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/301.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/301.js#L4-L7)

```diff
-   44330: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       f: () => fV
+   41544: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       CAPPED_COUNTS_VISIT_CAP: () => Wi,
+       reportCappedWasmFailure: () => Gi,
+       reportUncappedWasmFailure: () => li,
+       reportWasmCrash: () => Ri,
+       reportWasmFailure: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L10` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/301.js#L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/301.js#L9-L10)

```diff
-     var kV = FV(2657);
-     let iV = !1;
+     var ei = Ui(2396);
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L12-L13` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/301.js#L14-L22) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/301.js#L12-L13)

```diff
-     function lV() {
-       iV = !0
+     function Ri(ii) {
+       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     }
+     const Wi = ei.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function mi(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
+         context: Ri
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L16-L30` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/301.js#L25-L28) · [Before (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/301.js#L16-L30)

```diff
-     function fV() {
-       iV && (iV = !1, (0, kV.c)())
-     }
-   },
-   42131: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV,
-       h: () => fV,
-       i: () => KV
-     });
-     let kV = !1;
-     const iV = [];
- 
-     function lV() {
-       return kV
+     function li(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
+         context: Ri
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L33-L358` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/301.js#L31-L33) · [Before (L33-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/301.js#L33-L358)

```diff
-     function fV(VV) {
-       if (kV === VV) return !1;
-       kV = VV;
-       for (const GV of iV) GV();
-       return !0
-     }
- 
-     function KV(VV) {
-       iV.push(VV)
-     }
-   },
-   44326: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV,
-       g: () => lV,
-       j: () => KV
- ... (310 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui, Ri) {
+       (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
+         context: Ri
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L4-L13)

```diff
-   41535: (VV, GV, FV) => {
-     function kV(VV, GV, FV) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
-       const kV = document.createElement("canvas");
-       return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
-     }
- 
-     function iV(VV, GV) {
-       return VV.getContext("2d", GV)
-     }
+   44318: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L15-L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L6-L7) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L15-L21)

```diff
-       b: () => iV,
-       d: () => kV
-     })
-   },
-   41796: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV
+       d: () => Wi,
+       g: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L23-L26` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L9-L10) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L23-L26)

```diff
-     const kV = 1 << 20,
-       iV = 1 << 21,
-       lV = 1024,
-       fV = 2048;
+     var ei = Ui(2622);
+     let Ri = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L28-L32` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L12-L17) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L28-L32)

```diff
-     function KV(VV, GV, FV) {
-       const KV = VV + kV,
-         yV = GV + lV,
-         IV = FV + kV;
-       return KV < 0 || KV >= iV || IV < 0 || IV >= iV || yV < 0 || yV >= fV ? -1 : (KV * iV + IV) * fV + yV
+     function Wi() {
+       Ri = !0
+     }
+ 
+     function mi() {
+       Ri && (Ri = !1, (0, ei.d)())
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L35` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L20) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L35)

```diff
-   41788: (VV, GV, FV) => {
+   42232: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L39-L44` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L24) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L39-L44)

```diff
-       j: () => iV,
-       l: () => lV,
-       o: () => dV,
-       r: () => IV,
-       t: () => yV,
-       u: () => KV
+       k: () => li
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L46-L49` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L26-L27) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L46-L49)

```diff
-     FV(5841);
-     FV(41796);
- 
-     function kV(VV) {}
+     let ei = !1;
+     const Ri = [];
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L51-L53` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L29-L31) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L51-L53)

```diff
-     function iV(VV) {}
- 
-     function lV(VV) {}
+     function Wi() {
+       return ei
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L55` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L33-L38) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L55)

```diff
-     function fV(VV) {}
+     function mi(ii) {
+       if (ei === ii) return !1;
+       ei = ii;
+       for (const ui of Ri) ui();
+       return !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L57` → after: `L40-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L40-L65) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L57)

```diff
-     function KV(VV) {}
+     function li(ii) {
+       Ri.push(ii)
+     }
+   },
+   44311: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi,
+       d: () => Wi,
+       g: () => li
+     });
+     var ei = Ui(43919),
+       Ri = Ui(41913);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L59` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L67-L98) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L59)

```diff
-     function yV(VV, GV, FV) {}
+     function Wi(ii) {
+       if (ii.queries.drawCensus() < ei.Db.BYTES) return null;
+       const ui = ii.memoryData(ii.scratch(), ei.Db.BYTES, 4, "the draw census");
+       return null === ui ? null : {
+         terrainOpaque: ei.Db.terrainOpaque(ui, 0),
+         terrainTransparent: ei.Db.terrainTransparent(ui, 0),
+         terrainPack: ei.Db.terrainPack(ui, 0),
+         earthSky: ei.Db.earthSky(ui, 0),
+         skyMeshes: ei.Db.skyMeshes(ui, 0),
+         regular: ei.Db.regular(ui, 0),
+         thin: ei.Db.thin(ui, 0),
+         line: ei.Db.line(ui, 0),
+         text: ei.Db.text(ui, 0),
+         particles: ei.Db.particles(ui, 0),
+         terrainParts: ei.Db.terrainParts(ui, 0),
+         terrainCompiling: ei.Db.terrainCompiling(ui, 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L61` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L100-L113) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L61)

```diff
-     function IV(VV) {}
+     function mi(ii) {
+       const {
+         terrainOpaque: ui,
+         terrainTransparent: Ui,
+         earthSky: ei,
+         skyMeshes: Ri,
+         regular: Wi,
+         thin: mi,
+         line: li,
+         text: Gi,
+         particles: Ii
+       } = ii;
+       return ui + Ui + ei + Ri + Wi + mi + li + Gi + Ii
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L63` → after: `L115-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L115-L149) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L63)

```diff
-     function dV(VV) {}
+     function li() {
+       const ii = (0, Ri.k)();
+       return !0 === (null === ii || void 0 === ii ? void 0 : ii.isCoreRunning) ? function(ii) {
+         const ui = Wi(ii);
+         if (null === ui) return [];
+         const {
+           terrainOpaque: Ui,
+           terrainTransparent: ei,
+           terrainPack: Ri,
+           earthSky: li,
+           skyMeshes: Gi,
+           regular: Ii,
+           thin: vi,
+           line: Si,
+           text: Pi,
+           particles: Di
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L65` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L151) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L65)

```diff
-   41773: (VV, GV, FV) => {
+   44288: (ii, ui, Ui) => {
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L83` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L153-L155) · [Before (L67-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L67-L83)

```diff
-       b: () => OV,
-       e: () => eV,
-       g: () => bV,
-       k: () => BV,
-       o: () => sV,
-       q: () => CV,
-       r: () => UV,
-       v: () => oV,
-       z: () => YV,
-       A: () => wV,
-       C: () => aV,
-       D: () => PV,
-       G: () => AV,
-       J: () => ZV,
-       K: () => zV,
-       N: () => JV,
- ... (1 more removed lines; see GitHub link above)
+       c: () => Xi,
+       f: () => Di,
+       j: () => Zi
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L85-L183` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L157-L165) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L85-L183)

```diff
-     var kV = FV(7861),
-       iV = FV(41782),
-       lV = (FV(41788), FV(15));
-     class fV {
-       constructor(VV, GV) {
-         this.memory = VV, this.access = GV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new lV.p(0), this.f32 = new lV.i(0), this.u8 = new lV.e(0), this.dataView = new lV.l(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, lV.S)(this.memory()), this.u32 = new lV.p(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new lV.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new lV.e(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, lV.S)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     var ei = Ui(2624),
+       Ri = Ui(13197),
+       Wi = Ui(1605),
+       mi = Ui(41913),
+       li = Ui(43943),
+       Gi = Ui(43950),
+       Ii = Ui(43964);
+     const vi = new Wi.b;
+     let Si = !1;
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L186-L189` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L168-L169) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L186-L189)

```diff
-       if (0 === VV) return KV;
-       const GV = new lV.e(kV.hc);
-       for (let FV = 0; FV < kV.hc; FV++) GV[FV] = VV >>> 8 * FV & 255;
-       return GV
+       const ui = (0, mi.k)();
+       return null !== ui && +ii === ui.api.localId
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L191-L208` → after: `L171-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L171-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L171-L182) · [Before (L191-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L191-L208)

```diff
-     class IV {
-       constructor(VV, GV) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new fV(GV, {
-           ptr: () => VV.vL(),
-           capacity: () => VV.E_(),
-           reserve: GV => VV.VVV(GV)
-         }), this.net = new fV(GV, {
-           ptr: () => VV.Q_(),
-           capacity: () => VV.h_(),
-           reserve: GV => VV.GVV(GV)
-         }), this.worker = new fV(GV, {
-           ptr: () => VV.JVV(),
-           capacity: () => VV.UVV(),
-           reserve: GV => VV.FVV(GV)
-         }), this.cmd = new fV(GV, {
-           ptr: () => VV.B5(),
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Di() {
+       Si || (Si = !0, (0, Ii.l)(li.n, (ii => {
+         var ui, Ui;
+         const ei = (0, Gi.h)(li.n, ii);
+         if (!(0, Gi.e)(ei)) return;
+         const Wi = ei;
+         (0, Ri.d)(Wi.tU, Pi) && Zi(Wi.TU, {
+           icon: Wi.hU,
+           level: Wi.rU,
+           displayName: null !== (ui = Wi.qU) && void 0 !== ui ? ui : null,
+           durationMs: null !== (Ui = Wi.gU) && void 0 !== Ui ? Ui : null
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L210-L213` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L184-L193) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L210-L213)

```diff
-       }
-       reset(VV, GV, FV) {
-         this.input.consume(VV), this.worker.consume(GV), this.cmd.consume(FV)
-       }
+       })), (0, Ii.l)(li.O, (ii => {
+         const ui = (0, Gi.h)(li.O, ii);
+         if (!(0, Gi.e)(ui)) return;
+         const Ui = ui;
+         (0, Ri.d)(Ui.tU, Pi) && ei.c.remove(Ui.TU)
+       })), (0, Ii.f)((() => {
+         ei.c.clear()
+       })), (0, Ri.j)((() => {
+         ei.c.clear()
+       })))
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L252` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L197-L198) · [Before (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L241-L252)

```diff
-       VV.forEachWorkerOut(((FV, iV, lV) => {
-         if ((0, kV.ue)(FV)) try {
-           var fV;
-           null === (fV = GV.worldgen) || void 0 === fV || fV.take(FV, lV)
-         } catch (yV) {
-           VV.crash(AV, yV)
-         } else try {
-           var KV;
-           null === (KV = GV.mesh) || void 0 === KV || KV.take(FV, iV, lV)
-         } catch (yV) {
-           VV.crash(UV, yV)
-         }
+       ei.c.update(ii, ui), vi.forEach((ui => {
+         ui(ii)
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L255-L263` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L201-L203) · [Before (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L255-L263)

```diff
-     const EV = 1048576;
- 
-     function uV(VV, GV) {
-       let FV = !1;
-       const kV = () => {
-         FV = !1, GV()
-       };
-       return () => {
-         !FV && VV.cursor >= EV && (FV = !0, queueMicrotask(kV))
+     const Xi = {
+       localEffectUpdated: {
+         watch: ii => vi.add(ii)
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L266-L283` → after: `L206-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L206-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L206-L217) · [Before (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L266-L283)

```diff
-     const rV = new Set([gV, YV, AV, UV]);
- 
-     function ZV(VV) {
-       return DV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, iV.m)(VV.error) : !rV.has(VV.site) && VV.error instanceof Error
-     }
-     const WV = "events",
-       vV = [],
-       SV = "debugLog",
-       PV = "terrainTextures",
-       HV = "setShaderPack",
-       nV = "sunShadowTextures",
-       xV = "joinWarm",
-       sV = {
-         Home: 0,
-         Play: 1,
-         Joined: 2
- ... (2 more removed lines; see GitHub link above)
+   },
+   44291: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi
+     });
+     var ei = Ui(8128),
+       Ri = Ui(8120),
+       Wi = Ui(43952),
+       mi = Ui(43964);
+     const li = new Set(ei.db),
+       Gi = ei.db.map((ii => (new TextEncoder).encode(ii))),
+       Ii = new Map;
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L286-L438` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L220-L228) · [Before (L286-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L286-L438)

```diff
-       const {
-         site: FV,
-         error: iV,
-         header: lV
-       } = VV, fV = lV ? (0, kV.pe)(lV.lastError) : "noFrame", KV = `CORE-${FV===gV?fV:FV}`, yV = null === iV || void 0 === iV ? "" : ` ${(0,XV.f)(iV)}`, IV = {
-         site: FV,
-         wasmBuild: GV.wasm,
-         clientVersion: GV.client
-       };
-       return lV && (IV.status = String(lV.status), IV.lastError = fV, IV.lastErrorCode = String(lV.lastError), IV.lastErrorDetail = String(lV.lastErrorDetail), IV.errorCount = String(lV.errorCount), IV.frameIndex = String(lV.frameIndex), IV.tickIndex = String(lV.tickIndex)), {
-         code: KV,
-         message: `core ${FV}, last error ${fV};${yV}`,
-         details: IV
-       }
-     }
-     class bV {
- ... (137 more removed lines; see GitHub link above)
+       var Ui;
+       return null === (Ui = Ii.get(ii)) || void 0 === Ui ? void 0 : Ui[ui]
+     }(0, mi.l)(ei.Dc.NewOtherEntitySettings, (ii => {
+       ii.payloadKind === Ri.Jc.Msgpack && Gi.some((ui => function(ii, ui) {
+         const Ui = ui[0];
+         for (let ei = ii.indexOf(Ui); - 1 !== ei && ei + ui.length <= ii.length; ei = ii.indexOf(Ui, ei + 1)) {
+           let Ui = 1;
+           for (; Ui < ui.length && ii[ei + Ui] === ui[Ui];) Ui++;
+           if (Ui === ui.length) return !0
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L440-L447` → after: `L230-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L230-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L230-L239) · [Before (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L440-L447)

```diff
-         for (const lV of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var FV, kV;
-             null === (FV = (kV = this.handlers).onEnvEvent) || void 0 === FV || FV.call(kV, lV)
-           } catch (iV) {
-             return this.crashOn(pV, iV), !1
-           }
+         return !1
+       }(ii.payload, ui))) && function(ii) {
+         if (null === ii || "object" !== typeof ii || null === ii.settings || "object" !== typeof ii.settings) return;
+         const ui = String(ii.eId),
+           Ui = ii.settings;
+         let ei = Ii.get(ui);
+         for (const Ri in Ui) {
+           if (!li.has(Ri)) continue;
+           const ii = Ui[Ri];
+           null === ii || void 0 === ii ? ei && delete ei[Ri] : (ei ??= {}, ei[Ri] = ii)
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L449-L480` → after: `L241-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L241-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L241-L280) · [Before (L449-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L449-L480)

```diff
-         return !this.stopped
-       }
-       setEventWalker(VV) {
-         this.eventWalker = VV
-       }
-       get afterWalkMs() {
-         var VV;
-         return null !== (VV = this.frameEvents.afterWalkMs) && void 0 !== VV ? VV : 0
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: VV
-         } = this.rings;
-         try {
-           const GV = this.unsentUiPrefs;
- ... (16 more removed lines; see GitHub link above)
+         ei && Ii.set(ui, ei)
+       }((0, Wi.c)(ii.payload))
+     })), (0, mi.f)((() => {
+       Ii.clear()
+     }))
+   },
+   44279: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi,
+       f: () => Gi,
+       i: () => vi
+     });
+     var ei = Ui(2618),
+       Ri = Ui(1605),
+       Wi = Ui(43943),
+       mi = Ui(43950),
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L486-L598` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L283-L284) · [Before (L486-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L486-L598)

```diff
-         return !0
-       }
-       setHoldDraws(VV) {
-         this.drawsHeld = VV
-       }
-       setUiPrefs(VV) {
-         this.unsentUiPrefs = {
-           ...VV
-         }
-       }
-       setEnvPrefs(VV) {
-         this.unsentEnvPrefs = {
-           ...VV
-         }
-       }
-       setLookPrefs(VV) {
- ... (97 more removed lines; see GitHub link above)
+         for (const ei of ii.aR) {
+           const ii = this.members.get(ei);
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L600-L756` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L286-L289) · [Before (L600-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L600-L756)

```diff
-           null === (iV = kV.Y_) || void 0 === iV || iV.call(kV, VV, GV, FV)
-         }))
-       }
-       firstViewTerrainCodes() {
-         return this.callCore(xV, null, (VV => {
-           var GV, FV;
-           return null !== (GV = null === (FV = VV.q_) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
-         }))
-       }
-       takeHeldRows() {
-         return this.callCore(YV, [], (VV => {
-           var GV, FV;
-           return null !== (GV = null === (FV = VV.BVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
-         }))
-       }
-       sunShadowWantedTextures() {
- ... (141 more removed lines; see GitHub link above)
+           if (ii) this.members.delete(ei), ui.removed.push({
+             playerId: ei,
+             name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
+           })
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L760-L842` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L293-L294) · [Before (L760-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L760-L842)

```diff
-       takeSends(VV) {
-         this.atSendsStop = !0;
-         try {
-           VV()
-         } catch (GV) {
-           this.crashOn(mV, GV)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(VV) {
-         this.forEachOut(tV, "net-out", kV.Bb.NetOutPtr, kV.Bb.NetOutLen, kV.ic, 0, ((GV, FV, iV, lV) => {
-           const fV = (0, kV.Ce)(FV);
-           fV === kV.jc.Frame ? VV((0, kV.ye)(FV), iV) : this.crash(tV, `net-out record at ${lV} is kind ${fV}, not a frame`)
-         }))
- ... (67 more removed lines; see GitHub link above)
+       has(ii) {
+         return this.members.has(ii)
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L844-L845` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L296-L297) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L844-L845)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       ids() {
+         return [...this.members.keys()]
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L847-L855` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L299) · [Before (L847-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L847-L855)

```diff
-       readLoadCounts(VV) {
-         const GV = this.loadCountWords();
-         return null !== GV && (VV.chunksReceived = GV[kV.Wb.ChunksReceived], VV.chunksCancelled = this.headerView()[kV.Bb.ChunksCancelled], VV.chunksStored = GV[kV.Wb.ChunksStored], VV.jobsSent = GV[kV.Wb.JobsSent], VV.jobsDone = GV[kV.Wb.JobsDone], VV.jobsInFlight = GV[kV.Wb.Job … [truncated]
-       }
-       readWorldgenCounts(VV) {
-         const GV = this.loadCountWords();
-         return null !== GV && (VV.results = GV[kV.Wb.WorldgenResults], VV.workerMs = GV[kV.Wb.WorldgenWorkerMs], VV.tX = GV[kV.Wb.WorldgenKept], VV.replaced = GV[kV.Wb.WorldgenReplaced], !0)
-       }
-       readViewQueuedPrograms() {
+       getName(ii) {
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L857-L858` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L301) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L857-L858)

```diff
-         const FV = null !== (VV = null === (GV = this.loadCountWords()) || void 0 === GV ? void 0 : GV[kV.Wb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
-         return 0 === FV ? null : FV - 1
+         return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L860-L862` → after: `L303-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L303-L305) · [Before (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L860-L862)

```diff
-       readFirstViewWait(VV, GV) {
-         const FV = this.loadCountWords();
-         return null === FV ? null : [FV[kV.Wb.FirstViewLinkMs], FV[kV.Wb.FirstViewTerrainMs], FV[kV.Wb.FirstViewHeldMs], FV[kV.Wb.FirstViewOtherMs], FV[kV.Wb.FirstViewGaps], FV[kV.Wb.FirstViewGapMs], VV, GV]
+       getSettings(ii) {
+         var ui;
+         return null === (ui = this.members.get(ii)) || void 0 === ui ? void 0 : ui.settings
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L864-L869` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L307-L309) · [Before (L864-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L864-L869)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const VV = this.core.bL();
-         if (0 === VV) return null;
-         const GV = this.memory().buffer;
-         return GV !== this.loadCountsBuffer && (this.loadCountsBuffer = GV, this.loadCounts = new Uint32Array(GV, VV, kV.Tb)), this.loadCounts
+       getSetting(ii, ui) {
+         var Ui;
+         return null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.settings[ui]
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L871-L873` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L311-L312) · [Before (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L871-L873)

```diff
-       headerView() {
-         const VV = this.memory().buffer;
-         return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.J_(), kV.xb)), this.header
+       clear() {
+         this.members.clear()
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L877` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L389) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L877)

```diff
-   41802: (VV, GV, FV) => {
+   44303: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L879-L880` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L391-L394) · [Before (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L879-L880)

```diff
-       c: () => fV,
-       g: () => lV
+       d: () => ki,
+       h: () => Qi,
+       l: () => Hi,
+       o: () => Ei
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L882-L883` → after: `L396-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L396-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L396-L406) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L882-L883)

```diff
-     var kV = FV(7670);
-     let iV = null;
+     var ei = Ui(1545),
+       Ri = Ui(442),
+       Wi = Ui(121),
+       mi = Ui(8128),
+       li = Ui(43919),
+       Gi = Ui(43937),
+       Ii = Ui(41913),
+       vi = Ui(44291),
+       Si = Ui(44279),
+       Pi = Ui(43950),
+       Di = Ui(43964);
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L886-L892` → after: `L409-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L409-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L409-L425) · [Before (L886-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L886-L892)

```diff
-       iV = {
-         scanned: !1
-       };
-       try {
-         return VV()
-       } finally {
-         iV = null
+       let {
+         deadEId: ui,
+         killerEId: Ui,
+         killerLifeformType: ei,
+         withItem: Ri,
+         killstreak: Wi
+       } = ii;
+       return {
+         killer: si({
+           eId: Ui,
+           lifeformType: ei
+         }),
+         victim: si({
+           eId: ui
+         }),
+         withItem: Ri,
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L896-L900` → after: `L429-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L429-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L429-L440) · [Before (L896-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L896-L900)

```diff
-     function fV() {
-       const VV = iV;
-       if (null === VV) return (0, kV.d)();
-       const GV = (0, kV.d)(!VV.scanned);
-       return VV.scanned = !0, GV
+     function Xi(ii) {
+       let {
+         killer: ui,
+         victim: Ui,
+         withItem: ei
+       } = ii;
+       return {
+         killer: si(ui),
+         victim: si(Ui),
+         withItem: ei,
+         killstreak: 0
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L902-L910` → after: `L442-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L442-L444) · [Before (L902-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L902-L910)

```diff
-   },
-   41919: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => kV
-     });
-     const kV = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+ 
+     function Qi(ii) {
+       qi && ri((() => "killed" === ii.kind ? Zi(ii.body) : Xi(ii.body)))
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L912-L920` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L446-L447) · [Before (L912-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L912-L920)

```diff
-   },
-   41866: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => lV,
-       k: () => fV
-     });
-     var kV = FV(5888),
-       iV = FV(5880);
+     const zi = "#2727f1",
+       Yi = "#912c2c";
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L923-L925` → after: `L450-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L450-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L450-L463) · [Before (L923-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L923-L925)

```diff
-       if (void 0 === VV.builtIn) return function(VV, GV) {
-         const FV = VV.filter((VV => (0, kV.s)([VV], GV))),
-           iV = VV => FV.some((GV => GV[VV]));
+       var Ui;
+       return Si.f.has(ii) ? null === (Ui = Si.f.getSettings(ii)) || void 0 === Ui ? void 0 : Ui[ui] : (0, vi.e)(ii, ui)
+     }
+ 
+     function si(ii) {
+       var ui, Ui, mi, li, vi;
+       let {
+         eId: Pi,
+         name: Di,
+         colour: Zi,
+         lifeformType: Xi
+       } = ii;
+       if (void 0 === Pi || null === Pi || "" === Pi) {
+         const ii = Di || null;
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L927-L929` → after: `L465-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L465-L470) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L927-L929)

```diff
-           sceneDepth: iV("sceneDepth"),
-           sunShadow: iV("sunShadow"),
-           airShadow: iV("airShadow")
+           id: null,
+           shownName: ii,
+           lifeformType: null === ii && null !== Xi && void 0 !== Xi ? Xi : null,
+           colour: Zi || null,
+           local: !1,
+           realName: null
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L931` → after: `L472-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L472-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L472-L483) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L931)

```diff
-       }(VV.variants, GV);
+       }
+       const Qi = String(Pi),
+         si = null === (ui = (0, Ii.k)()) || void 0 === ui ? void 0 : ui.api,
+         Oi = void 0 !== si && String(si.localId) === Qi,
+         ti = null !== (Ui = Si.f.getName(Qi)) && void 0 !== Ui ? Ui : null,
+         Ti = null !== (mi = di(Qi, "hideNameSeed")) && void 0 !== mi ? mi : null;
+       let qi = null === ti ? null : (0, ei.e)(ti, !Wi.featureFlags.canSeeRealPlayerNames, Ti) || null,
+         gi = null;
+       if (null === qi && void 0 !== si) {
+         const ii = si.getEntityType(Qi);
+         "Player" !== ii && (qi = (0, Gi.j)(si, +Qi) || null), gi = Ri.f.includes(ii) ? ii : null
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L933-L935` → after: `L485-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L485-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L485-L490) · [Before (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L933-L935)

```diff
-         sceneDepth: (0, iV.h)(GV) && iV.e[VV.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         id: Qi,
+         shownName: qi,
+         lifeformType: null === qi && null !== (li = null !== (vi = gi) && void 0 !== vi ? vi : Xi) && void 0 !== li ? li : null,
+         colour: Zi || di(Qi, "killfeedColour") || (Oi ? zi : Yi),
+         local: Oi,
+         realName: ti
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L939-L942` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L499-L500) · [Before (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L939-L942)

```diff
-     function fV(VV, GV) {
-       return GV && function(VV) {
-         return KV.test(VV)
-       }(VV) ? `${VV}_spot` : VV
+     function ri(ii) {
+       null === Ti ? (ti.length === Oi && ti.shift(), ti.push(ii)) : Ti(ii())
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L946-L950` → after: `L503-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L503-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L503-L512) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L946-L950)

```diff
-     function yV(VV) {
-       if (void 0 === VV.builtIn) return "compiled";
-       const GV = VV.plantless ? "builtin_plantless" : "builtin",
-         FV = (0, iV.g)(VV.builtIn);
-       return 0 === FV ? GV : `${GV}_levers${FV}`
+     function ki() {
+       gi || (gi = !0, (0, Di.l)(mi.Dc.PlayerKilled, (ii => {
+         const ui = (0, Pi.l)(ii);
+         (0, Pi.e)(ui) && ri((() => Zi(ui)))
+       })), (0, Di.l)(mi.Dc.CustomKillfeed, (ii => {
+         const ui = (0, Pi.l)(ii);
+         (0, Pi.e)(ui) && (0, Pi.e)(ui.killer) && (0, Pi.e)(ui.victim) && ri((() => Xi(ui)))
+       })), (0, Di.f)((() => {
+         ti = []
+       })))
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L953` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L554) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L953)

```diff
-   41463: (VV, GV, FV) => {
+   41550: (ii, ui, Ui) => {
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L957` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L557-L558) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L957)

```diff
-       f: () => IV
+       h: () => Ri,
+       k: () => Wi
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L959-L960` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L560-L561) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L959-L960)

```diff
-     var kV = FV(15);
-     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     const ei = 1024,
+       Ri = 1024 * ei;
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L963-L965` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L564) · [Before (L963-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L963-L965)

```diff
-       if (VV instanceof WebAssembly.RuntimeError) return !0;
-       const GV = VV instanceof Error ? VV.stack : void 0;
-       return "string" === typeof GV && iV.test(GV)
+       return (ii / Ri).toFixed(1)
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L967` → after: `L566-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L566-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L566-L579) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L967)

```diff
-     const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+   },
+   44294: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li,
+       e: () => Ri,
+       f: () => mi
+     });
+     var ei = Ui(44098);
+     const Ri = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let Wi = 0;
```

#### 53. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L969-L978` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L581-L582) · [Before (L969-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L969-L978)

```diff
-     function KV(VV) {
-       var GV;
-       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
-       if (!("detached" in FV)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, kV.eb)(null === (GV = (0, kV._)(FV, "detached")) || void 0 === GV ? void 0 : GV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     function mi() {
+       Wi++
```

#### 54. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L980-L992` → after: `L584-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L584-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/302.js#L584-L629) · [Before (L980-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/302.js#L980-L992)

```diff
-     const yV = 500;
- 
-     function IV(VV) {
-       let GV = "[object Object]";
-       try {
-         GV = String(VV)
-       } catch {}
-       if ("[object Object]" !== GV) return GV;
-       try {
-         var FV, kV;
-         return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
-       } catch {
-         return GV
+     class li {
+       constructor() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Wi;
+         this.menus = ii, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = ii()
+       }
+       blurred(ii) {
+         this.blurAtMs = ii
+       }
+       focused(ii) {
+         this.focusAtMs = ii
+       }
+       lockChanged(ii, ui, Ui) {
+         this.lockLostAtMs = !ii && ui ? Ui : -1, ii && (this.menusSeen = this.menus())
+       }
+       shown(ii) {
+         this.lastShowMs = ii, this.menusSeen = this.menus()
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L10` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/303.js#L4-L21) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/303.js#L4-L10)

```diff
-   41476: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       ITEM_FILES_WITHOUT_SPRITE: () => KV,
-       ITEM_SPRITES: () => lV,
-       ITEM_SPRITES_WITHOUT_FILE: () => fV,
-       ITEM_SPRITE_RUNS: () => iV,
-       MAX_SPRITE_ITEM_ID: () => kV
+   41638: (ii, ui, Ui) => {
+     function ei(ii, ui, Ui) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ii, ui).getContext("2d", Ui);
+       const ei = document.createElement("canvas");
+       return ei.width = ii, ei.height = ui, ei.getContext("2d", Ui)
+     }
+ 
+     function Ri(ii, ui) {
+       return ii.getContext("2d", ui)
+     }
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => ei
+     })
+   },
+   41896: (ii, ui, Ui) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L12-L16` → after: `L23-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L23-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/303.js#L23-L998) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/303.js#L12-L16)

```diff
-     const kV = 14758,
-       iV = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       lV = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       fV = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       KV = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     const ei = 1 << 20,
+       Ri = 1 << 21,
+       Wi = 1024,
+       mi = 2048;
+ 
+     function li(ii, ui, Ui) {
+       const li = ii + ei,
+         Gi = ui + Wi,
+         Ii = Ui + ei;
+       return li < 0 || li >= Ri || Ii < 0 || Ii >= Ri || Gi < 0 || Gi >= mi ? -1 : (li * Ri + Ii) * mi + Gi
+     }
+   },
+   41891: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei,
+       g: () => mi,
+ ... (960 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   41519: (VV, GV, FV) => {
+   41578: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/304.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/304.js#L6)

```diff
-       rasterNametag: () => fV
+       ITEM_FILES_WITHOUT_SPRITE: () => li,
+       ITEM_SPRITES: () => Wi,
+       ITEM_SPRITES_WITHOUT_FILE: () => mi,
+       ITEM_SPRITE_RUNS: () => Ri,
+       MAX_SPRITE_ITEM_ID: () => ei
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L211` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/304.js#L12-L16) · [Before (L8-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/304.js#L8-L211)

```diff
-     var kV = FV(41527),
-       iV = FV(41531),
-       lV = FV(41602);
-     async function fV(VV) {
-       var GV;
-       await lV.i.load();
-       const FV = {
-           name: VV.name,
-           info: null,
-           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
-           ranks: VV.ranks,
-           effects: [],
-           health: null,
-           By: null,
-           hideNameSeed: null,
-           player: !VV.isYou && void 0 === VV.relation
- ... (188 more removed lines; see GitHub link above)
+     const ei = 14758,
+       Ri = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Wi = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       mi = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       li = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L4-L7)

```diff
-   44253: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV,
-       d: () => lV
+   41618: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rasterNametag: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L10` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L8-L55) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L9-L10)

```diff
-     var kV = FV(3054),
-       iV = FV(167);
+     var ei = Ui(41621),
+       Ri = Ui(41629),
+       Wi = Ui(41715);
+     async function mi(ii) {
+       var ui;
+       await Wi.g.load();
+       const Ui = {
+           name: ii.name,
+           info: null,
+           colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
+           ranks: ii.ranks,
+           effects: [],
+           health: null,
+           jv: null,
+           hideNameSeed: null,
+           player: !ii.isYou && void 0 === ii.relation
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L13-L14` → after: `L58-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L58-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L58-L94) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L13-L14)

```diff
-       return null !== VV.gameSource && (0, kV.n)(GV, VV.gameSource)
-     }
+       let {
+         canvas: Ui,
+         x: ei,
+         width: Ri
+       } = ii;
+       if (0 === Ri || 0 === Ui.height) return null;
+       if (Di ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Di) return null;
+       const Wi = Di.canvas;
+       Wi.height = Math.min(Ui.height, ui), Wi.width = Math.max(1, Math.round(Ri * Wi.height / Ui.height));
+       const mi = Di;
+       return mi.imageSmoothingQuality = "high", mi.drawImage(Ui, ei, 0, Ri, Ui.height, 0, 0, Wi.width, Wi.height), {
+         cols: Wi.width,
+         rows: Wi.height,
+         pixels: mi.getImageData(0, 0, Wi.width, Wi.height).data
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L75` → after: `L96-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L96-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L96-L135) · [Before (L16-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L16-L75)

```diff
-     function fV(VV, GV) {
-       if (null === VV.gameSource || "" === VV.gameSource || null === GV) return !0;
-       const FV = (0, iV.j)(GV) ? (0, iV.v)(GV) : null;
-       return null !== FV && lV(VV, FV)
-     }
-   },
-   44195: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => KV
-     });
-     var kV = FV(460),
-       iV = FV(44198),
-       lV = FV(41894);
-     async function fV(VV) {
-       const GV = await (0, iV.l)({
-         Helmet: FV(44208),
- ... (44 more removed lines; see GitHub link above)
+     function ri(ii, ui, Ui, Gi) {
+       const Di = Ri.i.openCharacter(ii, "player");
+       let di = !1,
+         si = !1,
+         Oi = null,
+         Ti = {
+           alpha: ei.e.player.yaw,
+           beta: ei.e.player.pitch
+         };
+       let qi = null,
+         ri = null;
+       const ki = async () => {
+         const ii = Di.dev.canvas(),
+           ui = await (ei = () => ii.isConnected && function(ii) {
+             const ui = Zi((0, Ii.d)(ii), Si);
+             return null !== ui && (0, vi.b)(ui.pixels)
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L77-L80` → after: `L137-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L137-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L137-L194) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L77-L80)

```diff
-         return {
-           id: this.register(dV, new Uint8Array(KV.buffer), IV, yV),
-           width: FV,
-           height: lV
+         const Ri = Promise.all(Xi.x.map((ui => ii.untilDrawn(ui)))).then((() => !0)),
+           Wi = new Promise((ii => {
+             setTimeout((() => {
+               Ui((() => {
+                 ii(!1)
+               }))
+             }), Yi)
+           }));
+         return Promise.race([Ri, Wi])
+       }(Di, ui, Wi.e))).then((async ii => {
+         if (!di && Di.isReady() && await ki() && ii) return (0, Ii.g)(Di.dev.canvas(), (() => !di && Di.isReady()), Gi, zi)
+       })).catch((ii => {
+         console.warn("[loading-character] a figure couldn't draw", ii)
+       })), {
+         resize: (ii, ui) => {
+           const ei = (0, mi.f)(ii, ui, window.devicePixelRatio, void 0, gi),
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L95` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L199) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L95)

```diff
-   44138: (VV, GV, FV) => {
+   41593: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L97` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L201-L202) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L97)

```diff
-       c: () => XV
+       e: () => ei,
+       f: () => Wi
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L99-L477` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L204-L205) · [Before (L99-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L99-L477)

```diff
-     var kV = FV(6889),
-       iV = FV(1042),
-       lV = FV(36),
-       fV = FV(1035),
-       KV = FV(5932),
-       yV = FV(41639);
-     const IV = "webGpuHiddenKills";
- 
-     function dV(VV, GV) {
-       const FV = VV;
-       return {
-         lastKillAt: "number" === typeof(null === FV || void 0 === FV ? void 0 : FV.lastKillAt) && Number.isFinite(FV.lastKillAt) && FV.lastKillAt <= GV ? FV.lastKillAt : null,
-         restoresAt: Array.isArray(null === FV || void 0 === FV ? void 0 : FV.restoresAt) ? FV.restoresAt.filter((VV => "number" === typeof VV && VV > GV - 864e5 && VV <= GV)) : []
-       }
-     }
-     const XV = new class {
- ... (363 more removed lines; see GitHub link above)
+     const ei = 4e5,
+       Ri = 2;
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L480-L878` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/305.js#L208-L211) · [Before (L480-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/305.js#L480-L878)

```diff
-       var kV, iV, lV;
-       const fV = new Uint8Array(16),
-         KV = new DataView(fV.buffer);
-       return KV.setUint8(0, VV.kind), KV.setUint8(1, VV.index), KV.setUint8(2, GV), KV.setUint32(4, VV.word, !0), KV.setUint32(8, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== kV ? kV : 0, !0), KV.setUint16(12, Math.min(null !== (iV = null === FV ||  … [truncated]
-     }
-     const TV = 1179937895,
-       cV = 1313821514,
-       pV = 5130562;
- 
-     function aV(VV) {
-       var GV;
-       const FV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
-       if (VV.byteLength < 20 || FV.getUint32(0, !0) !== TV || FV.getUint32(16, !0) !== cV) return [];
-       let kV, iV = 20 + FV.getUint32(12, !0);
-       try {
-         kV = JSON.parse((new TextDecoder).decode(VV.subarray(20, iV)))
- ... (383 more removed lines; see GitHub link above)
+       let [Wi, mi] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ii, ui], li = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ei, Gi = Math.min(Number.isFinite(Ui) && Ui > 0 ? Ui : 1, Ri);
+       const Ii = Math.max(0, Wi, ii) * Math.max(0, mi, ui) * Gi * Gi;
+       return Ii > li && (Gi *= Math.sqrt(li / Ii)), [Math.max(1, Math.floor(Math.max(0, ii) * Gi)), Math.max(1, Math.floor(Math.max(0, ui) * Gi))]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L46` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/306.js#L4-L46)

```diff
-   41519: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       rasterNametag: () => fV
-     });
-     var kV = FV(41527),
-       iV = FV(41531),
-       lV = FV(41602);
-     async function fV(VV) {
-       var GV;
-       await lV.i.load();
-       const FV = {
-           name: VV.name,
-           info: null,
-           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
-           ranks: VV.ranks,
-           effects: [],
- ... (27 more removed lines; see GitHub link above)
+   44244: (ii, ui, Ui) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L4-L391) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   44426: (VV, GV, FV) => {
+   44195: (ii, ui, Ui) => {
+     function ei(ii) {
+       return "string" === typeof ii ? ii : ii.key
+     }
+     Ui.d(ui, {
+       d: () => Ri,
+       e: () => ei
+     });
+     class Ri {
+       constructor(ii, ui) {
+         this.layout = ui, this.layers = new Map;
+         const Ui = ii.split("\n"),
+           ei = ui.imagesPerAtlas.reduce(((ii, ui) => ii + ui), 0);
+         Ui.length === ei && ui.blockAtlasUrls.length === ui.imagesPerAtlas.length ? Ui.forEach(((ii, ui) => {
+           this.layers.set(ii, ui)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${Ui.length} texture names for the built atlas's ${ei} layers`)
+ ... (372 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L239` → after: `L395-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L395-L398) · [Before (L8-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L8-L239)

```diff
-     var kV = FV(41952),
-       iV = FV(2671),
-       lV = FV(5190);
-     const fV = 1e3;
- 
-     function KV(VV) {
-       let GV;
-       const FV = () => {
-           clearTimeout(GV);
-           const VV = (0, lV.u)(),
-             FV = (0, kV.l)(VV);
-           null !== FV && (GV = setTimeout(KV, Math.min(FV - VV + fV, iV.c)))
-         },
-         KV = () => {
-           VV(), FV()
-         },
- ... (216 more removed lines; see GitHub link above)
+     const ei = {
+       wait: function(ii) {
+         return new Promise((ui => {
+           setTimeout(ui, ii)
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L241-L391` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L400-L402) · [Before (L241-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L241-L391)

```diff
-       }
-       claimWithoutMeta(VV, GV) {
-         const FV = (0, kV.n)(VV);
-         return !!(FV && this.isClaimable(VV, 1e3 * GV) && this.isScopeUnlockable(FV.scope)) && (this.record.claims[VV] = GV, !0)
-       }
-       getClaimSteps(VV) {
-         const GV = VV.map((VV => this.aX.getDefinition(VV))),
-           FV = GV.map((VV => VV ? (0, iV.Q)(VV) : 0));
-         let kV = this.getXp();
-         for (const iV of FV) kV -= iV;
-         let lV = (0, dV.h)(kV).level;
-         return VV.map(((VV, iV) => {
-           var fV;
-           kV += FV[iV];
-           const KV = (0, dV.h)(kV).level,
-             yV = GV[iV],
- ... (135 more removed lines; see GitHub link above)
+       },
+       stallMs: 2e4
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L394-L403` → after: `L405-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L405-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L405-L450) · [Before (L394-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L394-L403)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.e;
-         this.sender = VV, this.aX = GV, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new gV, this.backfills = new gV, this.claimed = new gV, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(wV())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(VV) {
-         return this.listeners.add(VV), this.stopWatchingClaimXp ??= (0, MV.b)((() => {
-           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
-         })), () => {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei;
+         this.url = ii, this.options = ui, this.timing = Ui, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ii
+       }
+       ready() {
+         if (null === this.fetched) {
+           const ii = new AbortController;
+           this.fetchAbort = ii, this.fetched = this.fetchWithRetries(ii.signal).then((ui => (this.fetchAbort === ii && (this.fetchAbort = null), ui)))
+         }
+         return this.fetched
+       }
+       cancel() {
+         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       }
+       forgetFailedFetch() {
+         this.fetched = null
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L405-L469` → after: `L452-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L452-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L452-L463) · [Before (L405-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L405-L469)

```diff
-           (this.listeners.delete(VV), 0 === this.listeners.size) && (null === (GV = this.stopWatchingClaimXp) || void 0 === GV || GV.call(this), this.stopWatchingClaimXp = null)
-         }
-       }
-       onUnlock(VV) {
-         return this.unlocks.subscribe(VV)
-       }
-       onBackfill(VV) {
-         return this.backfills.subscribe(VV)
-       }
-       onClaimed(VV) {
-         return this.claimed.subscribe(VV)
-       }
-       setRequestSender(VV) {
-         const GV = this.sender;
-         return this.sender = VV, GV
-       }
- ... (49 more removed lines; see GitHub link above)
+           const ui = await fetch(ii, {
+             signal: Ui.signal
+           });
+           if (!ui.ok) return !1;
+           const ei = null === (mi = ui.body) || void 0 === mi ? void 0 : mi.getReader();
+           if (!ei) return !1;
+           for (;;) {
+             const {
+               done: ii
+             } = await ei.read();
+             if (ii) return !0;
+             Ri()
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L471-L948` → after: `L465-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L465-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/307.js#L465-L470) · [Before (L471-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/307.js#L471-L948)

```diff
-           case "progress":
-             return this.snapshot = this.buildSnapshot({
-               ...this.snapshot,
-               hasRecord: !0,
-               counters: {
-                 ...this.snapshot.counters,
-                 ...VV.achCounters
-               }
-             }), void this.notify();
-           case "seeded":
-             for (const GV of VV.achKeys) this.announced.add(GV);
-             return void this.backfills.emit({
-               scope: VV.achScope,
-               keys: VV.achKeys
-             });
-           case "levelUp":
- ... (462 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(ei), ui.removeEventListener("abort", Wi)
+         }
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L6` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L4-L41) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/308.js#L4-L6)

```diff
-   41610: (VV, GV, FV) => {
-     function kV() {
-       return FV(41617)
+   41618: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rasterNametag: () => mi
+     });
+     var ei = Ui(41621),
+       Ri = Ui(41629),
+       Wi = Ui(41715);
+     async function mi(ii) {
+       var ui;
+       await Wi.g.load();
+       const Ui = {
+           name: ii.name,
+           info: null,
+           colour: null !== (ui = ii.nameColour) && void 0 !== ui ? ui : "default",
+           ranks: ii.ranks,
+           effects: [],
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L14` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L44-L45) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/308.js#L9-L14)

```diff
-     function iV() {
-       return FV(41624)
-     }
- 
-     function lV(VV) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
+     function Ri(ii, ui) {
+       return ii.getContext("2d", ui)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L17-L19` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/308.js#L48-L49) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/308.js#L17-L19)

```diff
-       d: () => lV,
-       h: () => kV,
-       j: () => iV
+       e: () => Ri,
+       h: () => ei
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L4-L714) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   41710: (VV, GV, FV) => {
+   44394: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li
+     });
+     var ei = Ui(42049),
+       Ri = Ui(2631),
+       Wi = Ui(5450);
+     const mi = 1e3;
+ 
+     function li(ii) {
+       let ui;
+       const Ui = () => {
+           clearTimeout(ui);
+           const ii = (0, Wi.z)(),
+             Ui = (0, ei.g)(ii);
+           null !== Ui && (ui = setTimeout(li, Math.min(Ui - ii + mi, Ri.e)))
+ ... (695 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L7-L12` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L717-L719) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L7-L12)

```diff
-       d: () => sV,
-       h: () => xV,
-       k: () => nV,
-       l: () => rV,
-       m: () => HV,
-       q: () => SV
+       e: () => Xi,
+       i: () => Zi,
+       l: () => Si
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L14-L46` → after: `L721-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L721-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L721-L771) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L14-L46)

```diff
-     var kV = FV(948),
-       iV = FV(116),
-       lV = FV(862),
-       fV = FV(997),
-       KV = FV(5941),
-       yV = FV(6871),
-       IV = FV(1255),
-       dV = FV(1717),
-       XV = FV(6876),
-       MV = FV(3151),
-       LV = FV(6887),
-       jV = FV(41714),
-       RV = FV(41716),
-       eV = FV(41724);
-     const gV = 1048576,
-       YV = 1024 * gV,
- ... (17 more removed lines; see GitHub link above)
+     var ei = Ui(39455);
+     const Ri = !1,
+       Wi = 12e3,
+       mi = 101,
+       li = ei.d,
+       Gi = (() => {
+         const ii = (Wi / 1e3) ** (1 / (mi - 2)),
+           ui = 1e3 / li,
+           Ui = [0, 0];
+         for (let ei = 2; ei <= mi; ei++) Ui.push(Ui[ei - 1] + Math.round(ui * ii ** (ei - 2)) * li);
+         return Ui
+       })();
+ 
+     function Ii(ii) {
+       return ii < mi ? Gi[ii + 1] - Gi[ii] : Wi
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L48-L166` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L773-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L773-L775) · [Before (L48-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L48-L166)

```diff
-       if ("ios" === FV) switch ((0, fV.g)(VV)) {
-         case "ipad_m":
-           return {
-             footprintBytes: aV(jV.b, GV), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: AV, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: qV, basis: "iphone-6gb", namesLimit: !0
-           };
-         case "iphone":
-           return {
-             footprintBytes: AV, basis: "iphone", namesLimit: !0
- ... (103 more removed lines; see GitHub link above)
+ 
+     function Zi(ii) {
+       return Di[function(ii) {
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L168-L222` → after: `L777-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L777-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L777-L783) · [Before (L168-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L168-L222)

```diff
-         VV = JSON.parse(null !== (GV = (0, dV.n)((0, dV.v)(), ZV)) && void 0 !== GV ? GV : "null")
-       } catch {
-         return WV
-       }
-       if ("object" !== typeof VV || null === VV) return WV;
-       const {
-         halvedAt: FV,
-         reloadSpent: kV
-       } = VV;
-       return {
-         halvedAt: "number" === typeof FV && Number.isFinite(FV) ? FV : null,
-         reloadSpent: !0 === kV
-       }
-     }
- 
-     function SV() {
- ... (39 more removed lines; see GitHub link above)
+         return (null !== (ui = Pi.findLast((ui => {
+           let [, Ui] = ui;
+           return ii >= Ui
+         }))) && void 0 !== ui ? ui : Pi[0])[0]
+       }(ii)]
+     }
+     const Xi = "trophy"
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L224` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L785) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L224)

```diff
-   41716: (VV, GV, FV) => {
+   42062: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L228` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L790) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L228)

```diff
-       k: () => dV,
+       i: () => Ii,
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L231-L236` → after: `L793-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L793-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L793-L802) · [Before (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L231-L236)

```diff
-     var kV = FV(41457);
-     const iV = 216 * kV.c,
-       lV = 92 * kV.b,
-       fV = 64 * kV.c,
-       KV = 136 * kV.c,
-       yV = 16 * kV.c;
+     var ei = Ui(159),
+       Ri = Ui(4724),
+       Wi = Ui(4729),
+       mi = Ui(4722);
+     const li = 3,
+       Gi = 64,
+       Ii = 20,
+       vi = 64,
+       Si = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L239-L244` → after: `L805-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L805-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L805-L863) · [Before (L239-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L239-L244)

```diff
-       var VV, GV;
-       return null !== (VV = null === (GV = performance.memory) || void 0 === GV ? void 0 : GV.bY) && void 0 !== VV ? VV : null
-     }
- 
-     function dV(VV) {
-       return "floor" === VV ? KV : fV
+       return {
+         unlocks: (0, ei.j)(),
+         claims: (0, ei.j)(),
+         counters: (0, ei.j)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, ei.j)(),
+         companions: (0, ei.j)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, ei.j)(),
+         schema: Si,
+         unknownFields: (0, ei.j)()
+       }
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L248-L296` → after: `L867-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L867-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/309.js#L867-L948) · [Before (L248-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/309.js#L248-L296)

```diff
-         this.budgetBytes = VV, this.reads = GV, this.estimate = null, this.shedAt = null
-       }
-       read(VV) {
-         var GV;
-         const FV = this.reads.storedChunks(),
-           kV = this.reads.gpuBytes(),
-           fV = Math.max(null !== (GV = this.reads.jsHeapBytes()) && void 0 !== GV ? GV : 0, this.reads.jsHeapFloorBytes),
-           KV = iV + VV + fV + kV + FV * lV;
-         this.estimate = {
-           wasmBytes: VV,
-           jsHeapBytes: fV,
-           gpuBytes: kV,
-           storedChunks: FV,
-           totalBytes: KV
-         }
-       }
- ... (33 more removed lines; see GitHub link above)
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = ii => (0, Wi.g)(ii) || null !== this.shown.getAchievementSet(ii), this.isKeyShown = ii => {
+           var ui;
+           const Ui = null === (ui = (0, Wi.k)(ii)) || void 0 === ui ? void 0 : ui.scope;
+           return void 0 !== Ui && ((0, Wi.g)(Ui) || null !== this.shown.getDefinition(ii))
+         }, this.isCounterShown = ii => {
+           const ui = (0, Wi.k)(ii);
+           if (!ui) return !1;
+           if ((0, Wi.g)(ui.scope)) return !0;
+           const Ui = this.shown.getAchievementSet(ui.scope);
+           return null !== Ui && Object.hasOwn(Ui.counters, ui.name)
+         };
+         const Ui = ii.sets.filter((Ui => Ui !== ii.globalSet && (0, Ri.i)(ui, Ui.scope))).map(Si),
+           ei = function(ii, ui) {
+             const Ui = ui.reduce(((ii, ui) => ii + Gi(ui).length), 0),
+               ei = ui.filter((ii => Gi(ii).length > 0)).length,
+               Ri = [...vi(ii, "achievements_unlocked", Ui), ...vi(ii, "games_mastered", ei)],
+ ... (66 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L25` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L4-L7) · [Before (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L4-L25)

```diff
-   44008: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => kV,
-       h: () => iV
-     });
-     const kV = "The world isn't loaded, so no blocks can be seen.",
-       iV = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43961: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => RV,
-       e: () => wV,
-       g: () => YV,
-       i: () => eV
-     });
-     var kV = FV(27),
- ... (6 more removed lines; see GitHub link above)
+   41730: (ii, ui, Ui) => {
+     function ei() {
+       return Ui(41735)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L27-L30` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L9-L10) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L27-L30)

```diff
-     function dV(VV) {
-       var GV, FV;
-       const kV = (0, lV.g)();
-       return kV ? null === (GV = (0, iV.e)(kV.api, VV[0], VV[1], VV[2])) || void 0 === GV || null === (FV = GV.persisted) || void 0 === FV ? void 0 : FV.shared : void 0
+     function Ri() {
+       return Ui(41741)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L34` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L14) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L34)

```diff
-       return `${VV[0]},${VV[1]},${VV[2]}`
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ii)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L36-L169` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L16-L20) · [Before (L36-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L36-L169)

```diff
-     const MV = new Map;
-     let LV = null,
-       jV = 0;
- 
-     function RV() {
-       return jV
-     }
- 
-     function eV(VV) {
-       const GV = null !== LV && LV.key === XV(VV.pos) ? LV.type : null;
-       if (null === GV) return VV;
-       let FV = null;
-       if ("Iron" === GV) {
-         const {
-           cachedPasskey: GV,
-           ...kV
- ... (118 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       b: () => Wi,
+       c: () => ei,
+       e: () => Ri
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L171-L247` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L22-L23) · [Before (L171-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L171-L247)

```diff
-   43996: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       e: () => fV,
-       f: () => dV
-     });
-     var kV = FV(43945),
-       iV = FV(7847),
-       lV = FV(41823);
- 
-     function fV() {
-       var VV;
-       const GV = null === (VV = (0, lV.g)()) || void 0 === VV ? void 0 : VV.api.localId;
-       return void 0 === GV || GV === kV.Uc ? null : String(GV)
-     }
-     const KV = new Set;
- ... (61 more removed lines; see GitHub link above)
+   41735: (ii, ui, Ui) => {
+     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L249-L923` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/310.js#L25-L26) · [Before (L249-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/310.js#L249-L923)

```diff
-   43988: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => IV
-     });
-     var kV = FV(41823),
-       iV = FV(43996),
-       lV = FV(44004);
- 
-     function fV() {
-       var VV, GV;
-       return null !== (VV = null === (GV = (0, kV.g)()) || void 0 === GV ? void 0 : GV.itemBridgeSources) && void 0 !== VV ? VV : lV.c
-     }
- 
-     function KV(VV) {
-       return {
-         current: () => fV().states[VV].current(),
- ... (659 more removed lines; see GitHub link above)
+   41741: (ii, ui, Ui) => {
+     ii.exports = Ui.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   41933: (VV, GV, FV) => {
+   41764: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L6-L56) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L6)

```diff
-       d: () => RV
+       d: () => ei,
+       h: () => Ri
+     });
+     const ei = "renderer",
+       Ri = "bloxdRenderer"
+   },
+   41759: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => sU,
+       e: () => su,
+       f: () => Su,
+       g: () => qU,
+       i: () => ku,
+       m: () => ou,
+       p: () => cu,
+       s: () => PU,
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L18` → after: `L58-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L58-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L58-L340) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L8-L18)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(41940),
-       KV = FV(4497),
-       yV = FV(41935),
-       IV = FV(1897),
-       dV = FV(1444);
-     const XV = new Map;
-     const MV = 128;
-     let LV = 0;
+     var ei = Ui(817),
+       Ri = Ui(476),
+       Wi = Ui(962),
+       mi = Ui(966),
+       li = Ui(22),
+       Gi = Ui(1653),
+       Ii = Ui(1616),
+       vi = Ui(7262),
+       Si = Ui(41764),
+       Pi = Ui(6140),
+       Di = Ui(121),
+       Zi = Ui(812),
+       Xi = Ui(829),
+       Qi = Ui(1019),
+       zi = Ui(45),
+       Yi = Ui(1017),
+ ... (267 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L21-L39` → after: `L343-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L343-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L343-L530) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L21-L39)

```diff
-       let {
-         src: GV,
-         silhouette: FV
-       } = VV;
-       const [iV] = (0, kV.useState)((() => LV++)), [lV, fV] = (0, kV.useState)(!1);
-       if (lV) return null;
-       const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
-       return (0, dV.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, dV.jsxs)("filter", {
-           id: KV,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, dV.jsx)("feComponentTransfer", {
-             in: FV ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (3 more removed lines; see GitHub link above)
+       return ii.includes("Web page caused context loss and was blocked")
+     }
+ 
+     function Gu(ii) {
+       return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ii) || ii.includes("disabled by enterprise policy or commandline switch")
+     }
+ 
+     function Iu() {
+       const ii = document.createElement("canvas");
+       let ui = "";
+       ii.addEventListener("webglcontextcreationerror", (ii => {
+         ui = ii.statusMessage
+       }));
+       try {
+         var Ui, ei;
+         null === (Ui = ii.getContext("webgl")) || void 0 === Ui || null === (ei = Ui.getExtension("WEBGL_lose_context")) || void 0 === ei || ei.loseContext()
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L41-L73` → after: `L532-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L532-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L532-L648) · [Before (L41-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L41-L73)

```diff
-           }), (0, dV.jsx)("feMorphology", {
-             in: "SourceAlpha",
-             operator: "dilate",
-             radius: 8,
-             result: "outline"
-           }), FV ? (0, dV.jsxs)(dV.Fragment, {
-             children: [(0, dV.jsx)("feComposite", {
-               in: "outline",
-               in2: "art",
-               operator: "out",
-               result: "ring"
-             }), (0, dV.jsx)("feComponentTransfer", {
-               in: "art",
-               children: (0, dV.jsx)("feFuncA", {
-                 type: "linear",
-                 slope: .55
- ... (17 more removed lines; see GitHub link above)
+           }));
+           (0, si.i)(ui)
+         },
+         vegaWebGpuArm: ru,
+         storeOldIntelSeen: gi.e,
+         oldIntelDefault: gi.y,
+         oldIntelDrawCheck: Uu,
+         drawsIndirect: (ii, ui) => !0 !== Eu((() => ui ? Mu(ii) : Au(ii, window.location.search))),
+         oldIntelPassDirect: gi.l,
+         drawCheckAsked: uu,
+         override: () => {
+           var ii, ui;
+           const Ui = Hu();
+           return nu ??= null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.from) && void 0 !== ii ? ii : null, null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.asked) && void 0 !== ui ? ui : null
+         },
+         claimed: () => {
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L75-L76` → after: `L650-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L650-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L650-L737) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L75-L76)

```diff
-         })]
-       })
+         };
+         if (!("gpu" in Pi)) return zi(Pi.refused);
+         let Yi;
+         try {
+           Yi = await (0, Vi.n)((0, ki.n)(Pi.gpu, {
+             compatibility: ou(ii, Pi)
+           }), OU, `requestAdapter didn't settle in ${OU/1e3} s`)
+         } catch {
+           return zi("adapter_error")
+         }
+         if ("string" === typeof Yi) return zi(Yi);
+         const {
+           adapter: di,
+           compatibility: si
+         } = Yi;
+         si && (Qi = {
+ ... (72 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L78` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L739-L740) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L78)

```diff
-     const RV = (0, kV.memo)((function(VV) {
+ 
+     function ou(ii, ui) {
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L80-L85` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L742) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L80-L85)

```diff
-         scope: GV,
-         id: FV,
-         locked: iV,
-         hidden: MV = !1,
-         lockBadge: LV = !0,
-         className: RV
+         source: Ui
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L87` → after: `L744-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L744-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L744-L1090) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L87)

```diff
-       const eV = function(VV) {
+       return "pack" === Ui || "claim" === Ui ? void 0 : (0, Ki.h)(Ui, ii.defaultCompatibility)
+     }
+ 
+     function Fu(ii) {
+       const ui = ii.override(),
+         Ui = ii.webGpuSetting(),
+         ei = null === ui && !0 !== Ui && ii.DD(),
+         Ri = null !== ui || null !== Ui || ei ? null : ii.claimed(),
+         Wi = null !== ui ? "override" : !0 === Ui ? "setting" : ei ? "pack" : !1 === Ui ? "setting" : null !== Ri ? "claim" : "default",
+         mi = function(ii) {
+           return "override" === ii || "setting" === ii
+         }(Wi);
+       if ("webgl" === ui || "webgl1" === ui || "webgl" === Ri || "setting" === Wi && !1 === Ui) return {
+         source: Wi,
+         asked: mi,
+         refused: "not_requested"
+ ... (331 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L89-L129` → after: `L1092-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1092-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1092-L1104) · [Before (L89-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L89-L129)

```diff
-           const [FV, iV] = (0, kV.useState)(null);
-           return (0, kV.useEffect)((() => {
-             if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
-             let GV = !0;
-             return (0, yV.f)(VV).then((FV => {
-               null !== FV && (XV.set(VV, FV), GV && iV({
-                 scope: VV,
-                 art: FV
-               }))
-             })), () => {
-               GV = !1
-             }
-           }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
-         }(MV ? null : GV),
-         gV = eV && Object.hasOwn(eV, FV) ? eV[FV] : null,
-         YV = MV ? null : function(VV, GV) {
- ... (25 more removed lines; see GitHub link above)
+           const Ri = this.module.Nii(Gi[ii], ui);
+           if (Ri !== Ii) throw Ri === Si && (0, ei.l)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ii} look's file was refused (${null!==(Ui=Di[Ri])&&void 0!==Ui?Ui:Ri})`)
+         }));
+         return ui.catch((() => {
+           this.loading[ii] === ui && delete this.loading[ii]
+         })), ui
+       }
+     }
+ 
+     function zi(ii) {
+       const ui = ii;
+       return "function" !== typeof ui.Nii || "function" !== typeof ui.fii ? null : new Qi(ui)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L131` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1106) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L131)

```diff
-   41935: (VV, GV, FV) => {
+   41783: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L134` → after: `L1109-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1109-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1109-L1111) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L134)

```diff
-       f: () => fV
+       h: () => mi,
+       i: () => Ri,
+       m: () => Wi
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L136-L139` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1113) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L136-L139)

```diff
-     var kV = FV(4500);
-     const iV = new Map([
-       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
-     ]);
+     const ei = 1e4;
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L142` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1116) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L142)

```diff
-       return iV.has(VV)
+       return ii instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ii.message)
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L144-L146` → after: `L1118-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1118-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1118-L1156) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L144-L146)

```diff
-     async function fV(VV) {
-       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
-       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+ 
+     function Wi(ii) {
+       return ii instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ii.message)
+     }
+     class mi {
+       constructor(ii) {
+         var ui, Ui;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ii => {
+           var ui;
+           ii.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (ui = this.wake) || void 0 === ui || ui.call(this)
+         }, this.onRestored = () => {
+           var ii;
+           this.restoredSeen = !0, null === (ii = this.wake) || void 0 === ii || ii.call(this)
+         };
+         const ei = ii;
+         this.target = "function" === typeof(null === ei || void 0 === ei ? void 0 : ei.addEventListener) && "function" === typeof ei.removeEventListener ? ei : null, null === (ui = this.target) || void 0 === ui || ui.addEventListener("webglcontextlost", this.onLost), null === (Ui … [truncated]
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L149` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1159) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L149)

```diff
-   41961: (VV, GV, FV) => {
+   41792: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L152-L158` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1162-L1163) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L152-L158)

```diff
-       D: () => eV,
-       G: () => YV,
-       I: () => LV,
-       K: () => gV,
-       L: () => BV,
-       N: () => MV,
-       e: () => TV,
+       c: () => vi,
+       d: () => Gi,
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L160` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1165-L1166) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L160)

```diff
-       h: () => IV,
+       j: () => Zi,
+       k: () => Di,
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L165-L166` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1211) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L165-L166)

```diff
-       s: () => AV,
-       t: () => KV,
+       u: () => uu,
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L168-L169` → after: `L1213-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1213-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1213-L1226) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L168-L169)

```diff
-       w: () => pV,
-       x: () => oV
+       z: () => Wu,
+       A: () => lu,
+       B: () => qu,
+       C: () => Tu,
+       E: () => Pu,
+       I: () => eu,
+       M: () => vu,
+       N: () => gu,
+       P: () => hu,
+       Q: () => Su,
+       U: () => Yu,
+       V: () => Zu,
+       Z: () => Gu,
+       ab: () => ru
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L171-L174` → after: `L1228-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1228-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1228-L1322) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L171-L174)

```diff
-     var kV = FV(4500),
-       iV = FV(4497),
-       lV = FV(41952),
-       fV = FV(5190);
+     var ei = Ui(159),
+       Ri = Ui(22),
+       Wi = Ui(6867),
+       mi = Ui(121),
+       li = Ui(806),
+       Gi = Ui(6219),
+       Ii = Ui(2468),
+       vi = Ui(1019),
+       Si = Ui(1017),
+       Pi = Ui(45),
+       Di = Ui(2463),
+       Zi = Ui(1004),
+       Xi = Ui(41759),
+       Qi = Ui(41814),
+       zi = Ui(41788),
+       Yi = Ui(41820),
+ ... (79 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L177` → after: `L1325-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1325-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1325-L1338) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L177)

```diff
-       return VV(`achievements:set_${GV}`)
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (ii) {
+         case "override":
+           return `override:${null!==ui&&void 0!==ui?ui:"unknown"}`;
+         case "setting":
+           return `setting:${(0,Fi.l)(!1,Ui)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+           return ii;
+         default:
+           return ii
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L179-L187` → after: `L1340-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1340-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1340-L1344) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L179-L187)

```diff
-     const yV = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
+     var ai = Ui(41799);
+     const Ai = "wasmJoinBuild";
+     let Mi = null,
+       bi = null,
+       Ji = null;
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L189-L198` → after: `L1346-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1346-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1346-L1347) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L189-L198)

```diff
-     function IV(VV, GV, FV) {
-       let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const lV = VV(yV[GV], {
-         game: KV(VV, FV),
-         minutes: kV.i
-       });
-       return null === iV ? lV : VV("achievements:countsInWithMaxPerMinute", {
-         where: lV,
-         max: iV
-       })
+     function wi(ii) {
+       Ji = ii
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L215` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1351-L1352) · [Before (L201-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L201-L215)

```diff
-     function dV(VV, GV, FV, lV) {
-       const fV = lV.filter((VV => {
-         var GV;
-         return (null === (GV = (0, iV.n)(VV)) || void 0 === GV ? void 0 : GV.scope) === FV
-       })).length;
-       if (FV === kV.V) return 1 === fV ? VV("achievements:toastBackfillAccountOne") : VV("achievements:toastBackfillAccountMany", {
-         count: fV.toLocaleString(GV)
-       });
-       const yV = KV(VV, FV);
-       return 1 === fV ? VV("achievements:toastBackfillOne", {
-         game: yV
-       }) : VV("achievements:toastBackfillMany", {
-         count: fV.toLocaleString(GV),
-         game: yV
-       })
+     function Li() {
+       Bi = !0
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L218-L224` → after: `L1355-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1355-L1356) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L218-L224)

```diff
-     function XV(VV, GV, FV) {
-       const kV = FV.amount.toLocaleString(GV);
-       return 1 === FV.amount ? VV(`achievements:reward_${FV.currency}_one`, {
-         count: kV
-       }) : VV(`achievements:reward_${FV.currency}_many`, {
-         count: kV
-       })
+     function Ci() {
+       return Bi
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L228-L229` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1361) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L228-L229)

```diff
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, lV.o)((0, fV.u)(VV))
+       iu = !0
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L232-L233` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1364-L1365) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L232-L233)

```diff
-     function LV(VV, GV, FV) {
-       return MV(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? jV(VV, GV, FV) : null
+     function Uu() {
+       return iu
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L236-L239` → after: `L1368-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1368-L1369) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L236-L239)

```diff
-     function jV(VV, GV, FV) {
-       return FV > 0 ? VV("achievements:seasonPassXp", {
-         xp: FV.toLocaleString(GV)
-       }) : null
+     function eu() {
+       return Ji
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L242-L244` → after: `L1373-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1373-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1373-L1390) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L242-L244)

```diff
-     function RV(VV, GV, FV, kV) {
-       const iV = null === FV ? [] : [FV];
-       for (const lV of kV) iV.push(XV(VV, GV, lV));
+     function Wu(ii) {
+       Ru = ii, (0, vi.b)(ii), Di.e.noteOpened()
+     }
+     const mu = "wasmClientRenderLost";
+ 
+     function lu() {
+       Pi.l.setItem(mu, !0)
+     }
+ 
+     function Gu() {
+       return !0 === Pi.l.getItem(mu)
+     }
+ 
+     function Iu() {
+       Ru = null
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L248-L249` → after: `L1394-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1394-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1394-L1417) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L248-L249)

```diff
-     function eV(VV, GV, FV, kV) {
-       return RV(VV, GV, LV(VV, GV, FV), kV)
+     function Su() {
+       if (null === Mi) {
+         Pi.i.removeItem("wasmLastPick"), Pi.i.removeItem("wasmGuessVerdict");
+         try {
+           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
+         } catch {}(0, vi.l)(), Mi = (0, Zi.i)().then((() => (0, Xi.R)(ji.d))).then((ii => (Di.e.notePick(ii, (0, mi.pageOperatingSystem)()), function(ii) {
+           if (null !== ii && !("missing" in ii) && "not_requested" === ii.reason) try {
+             (0, oi.g)({
+               id: "device.webgpu_not_requested",
+               value: xi(ii.source, (0, Xi.W)())
+             })
+           } catch (ui) {
+             console.error("Failed to report device.webgpu_not_requested", ui)
+           }
+         }(ii), Ui.e(354).then((() => Ui(45242))).then((ii => {
+           let {
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L252-L253` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1420-L1421) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L252-L253)

```diff
-     function gV(VV, GV, FV, kV) {
-       return RV(VV, GV, jV(VV, GV, FV), kV)
+     function Pu() {
+       return bi
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L256-L266` → after: `L1424-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1424-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1424-L1428) · [Before (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L256-L266)

```diff
-     function YV(VV, GV, FV, kV, iV) {
-       const lV = eV(VV, GV, FV, kV);
-       if (0 === lV.length) return null;
-       const fV = 1 === lV.length ? lV[0] : VV("achievements:claimAnd", {
-         first: lV.slice(0, -1).join(", "),
-         last: lV.at(-1)
-       });
-       return null === iV ? fV : VV("achievements:toastClaimIn", {
-         what: fV,
-         game: KV(VV, iV)
-       })
+     function Du(ii) {
+       return ii ? ii.load() : Promise.resolve().then((function() {
+         var ii = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw ii.code = "MODULE_NOT_FOUND", ii
+       })).then((ii => ii.bloxdWasmClient))
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L269-L270` → after: `L1431-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1431-L1432) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L269-L270)

```diff
-     function wV(VV, GV) {
-       return VV(`achievements:difficulty_${GV}`)
+     function Zu(ii) {
+       Pi.i.setItem(Ai, ii)
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L273-L274` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1435-L1436) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L273-L274)

```diff
-     function oV(VV, GV) {
-       return GV.hidden ? VV("achievements:secretTitle") : GV.definition.title
+     function Xu() {
+       return null !== Pi.i.getItem(Ai)
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L278-L280` → after: `L1440-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1440-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1440-L1456) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L278-L280)

```diff
-       return VV("achievements:tier", {
-         tier: `${GV.index}/${GV.count}`
-       })
+       const Ui = Pi.i.getItem(Ai);
+       return null === Ui ? function(ii) {
+         if (!1 === (0, li.n)()) return "webgl1";
+         if (void 0 !== (0, ei.e)(ii, "webgpu") && Ki()) return "webgpu";
+         return function() {
+           try {
+             return (0, Xi.Lb)((0, mi.getOperatingSystem)(), li.k)
+           } catch (ii) {
+             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ii), !1
+           }
+         }() ? "webgl1" : "webgl"
+       }(ii) : "none" === Ui ? null : "string" === typeof Ui && void 0 !== (0, ei.e)(ii, Ui) ? Ui : (ui && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ui)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function zu() {
+       if (null === ji.d) return Du(null);
+       const ii = Qu(ji.d, !0);
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L283-L286` → after: `L1459-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1459-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1459-L1462) · [Before (L283-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L283-L286)

```diff
-     function tV(VV, GV) {
-       return GV.hidden ? GV.definition.hint ? VV("achievements:secretHint", {
-         hint: GV.definition.hint
-       }) : "" : GV.definition.description
+     function Yu() {
+       if (null !== Mi || null === ji.d) return;
+       const ii = Qu(ji.d, !1);
+       ("webgl" === ii || "webgpu" === ii && (0, li.m)()) && (0, ai.d)()
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L289-L290` → after: `L1469-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1469-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1469-L1498) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L289-L290)

```diff
-     function qV(VV, GV) {
-       return null !== GV.unlockedAt || GV.hidden || null === GV.progressLimit ? null : VV(`achievements:progressLimit_${GV.progressLimit}`)
+     function Tu() {
+       return du ??= Su().then((async ii => {
+         const ui = null !== ii && !(0, Xi.G)(ii),
+           Ui = ui ? ri(ii) : void 0,
+           ei = ui && (0, Ii.c)(),
+           Ri = {
+             indirectHangs: ui && await (0, Xi.hb)(ii, window.location.search),
+             storagePullBreaks: ui && (0, Xi.sb)(ii, window.location.search),
+             firstInstanceBreaks: ui && (0, Xi.db)(ii, window.location.search),
+             splitPassBreaks: ui && (0, Xi.qb)(ii, window.location.search),
+             earlySky: ui && (0, Xi.ab)(ii, window.location.search),
+             instancedTerrain: ui ? (0, Xi.jb)(ii, window.location.search) : null,
+             cellLight: ui && await (0, Wi.j)("cellLight"),
+             framesAhead: (0, Xi.s)(window.location.search, ui ? ii : null),
+             webGpuRestores: !ui || (0, Xi.xb)(ii, (0, Yi.e)()),
+             bufferCopiesCrash: ui && (0, Xi.Y)(ii, window.location.search),
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L293-L304` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1501-L1502) · [Before (L293-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L293-L304)

```diff
-     function AV(VV, GV, FV) {
-       const kV = VV(`achievements:rarity_${FV.tier}`);
-       if (FV.percent > 0 && FV.percent < .1) return VV("achievements:rarityUnderTenth", {
-         tier: kV
-       });
-       const iV = FV.percent < 1 ? 1 : 0;
-       return VV("achievements:rarityLine", {
-         tier: kV,
-         percent: (Math.floor(FV.percent * 10 ** iV) / 10 ** iV).toLocaleString(GV, {
-           maximumFractionDigits: iV
-         })
-       })
+     function qu() {
+       return su
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L308-L312` → after: `L1526-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1526-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1526-L1528) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L308-L312)

```diff
-       return new Date(1e3 * GV).toLocaleDateString(VV, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       if ("webgl" !== ii) return;
+       const Ui = new URLSearchParams(ui).get(Ri);
+       return "first" === Ui || "last" !== Ui && null
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L316-L320` → after: `L1533-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1533-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1533-L1570) · [Before (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L316-L320)

```diff
-       return new Date(GV).toLocaleDateString(VV, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+       var Ui, Ri;
+       let Wi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ui = null === (Ri = globalThis.navigator) || void 0 === Ri ? void 0 : Ri.userAgent) && void 0 !== Ui ? Ui : "";
+       try {
+         !1 === ui || mi.has(ii) || (mi.add(ii), ii.addEventListener("webglcontextrestored", (() => {
+           li(ii, ui, Wi)
+         })));
+         const Ui = ii.getContext("webgl2");
+         if (null === Ui || Ui.isContextLost()) return !1;
+         if (!(null !== ui && void 0 !== ui ? ui : function(ii, ui) {
+             var Ui, Ri;
+             const Wi = ii.getExtension("WEBGL_debug_renderer_info");
+             if (null === Wi) return !1;
+             return function(ii, ui, Ui) {
+               return Ui.includes("Windows") && "adreno_6" === (0, ei.g)(ii, ui)
+             }(String(null !== (Ui = ii.getParameter(Wi.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ui ? Ui : ""), String(null !== (Ri = ii.getParameter(Wi.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ri ? Ri : ""), ui)
+           }(Ui, Wi))) return !1;
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L323-L326` → after: `L1573-L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1573-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1573-L1580) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L323-L326)

```diff
-     function pV(VV, GV, FV) {
-       return VV(`achievements:timeLeft_${FV.unit}`, {
-         count: FV.count.toLocaleString(GV)
-       })
+     function li(ii) {
+       let ui;
+       try {
+         ui = Gi(ii), void 0 !== ui && (Wi = ui, (0, Ri.d)((0, ei.t)(ui.reason, ui.message)))
+       } catch (Ui) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Ui)
+       }
+       return ui
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L329-L332` → after: `L1583-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1583-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1583-L1589) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L329-L332)

```diff
-     function aV(VV, GV, FV) {
-       return VV("achievements:endsIn", {
-         time: pV(VV, GV, FV)
-       })
+     function Gi(ii) {
+       var ui;
+       const Ui = null === ii || void 0 === ii || null === (ui = ii.Mw) || void 0 === ui ? void 0 : ui.call(ii),
+         ei = null === ii || void 0 === ii ? void 0 : ii.Xw();
+       if (void 0 === ei) return;
+       const Ri = new Error(ei);
+       return void 0 !== Ui && (Ri.reason = Ui), Ri
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L335-L340` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1592-L1593) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L335-L340)

```diff
-     function BV(VV, GV, FV) {
-       return VV("achievements:levelProgress", {
-         value: FV.xpIntoLevel.toLocaleString(GV),
-         target: FV.xpForNextLevel.toLocaleString(GV),
-         next: (FV.level + 1).toLocaleString(GV)
-       })
+     function Ii(ii) {
+       return ii instanceof Error ? ii : void 0
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L343-L345` → after: `L1633-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L1633-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/311.js#L1633-L1709) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/311.js#L343-L345)

```diff
-   41924: (VV, GV, FV) => {
-     const kV = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
-     (0, FV(1565).e)(kV)
+   41846: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ii
+     });
+     var ei = Ui(966),
+       Ri = Ui(121),
+       Wi = Ui(806);
+     const mi = new Set(["android", "ios"]);
+     let li = null;
+ 
+     function Gi() {
+       return li ??= function() {
+         let ii = null;
+         try {
+           var ui, Ui, Ri;
+           const mi = document.createElement("canvas"),
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L131` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L4-L131)

```diff
-   41933: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => RV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(41940),
-       KV = FV(4497),
-       yV = FV(41935),
-       IV = FV(1897),
-       dV = FV(1444);
-     const XV = new Map;
-     const MV = 128;
-     let LV = 0;
- 
- ... (112 more removed lines; see GitHub link above)
+   41820: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L134` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L7-L12) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L134)

```diff
-       f: () => fV
+       i: () => wi,
+       k: () => Ji,
+       o: () => bi,
+       r: () => ci,
+       v: () => Mi,
+       w: () => ai
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L136-L139` → after: `L14-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L14-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L14-L79) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L136-L139)

```diff
-     var kV = FV(4500);
-     const iV = new Map([
-       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
-     ]);
+     var ei = Ui(914),
+       Ri = Ui(121),
+       Wi = Ui(829),
+       mi = Ui(978),
+       li = Ui(6252),
+       Gi = Ui(7145),
+       Ii = Ui(1194),
+       vi = Ui(1620),
+       Si = Ui(7152),
+       Pi = Ui(3144),
+       Di = Ui(7160),
+       Zi = Ui(41828),
+       Xi = Ui(41834),
+       Qi = Ui(41840);
+     const zi = 1048576,
+       Yi = 1024 * zi,
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L142-L146` → after: `L82-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L82-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L82-L221) · [Before (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L142-L146)

```diff
-       return iV.has(VV)
-     }
-     async function fV(VV) {
-       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
-       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+       var ui;
+       return di + (0, Xi.g)(null !== (ui = ii.jsFloor) && void 0 !== ui ? ui : null) - Xi.d
+     }
+ 
+     function ji(ii) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : di) + ii * si
+     }
+ 
+     function ni() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yi(),
+         ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.siteUsed;
+       if ("android" !== ii.os || "mobileAndroid" === ui) return !0;
+       const {
+         footprintBytes: Ui,
+         basis: ei
+       } = ri(ii, ki(ii));
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L154` → after: `L224-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L224-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L224-L229) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L149-L154)

```diff
-   55202: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       FriendsFeedAchievementIcon: () => XV,
-       getFriendsFeedAchievementDescription: () => IV,
-       getFriendsFeedAchievementTitle: () => yV,
-       hasFriendsFeedAchievementIcon: () => dV
+   41834: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Si,
+       d: () => mi,
+       g: () => vi,
+       j: () => Ii
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L156-L160` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L231-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L231-L241) · [Before (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L156-L160)

```diff
-     var kV = FV(41940),
-       iV = FV(4497),
-       lV = FV(41933),
-       fV = FV(41935),
-       KV = FV(1444);
+     var ei = Ui(41550);
+     const Ri = 216 * ei.h,
+       Wi = 92 * ei.d,
+       mi = 64 * ei.h,
+       li = 136 * ei.h,
+       Gi = 16 * ei.h;
+ 
+     function Ii() {
+       var ii, ui;
+       return null !== (ii = null === (ui = performance.memory) || void 0 === ui ? void 0 : ui.ZY) && void 0 !== ii ? ii : null
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L163-L186` → after: `L244-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L244-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/312.js#L244-L296) · [Before (L163-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/312.js#L163-L186)

```diff
-       var GV, FV;
-       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.title) && void 0 !== GV ? GV : null
-     }
- 
-     function IV(VV) {
-       var GV, FV;
-       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.description) && void 0 !== GV ? GV : null
-     }
- 
-     function dV(VV) {
-       const GV = (0, iV.n)(VV);
-       return null !== GV && void 0 !== kV.e.getDefinition(VV) && (0, fV.e)(GV.scope)
-     }
- 
-     function XV(VV) {
-       let {
- ... (8 more removed lines; see GitHub link above)
+       return "floor" === ii ? li : mi
+     }
+     class Si {
+       constructor(ii, ui) {
+         this.budgetBytes = ii, this.reads = ui, this.estimate = null, this.shedAt = null
+       }
+       read(ii) {
+         var ui;
+         const Ui = this.reads.storedChunks(),
+           ei = this.reads.gpuBytes(),
+           mi = Math.max(null !== (ui = this.reads.jsHeapBytes()) && void 0 !== ui ? ui : 0, this.reads.jsHeapFloorBytes),
+           li = Ri + ii + mi + ei + Ui * Wi;
+         this.estimate = {
+           wasmBytes: ii,
+           jsHeapBytes: mi,
+           gpuBytes: ei,
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   41945: (VV, GV, FV) => {
+   42034: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8` → after: `L164-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L164-L169) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/313.js#L8)

```diff
-       k: () => XV
+       j: () => Ii,
+       n: () => ti,
+       o: () => di,
+       s: () => ji,
+       v: () => Ti,
+       z: () => qi
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L10-L13` → after: `L171-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L171-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L171-L198) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/313.js#L10-L13)

```diff
-     var kV = FV(4500);
- 
-     function iV(VV) {
-       return Number.isInteger(VV) && VV > 0 && VV <= kV.m
+     var ei = Ui(4729),
+       Ri = Ui(4724),
+       Wi = Ui(42049),
+       mi = Ui(5450);
+ 
+     function li(ii, ui) {
+       return ii(`achievements:set_${ui}`)
+     }
+     const Gi = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L17-L702` → after: `L202-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L202-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L202-L340) · [Before (L17-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/313.js#L17-L702)

```diff
-       const yV = (0, kV.gb)(GV);
-       return void 0 === GV.reward || lV && iV(GV.reward) || yV.push(`reward must be an integer 1-${kV.m}, in a set with a reward`), (0, kV.ab)(VV) || yV.push(`id must match ${kV.f} and not be a prototype key`), GV.progress && (Object.hasOwn(FV, GV.progress.counter) || yV.push(`pr … [truncated]
-     }
-     const fV = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function KV(VV) {
-       return void 0 === VV || /(Z|[+-]\d\d:\d\d)$/.test(VV) && !Number.isNaN(Date.parse(VV))
-     }
- 
-     function yV(VV, GV) {
-       return void 0 === GV || void 0 !== VV.retiresAt && Date.parse(VV.retiresAt) <= Date.parse(GV) ? VV : {
-         ...VV,
-         retiresAt: GV
-       }
-     }
-     const IV = function(VV) {
- ... (670 more removed lines; see GitHub link above)
+       const mi = Wi.filter((ii => {
+         var ui;
+         return (null === (ui = (0, Ri.k)(ii)) || void 0 === ui ? void 0 : ui.scope) === Ui
+       })).length;
+       if (Ui === ei.mb) return 1 === mi ? ii("achievements:toastBackfillAccountOne") : ii("achievements:toastBackfillAccountMany", {
+         count: mi.toLocaleString(ui)
+       });
+       const Gi = li(ii, Ui);
+       return 1 === mi ? ii("achievements:toastBackfillOne", {
+         game: Gi
+       }) : ii("achievements:toastBackfillMany", {
+         count: mi.toLocaleString(ui),
+         game: Gi
+       })
+     }
+ 
+ ... (123 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L705-L808` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/313.js#L343-L345) · [Before (L705-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/313.js#L705-L808)

```diff
-   41952: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => yV,
-       o: () => lV
-     });
-     var kV = FV(2110),
-       iV = FV(4500);
- 
-     function lV(VV) {
-       return null !== function(VV) {
-         return (0, kV.f)(VV)
-       }(VV)
-     }
- 
- ... (88 more removed lines; see GitHub link above)
+   42023: (ii, ui, Ui) => {
+     const ei = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
+     (0, Ui(1470).e)(ei)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L4-L149) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   41979: (VV, GV, FV) => {
+   42034: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Xi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(42039),
+       li = Ui(4724),
+       Gi = Ui(42036),
+       Ii = Ui(1845),
+       vi = Ui(1366);
+     const Si = new Map;
+     const Pi = 128;
+     let Di = 0;
+ 
+ ... (130 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L9` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L151-L154) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L6-L9)

```diff
-       getPlayerAchievementsRequest: () => OV,
-       invalidatePlayerAchievements: () => RV,
-       prefetchPlayerAchievements: () => tV,
-       usePlayerAchievements: () => qV
+       FriendsFeedAchievementIcon: () => Si,
+       getFriendsFeedAchievementDescription: () => Ii,
+       getFriendsFeedAchievementTitle: () => Gi,
+       hasFriendsFeedAchievementIcon: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L11-L25` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L156-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L156-L160) · [Before (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L11-L25)

```diff
-     var kV = FV(76),
-       iV = FV(2269),
-       lV = FV.n(iV),
-       fV = FV(453),
-       KV = FV(472),
-       yV = FV(2461),
-       IV = FV(2019),
-       dV = FV(2284),
-       XV = FV(2279),
-       MV = FV(1472);
-     const LV = new(lV())({
-         ttl: 6e4,
-         max: 100
-       }),
-       jV = new Set;
+     var ei = Ui(42039),
+       Ri = Ui(4724),
+       Wi = Ui(42034),
+       mi = Ui(42036),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L27-L29` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L162-L164) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L27-L29)

```diff
-     function RV() {
-       LV.clear();
-       for (const VV of jV) VV()
+     function Gi(ii) {
+       var ui, Ui;
+       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.title) && void 0 !== ui ? ui : null
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L33-L72` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L168-L169) · [Before (L33-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L33-L72)

```diff
-       var GV, FV, kV;
-       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
-     }
-     const gV = new Set([420, 435]),
-       YV = new WeakSet;
-     const wV = 1500;
- 
-     function oV(VV, GV) {
-       const FV = eV(GV),
-         kV = LV.get(FV);
-       if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
-       const iV = async function(VV, GV) {
-         try {
-           return await VV()
-         } catch (kV) {
-           var FV;
- ... (24 more removed lines; see GitHub link above)
+       var ui, Ui;
+       return null !== (ui = null === (Ui = ei.g.getDefinition(ii)) || void 0 === Ui ? void 0 : Ui.description) && void 0 !== ui ? ui : null
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L76-L84` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L173-L174) · [Before (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L76-L84)

```diff
-       return VV.urlId ? {
-         playerUrlId: VV.urlId
-       } : {
-         playerLowerCaseName: VV.name.toLowerCase()
-       }
-     }
- 
-     function tV(VV, GV) {
-       oV(VV, OV(GV))
+       const ui = (0, Ri.k)(ii);
+       return null !== ui && void 0 !== ei.g.getDefinition(ii) && (0, mi.d)(ui.scope)
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L88-L141` → after: `L178-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L178-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/314.js#L178-L186) · [Before (L88-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/314.js#L88-L141)

```diff
-       const {
-         userContext: GV,
-         isUserContextUpdating: FV
-       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [XV, LV] = (0, kV.useState)(0);
-       return (0, kV.useEffect)((() => {
-         const VV = () => {
-           LV((VV => VV + 1))
-         };
-         return jV.add(VV), () => {
-           jV.delete(VV)
- ... (38 more removed lines; see GitHub link above)
+       let {
+         achievementKey: ui
+       } = ii;
+       const Ui = (0, Ri.k)(ui);
+       return Ui && ei.g.getDefinition(ui) ? (0, li.jsx)(Wi.c, {
+         scope: Ui.scope,
+         id: Ui.name,
+         locked: !1
+       }) : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [314, 315];
+ export const ids = [315];
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L115` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L4) · [Before (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L4-L115)

```diff
-   44450: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       h: () => KV
-     });
-     var kV = FV(4500),
-       iV = FV(1565),
-       lV = FV(41961),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       return `AchievementDifficulty-${VV}`
-     }
- 
-     function yV(VV) {
-       let {
- ... (96 more removed lines; see GitHub link above)
+   42044: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L118-L127` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L8) · [Before (L118-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L118-L127)

```diff
-       i: () => XV,
-       k: () => eV,
-       l: () => KV,
-       p: () => MV,
-       t: () => gV,
-       u: () => YV,
-       v: () => RV,
-       w: () => IV,
-       x: () => jV,
-       z: () => dV
+       f: () => Si
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L146` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L10) · [Before (L129-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L129-L146)

```diff
-     var kV = FV(4500),
-       iV = FV(44417),
-       lV = FV(44462);
- 
-     function fV(VV) {
-       var GV, FV;
-       const kV = VV.filter((VV => null !== VV.unlockedAt)),
-         iV = null !== (GV = kV.at(-1)) && void 0 !== GV ? GV : VV[0],
-         lV = null !== (FV = VV.slice(null === iV.unlockedAt ? 0 : VV.indexOf(iV) + 1).find((VV => null === VV.unlockedAt))) && void 0 !== FV ? FV : null,
-         fV = kV.filter((VV => VV.toClaim));
-       return {
-         key: VV[0].key,
-         tiers: VV,
-         face: iV,
-         next: lV,
-         toClaim: fV
- ... (2 more removed lines; see GitHub link above)
+     var ei = Ui(4729);
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L149-L174` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L13) · [Before (L149-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L149-L174)

```diff
-       if (0 === VV.toClaim.length) return null;
-       const GV = VV.toClaim.filter((VV => VV.claimableHere)),
-         FV = GV.length > 0 ? GV : VV.toClaim;
-       let kV = 0;
-       for (const iV of FV) kV += iV.xp;
-       return {
-         keys: GV.map((VV => VV.key)),
-         xp: kV,
-         rewards: (0, iV.h)(FV.map((VV => VV.reward))),
-         here: GV.length > 0
-       }
-     }
- 
-     function yV(VV) {
-       let GV = null;
-       for (const FV of VV.toClaim) FV.claimableHere && (null === GV || FV.unlockedAt > GV) && (GV = FV.unlockedAt);
- ... (10 more removed lines; see GitHub link above)
+       return Number.isInteger(ii) && ii > 0 && ii <= ei.t
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L177-L192` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L16-L18) · [Before (L177-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L177-L192)

```diff
-     function XV(VV, GV) {
-       const FV = new Map(VV.map((VV => [VV.id, VV]))),
-         kV = new Map;
-       for (const lV of GV) {
-         const VV = lV.ids.flatMap((VV => {
-           var GV;
-           return null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : []
-         }));
-         for (const GV of lV.ids) kV.set(GV, VV)
-       }
-       const iV = [];
-       for (const lV of VV) {
-         const VV = kV.get(lV.id);
-         VV ? VV[0] === lV && iV.push(fV(VV)) : iV.push(fV([lV]))
-       }
-       return iV
+     function Wi(ii, ui, Ui, Wi) {
+       const Gi = (0, ei.ub)(ui);
+       return void 0 === ui.reward || Wi && Ri(ui.reward) || Gi.push(`reward must be an integer 1-${ei.t}, in a set with a reward`), (0, ei.qb)(ii) || Gi.push(`id must match ${ei.f} and not be a prototype key`), ui.progress && (Object.hasOwn(Ui, ui.progress.counter) || Gi.push(`pr … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L196-L212` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L23) · [Before (L196-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L196-L212)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const FV = VV.scopes.filter((VV => VV !== kV.V)),
-         iV = VV => {
-           if (VV.scope === kV.V) return FV.length;
-           const GV = FV.indexOf(VV.scope);
-           return -1 === GV ? FV.length + 1 : GV
-         };
-       return VV.shown.sets.filter((VV => dV(VV, GV))).sort(((VV, GV) => iV(VV) - iV(GV)))
-     }
- 
-     function LV(VV, GV) {
-       return VV.tiers.some((VV => VV.key === GV))
-     }
- 
-     function jV(VV, GV) {
-       var FV;
- ... (1 more removed lines; see GitHub link above)
+       return void 0 === ii || /(Z|[+-]\d\d:\d\d)$/.test(ii) && !Number.isNaN(Date.parse(ii))
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L216-L234` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L27-L29) · [Before (L216-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L216-L234)

```diff
-       return VV.tiers.filter((VV => VV !== GV))
-     }
- 
-     function eV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => LV(VV, GV)))) && void 0 !== FV ? FV : null
-     }
- 
-     function gV(VV) {
-       var GV, FV;
-       let kV = null;
-       for (const fV of VV) {
-         var iV;
-         const {
-           next: VV
-         } = fV;
- ... (3 more removed lines; see GitHub link above)
+       return void 0 === ui || void 0 !== ii.retiresAt && Date.parse(ii.retiresAt) <= Date.parse(ui) ? ii : {
+         ...ii,
+         retiresAt: ui
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L238-L263` → after: `L32-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L32-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L32-L691) · [Before (L238-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L238-L263)

```diff
- 
-     function YV(VV, GV) {
-       var FV, kV, iV, fV, KV;
-       let IV = null;
-       for (const lV of GV) {
-         const VV = yV(lV);
-         null !== VV && (null === IV || VV > IV.at) && (IV = {
-           key: lV.key,
-           at: VV
-         })
-       }
-       if (IV) return IV.key;
-       const dV = null === (FV = GV[0]) || void 0 === FV ? void 0 : FV.face.scope,
-         XV = void 0 !== dV && VV.scopes.includes(dV) ? gV(GV) : null;
-       if (null !== XV) return XV;
-       const MV = null !== (kV = null !== (iV = null !== (fV = GV.find((VV => {
- ... (10 more removed lines; see GitHub link above)
+     const Ii = function(ii) {
+         var ui, Ui, Ii, vi, Si;
+         const Pi = null !== (ui = ii.counters) && void 0 !== ui ? ui : {},
+           Di = function(ii) {
+             const ui = [],
+               Ui = ii.scope === ei.mb;
+             (0, ei.qb)(ii.scope) || ui.push(`scope must match ${ei.f} and not be a prototype key`), Ui !== (ii.games === ei.C) ? ui.push(`games is "${ei.C}" exactly for the ${ei.mb} set`) : 0 === ii.games.length && ui.push("games must list at least one analytics id"), Number.isNa … [truncated]
+             const {
+               seedVersion: Ri = null
+             } = ii;
+             null === Ri || Number.isInteger(Ri) && Ri > 0 || ui.push("seedVersion must be a positive integer");
+             for (const Wi in ii.counters) {
+               (0, ei.qb)(Wi) || ui.push(`counter ${Wi} must match ${ei.f} and not be a prototype key`);
+               const {
+                 kind: Ri = "sum",
+                 mirrorsStat: mi,
+ ... (644 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L265` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L693) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L265)

```diff
-           next: GV
+           set: ui
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L267-L344` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L695-L696) · [Before (L267-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L267-L344)

```diff
-         return null !== GV
-       }))) && void 0 !== kV ? kV : GV[0];
-       return null !== (KV = null === MV || void 0 === MV ? void 0 : MV.key) && void 0 !== KV ? KV : null
-     }
-   },
-   44403: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => XV,
-       d: () => IV,
-       e: () => LV
-     });
-     var kV = FV(76),
-       iV = FV(44411);
- 
-     function lV(VV) {
-       let {
- ... (62 more removed lines; see GitHub link above)
+         return ui.scope
+       }));
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L346-L354` → after: `L698-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L698-L702) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L346-L354)

```diff
-     function LV() {
-       const VV = (0, kV.useContext)(MV),
-         {
-           gameState: GV
-         } = (0, yV.l)(["gameState"]),
-         {
-           hasRecord: FV
-         } = IV();
-       return null !== VV && void 0 !== VV ? VV : "inGame" === GV && FV
+     function Pi(ii, ui) {
+       var Ui;
+       let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const Ri = null === (Ui = vi.find((ui => ui.set.scope === ii))) || void 0 === Ui ? void 0 : Ui.set;
+       return void 0 !== Ri && Object.hasOwn("achievement" === ei ? Ri.achievements : Ri.counters, ui)
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L357` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L705) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L357)

```diff
-   44455: (VV, GV, FV) => {
+   42049: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L359` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L707) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L359)

```diff
-       c: () => XV,
+       b: () => li,
```

#### 15. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L361-L365` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L709-L710) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L361-L365)

```diff
-       h: () => oV,
-       i: () => YV,
-       k: () => gV,
-       o: () => eV,
-       p: () => OV
+       g: () => Gi,
+       j: () => Wi
```

#### 16. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L367-L388` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L712-L713) · [Before (L367-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L367-L388)

```diff
-     var kV = FV(76),
-       iV = FV(4500),
-       lV = FV(44458),
-       fV = FV(41961),
-       KV = FV(44462);
-     const yV = 6e4,
-       IV = 60 * yV,
-       dV = 24 * IV;
- 
-     function XV(VV, GV) {
-       const FV = VV - GV;
-       return FV <= 0 ? null : FV >= dV ? {
-         unit: "days",
-         count: Math.floor(FV / dV)
-       } : FV >= IV ? {
-         unit: "hours",
- ... (6 more removed lines; see GitHub link above)
+     var ei = Ui(2080),
+       Ri = Ui(4729);
```

#### 17. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L391-L402` → after: `L716-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L716-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L716-L718) · [Before (L391-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L391-L402)

```diff
-       let {
-         retiresAt: GV
-       } = VV;
-       return void 0 === GV ? null : Date.parse(GV)
-     }
- 
-     function LV(VV) {
-       return VV.hidesCountdown ? null : MV(VV)
-     }
- 
-     function jV(VV, GV) {
-       return (0, iV.Z)(VV, GV) ? null : LV(VV)
+       return null !== function(ii) {
+         return (0, ei.f)(ii)
+       }(ii)
```

#### 18. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L406-L440` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L722) · [Before (L406-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L406-L440)

```diff
-       let FV = null;
-       for (const kV of VV.tiers) {
-         const VV = null === kV.unlockedAt ? jV(kV.definition, GV) : null;
-         null !== VV && (null === FV || VV < FV) && (FV = VV)
-       }
-       return FV
-     }
- 
-     function eV(VV) {
-       const GV = Object.values(VV.achievements).map((VV => {
-         var GV;
-         return null !== (GV = LV(VV)) && void 0 !== GV ? GV : Number.NaN
-       }));
-       return GV.length > 0 && !Number.isNaN(GV[0]) && GV.every((VV => VV === GV[0])) ? GV[0] : null
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       return Wi(ui) ? (0, Ri.fb)(ii) : 0
```

#### 19. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L444-L465` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L726) · [Before (L444-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L444-L465)

```diff
-       const kV = Object.keys(GV.achievements).filter((VV => (0, iV.Z)(GV.achievements[VV], FV))).map((FV => (0, KV.k)(VV, GV, FV))).filter((VV => null !== VV.unlockedAt)),
-         fV = Object.keys(GV.counters).map((VV => ({
-           counter: VV,
-           ids: (0, iV.H)(GV, VV)
-         })));
-       return (0, lV.i)(kV, fV)
-     }
- 
-     function oV(VV, GV) {
-       const FV = [],
-         kV = [];
-       for (const iV of VV.shown.sets) {
-         const fV = wV(VV, iV, GV);
-         0 !== fV.length && ((0, lV.z)(iV, GV) ? FV.push(...fV) : kV.push({
-           set: iV,
-           badges: fV
- ... (6 more removed lines; see GitHub link above)
+       return null !== ui || mi(ii, Ui) > 0
```

#### 20. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L469-L482` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L730-L733) · [Before (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L469-L482)

```diff
-       const [GV, FV] = (0, kV.useState)(Date.now);
-       let lV = Number.POSITIVE_INFINITY;
-       for (const kV of VV)
-         for (const VV of Object.values(kV.achievements)) {
-           const FV = (0, iV.Z)(VV, GV) ? null : MV(VV);
-           lV = Math.min(lV, null !== FV && void 0 !== FV ? FV : Number.POSITIVE_INFINITY)
-         }
-       return (0, kV.useEffect)((() => {
-         if (lV === Number.POSITIVE_INFINITY) return;
-         const VV = setTimeout((() => {
-           FV(Date.now())
-         }), Math.min(yV, lV - GV));
-         return () => {
-           clearTimeout(VV)
+       let ui = null;
+       for (const {
+           startsAtMs: Ui,
+           endsAtMs: Ri
```

#### 21. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L484` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L735-L737) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L484)

```diff
-       }), [GV, lV]), GV
+         of ei.k)
+         for (const ei of [Ui, Ri]) ei > ii && (null === ui || ei < ui) && (ui = ei);
+       return ui
```

#### 22. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L487` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L740) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L487)

```diff
-   44462: (VV, GV, FV) => {
+   42039: (ii, ui, Ui) => {
```

#### 23. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L489-L498` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L742-L743) · [Before (L489-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L489-L498)

```diff
-       e: () => jV,
-       f: () => qV,
-       i: () => gV,
-       k: () => LV,
-       n: () => eV,
-       r: () => wV,
-       s: () => RV,
-       u: () => tV,
-       x: () => oV,
-       y: () => TV
+       c: () => li,
+       g: () => Gi
```

#### 24. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L500-L519` → after: `L745-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L745-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L745-L756) · [Before (L500-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L500-L519)

```diff
-     var kV = FV(162),
-       iV = FV(4500),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(44382),
-       yV = FV(41541),
-       IV = FV(4489);
-     const dV = new Map;
- 
-     function XV(VV) {
-       let GV = dV.get(VV);
-       if (!GV) {
-         GV = new Map;
-         for (const FV of (0, iV.P)(VV)) FV.ids.forEach(((VV, kV) => {
-           GV.set(VV, {
-             index: kV + 1,
- ... (4 more removed lines; see GitHub link above)
+     var ei = Ui(4724),
+       Ri = Ui(4729),
+       Wi = Ui(42044),
+       mi = Ui(42049);
+     class li {
+       constructor(ii) {
+         this.sets = ii, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const ui = ii.filter((ii => ii.games === Ri.C));
+         if (1 !== ui.length) throw new Error(`Expected one global achievement set, got ${ui.length}`);
+         this.globalSet = ui[0];
+         for (const Ui of ii) this.add(Ui);
+         for (const Ui of this.setsByGame.values()) Ui.sort(((ii, ui) => ii.games.length - ui.games.length))
```

#### 25. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L521-L563` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L758-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L758-L765) · [Before (L521-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L521-L563)

```diff
-       return GV
-     }
- 
-     function MV(VV, GV) {
-       var FV;
-       const kV = null === (FV = GV.progress) || void 0 === FV ? void 0 : FV.counter;
-       return VV.scope === iV.V && void 0 !== kV && iV.w.includes(kV)
-     }
- 
-     function LV(VV, GV, FV) {
-       var KV, yV, IV, dV;
-       const LV = GV.achievements[FV],
-         jV = (0, lV.g)(GV.scope, FV),
-         RV = Object.hasOwn(VV.unlocks, jV) ? VV.unlocks[jV] : null,
-         eV = VV.unclaimed.includes(jV),
-         gV = null !== (KV = null === (yV = LV.progress) || void 0 === yV ? void 0 : yV.target) && void 0 !== KV ? KV : 0,
- ... (27 more removed lines; see GitHub link above)
+       add(ii) {
+         if (this.setByScope.has(ii.scope) || (0, ei.g)(ii.scope)) throw new Error(`Achievement set scope ${ii.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(ii.scope, ii), ii.games !== Ri.C)
+           for (const Ui of ii.games) {
+             var ui;
+             const ei = null !== (ui = this.setsByGame.get(Ui)) && void 0 !== ui ? ui : [];
+             ei.push(ii), this.setsByGame.set(Ui, ei)
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L565-L590` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L767-L769) · [Before (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L565-L590)

```diff
-     }
- 
-     function jV(VV, GV, FV) {
-       var iV, lV;
-       const IV = (0, kV.h)();
-       for (const kV of GV.achUnlocked) IV[kV] = 0;
-       return {
-         hasRecord: !0,
-         releasedScopes: FV,
-         shown: (0, KV.e)(fV.e, FV).shown,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: IV,
-         claims: IV,
-         counters: (0, kV.h)(),
-         xp: null !== (iV = VV.achXp) && void 0 !== iV ? iV : 0,
- ... (10 more removed lines; see GitHub link above)
+       getAchievementSet(ii) {
+         var ui;
+         return null !== (ui = this.setByScope.get(ii)) && void 0 !== ui ? ui : null
```

#### 27. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L592-L604` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L771) · [Before (L592-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L592-L604)

```diff
-     }
- 
-     function RV(VV, GV) {
-       var FV, iV, lV;
-       return null !== (FV = (0, kV.d)(null !== (iV = null === (lV = VV.otherPlayer) || void 0 === lV ? void 0 : lV.secrets) && void 0 !== iV ? iV : {}, GV)) && void 0 !== FV ? FV : 0
-     }
- 
-     function eV(VV) {
-       const GV = new Map;
-       for (const {
-           definition: kV
-         }
-         of VV) {
+       getAchievementSetsForGame(ii) {
```

#### 28. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L606` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L773) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L606)

```diff
-         if (kV.hint) GV.set(kV.hint, (null !== (FV = GV.get(kV.hint)) && void 0 !== FV ? FV : 0) + 1)
+         return null !== (ui = this.setsByGame.get(ii)) && void 0 !== ui ? ui : []
```

#### 29. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L608-L637` → after: `L775-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L775-L777) · [Before (L608-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L608-L637)

```diff
-       return [...GV]
-     }
- 
-     function gV(VV, GV) {
-       const FV = (0, lV.n)(GV),
-         kV = FV && VV.shown.getAchievementSet(FV.scope);
-       return kV && Object.hasOwn(kV.achievements, FV.name) ? LV(VV, kV, FV.name) : null
-     }
- 
-     function YV(VV, GV) {
-       return (0, IV.i)(GV) || Object.hasOwn(VV.unlocks, GV)
-     }
- 
-     function wV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return Object.keys(GV.achievements).map((FV => LV(VV, GV, FV))).filter((GV => YV(VV, GV.key) && (!(0, iV.Z)(GV.definition, FV) || null !== GV.unlockedAt)))
- ... (14 more removed lines; see GitHub link above)
+       getModeKey(ii) {
+         var ui, Ui;
+         return null !== (ui = null === (Ui = this.getAchievementSetsForGame(ii)[0]) || void 0 === Ui ? void 0 : Ui.scope) && void 0 !== ui ? ui : ii
```

#### 30. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L639-L650` → after: `L779-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L779-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L779-L782) · [Before (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L639-L650)

```diff
-       return kV = Math.min(yV.length, kV + RV(VV, GV.scope)), {
-         scope: GV.scope,
-         unlocked: kV,
-         total: yV.length,
-         toClaim: VV.unclaimed.filter((VV => {
-           const FV = (0, lV.n)(VV);
-           return (null === FV || void 0 === FV ? void 0 : FV.scope) === GV.scope && yV.includes(FV.name)
-         })).length,
-         earnedXp: fV,
-         totalXp: KV,
-         fraction: 0 === yV.length ? 0 : kV / yV.length,
-         mastered: yV.length > 0 && kV === yV.length
+       getDefinition(ii) {
+         const ui = (0, ei.k)(ii),
+           Ui = ui && this.getAchievementSet(ui.scope);
+         return Ui && Object.hasOwn(Ui.achievements, ui.name) ? Ui.achievements[ui.name] : null
```

#### 31. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L652-L744` → after: `L784-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L784-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L784-L793) · [Before (L652-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L652-L744)

```diff
-     }
- 
-     function OV(VV) {
-       return null === VV.progress ? 0 : VV.progress.value / VV.progress.target
-     }
- 
-     function tV(VV) {
-       return null === VV.unlockedAt && !VV.hidden && !(0, iV.Z)(VV.definition) && null !== VV.progress && VV.progress.value > 0
-     }
- 
-     function qV(VV, GV) {
-       return OV(GV) - OV(VV) || VV.xp - GV.xp
-     }
-     const AV = [
-       [10, "X"],
-       [9, "IX"],
- ... (77 more removed lines; see GitHub link above)
+       getReward(ii) {
+         const ui = (0, ei.k)(ii),
+           Ui = ui && this.getAchievementSet(ui.scope);
+         return Ui ? (0, Ri.Y)(Ui, ui.name) : null
+       }
+       givesClaimAt(ii, ui) {
+         const Ui = this.getDefinition(ii);
+         return null !== Ui && (0, mi.b)(Ui, this.getReward(ii), ui)
+       }
+       isClaimableIn(ii, ui) {
```

#### 32. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L746-L756` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L795-L797) · [Before (L746-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L746-L756)

```diff
-         ! function(VV) {
-           VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
-         }(VV), (null === (GV = LV.get(FV)) || void 0 === GV ? void 0 : GV.response) === iV && LV.delete(FV)
-       })), iV
-     }
- 
-     function OV(VV) {
-       return VV.urlId ? {
-         playerUrlId: VV.urlId
-       } : {
-         playerLowerCaseName: VV.name.toLowerCase()
+         if (null === this.getReward(ii)) return !0;
+         const Ri = null === (Ui = (0, ei.k)(ii)) || void 0 === Ui ? void 0 : Ui.scope;
+         return void 0 !== Ri && ui.includes(Ri)
```

#### 33. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L758-L817` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L799-L800) · [Before (L758-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L758-L817)

```diff
-     }
- 
-     function tV(VV, GV) {
-       oV(VV, OV(GV))
-     }
- 
-     function qV(VV) {
-       const {
-         userContext: GV,
-         isUserContextUpdating: FV
-       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
- ... (44 more removed lines; see GitHub link above)
+       getKnownKeys(ii) {
+         return ii.filter((ii => null !== this.getDefinition(ii)))
```

#### 34. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L820-L839` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L803-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/315.js#L803-L809) · [Before (L820-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/315.js#L820-L839)

```diff
-   },
-   42505: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => iV,
-       h: () => kV,
-       l: () => KV
-     });
-     const kV = "Plugin|Achievements",
-       iV = 8,
-       lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV && !Array.isArray(VV)
-     }
- 
-     function KV(VV) {
- ... (4 more removed lines; see GitHub link above)
+     const Gi = new li(Wi.b.map((ii => {
+       let {
+         set: ui
+       } = ii;
+       return ui
+     })).sort(((ii, ui) => Number(ui.games === Ri.C) - Number(ii.games === Ri.C) || (ii.scope < ui.scope ? -1 : ii.scope > ui.scope ? 1 : 0))))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L10` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L4-L9) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L4-L10)

```diff
-   41993: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => dV,
-       f: () => KV,
-       j: () => IV,
-       m: () => yV,
-       o: () => wV
+   42068: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getPlayerAchievementsRequest: () => Oi,
+       invalidatePlayerAchievements: () => Xi,
+       prefetchPlayerAchievements: () => ti,
+       usePlayerAchievements: () => Ti
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L12-L39` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L11-L29) · [Before (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L12-L39)

```diff
-     var kV = FV(479),
-       iV = FV(2435),
-       lV = FV(7867);
-     class fV {
-       constructor(VV, GV) {
-         this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
-       }
-       push(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FV = this.data,
-           kV = this.next * this.width;
-         for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (12 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(2240),
+       Wi = Ui.n(Ri),
+       mi = Ui(433),
+       li = Ui(458),
+       Gi = Ui(2396),
+       Ii = Ui(1996),
+       vi = Ui(2248),
+       Si = Ui(2246),
+       Pi = Ui(1397);
+     const Di = new(Wi())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Zi = new Set;
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L77` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L33-L34) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L77)

```diff
-       return "js" === VV ? dV.jsClient : dV.wasmClient
+       var ui, Ui, ei;
+       return `${null!==(ui=ii.playerUrlId)&&void 0!==ui?ui:""}|${null!==(Ui=ii.playerLowerCaseName)&&void 0!==Ui?Ui:""}|${null!==(ei=ii.achScope)&&void 0!==ei?ei:""}|${!0===ii.achAll}`
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L79-L82` → after: `L36-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L36-L72) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L79-L82)

```diff
-     class YV {
-       constructor() {
-         this.steps = new fV(KV, XV), this.events = new fV(LV.length, XV), this.frames = new fV(jV.length, XV), this.cameraSets = new fV(lV.t, 256), this.changes = new fV(eV.length, 256)
-       }
+     const zi = new Set([420, 435]),
+       Yi = new WeakSet;
+     const di = 1500;
+ 
+     function si(ii, ui) {
+       const Ui = Qi(ui),
+         ei = Di.get(Ui);
+       if ((null === ei || void 0 === ei ? void 0 : ei.userContext) === ii) return ei.response;
+       const Ri = async function(ii, ui) {
+         try {
+           return await ii()
+         } catch (ei) {
+           var Ui;
+           if (!(ei instanceof mi.d) || 429 !== ei.httpCode) throw ei;
+           if (await (0, li.I)((0, vi.i)(Math.max(di, null !== (Ui = ei.retryAfterMs) && void 0 !== Ui ? Ui : 0))), !ui()) throw Yi.add(ei), ei;
+           return ii()
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L200` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L76-L80) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L200)

```diff
-       return (0, lV.A)(VV).toFixed(1)
+       return ii.urlId ? {
+         playerUrlId: ii.urlId
+       } : {
+         playerLowerCaseName: ii.name.toLowerCase()
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L204-L211` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L84) · [Before (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L204-L211)

```diff
-       return `camera set by ${fV.get(VV[GV+1])}: heading ${`${KV(VV[GV+2])} -> ${KV(VV[GV+4])}`} deg, pitch ${`${KV(VV[GV+3])} -> ${KV(VV[GV+5])}`} deg, at ${VV[GV].toFixed(1)} ms`
-     }
-     var IV = FV(41993),
-       dV = FV(1266);
-     const XV = 2;
- 
-     function MV(VV) {
-       return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
+       si(ii, Oi(ui))
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L215-L219` → after: `L88-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L88-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/316.js#L88-L140) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/316.js#L215-L219)

```diff
-       return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
-     }
-     class jV {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.XGV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Kj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Pi.d)(), Ri = null === ii || void 0 === ii ? void 0 : ii.playerUrlId, Wi = null === ii || void 0 === ii ? void 0 : ii.playerLowerCaseName, mi = null === ii || void 0 === ii ? void 0 : ii.achScope, li = null === ii || void 0 === ii ? void 0 : ii.achAll, Gi = ii && Qi … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [Si, Di] = (0, ei.useState)(0);
+       return (0, ei.useEffect)((() => {
+         const ii = () => {
+           Di((ii => ii + 1))
+         };
+         return Zi.add(ii), () => {
+           Zi.delete(ii)
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L2)

```diff
- export const ids = [317];
+ export const ids = [316, 317];
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   42008: (VV, GV, FV) => {
+   44410: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L6)

```diff
-       showInterestPopup: () => yV
+       e: () => Gi,
+       g: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L13` → after: `L9-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L9-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L9-L298) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L8-L13)

```diff
-     FV(7137);
-     var kV = FV(76),
-       iV = FV(1863),
-       lV = FV(7142),
-       fV = FV(6735),
-       KV = FV(1444);
+     var ei = Ui(4729),
+       Ri = Ui(1470),
+       Wi = Ui(42056),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       return `AchievementDifficulty-${ii}`
+     }
+ 
+     function Gi(ii) {
+       let {
+         difficulty: ui,
+         labelShown: Ui = !0
+       } = ii;
+       const {
+         t: Gi
+ ... (274 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L16-L31` → after: `L301-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L301-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L301-L439) · [Before (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L16-L31)

```diff
-       const VV = {
-         saved: !1
-       };
-       return iV.NotificationProvider.showCustomPopup({
-         body: GV => (0, KV.jsx)(IV, {
-           onSave: FV => {
-             VV.saved = !0, (0, fV.k)(FV), GV()
-           },
-           onSkip: GV
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           VV.saved || (0, fV.o)("popup")
-         }
+       const [ii, ui] = (0, ei.useState)((() => Ri.achievementClientState.getSnapshot()));
+       return (0, ei.useEffect)((() => (ui(Ri.achievementClientState.getSnapshot()), Ri.achievementClientState.subscribe((() => {
+         ui(Ri.achievementClientState.getSnapshot())
+       })))), []), ii
+     }
+     const vi = new class {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = ii, this.now = ui, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(ii) {
+         return this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L35-L39` → after: `L443-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L443-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L443-L475) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L35-L39)

```diff
-     function IV(VV) {
-       let {
-         onSave: GV,
-         onSkip: FV
-       } = VV;
+     function di(ii, ui, Ui) {
+       const ei = Object.keys(ui.achievements).filter((ii => (0, Ri.nb)(ui.achievements[ii], Ui))).map((Ui => (0, li.o)(ii, ui, Ui))).filter((ii => null !== ii.unlockedAt)),
+         mi = Object.keys(ui.counters).map((ii => ({
+           counter: ii,
+           ids: (0, Ri.S)(ui, ii)
+         })));
+       return (0, Wi.f)(ei, mi)
+     }
+ 
+     function si(ii, ui) {
+       const Ui = [],
+         ei = [];
+       for (const Ri of ii.shown.sets) {
+         const mi = di(ii, Ri, ui);
+         0 !== mi.length && ((0, Wi.E)(Ri, ui) ? Ui.push(...mi) : ei.push({
+           set: Ri,
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L41-L48` → after: `L477-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L477-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/317.js#L477-L839) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/317.js#L41-L48)

```diff
-         (0, fV.h)()
-       }), []), (0, KV.jsx)(lV.c, {
-         onSave: GV,
-         onSkip: FV,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         if (Wi === Number.POSITIVE_INFINITY) return;
+         const ii = setTimeout((() => {
+           Ui(Date.now())
+         }), Math.min(Gi, Wi - ui));
+         return () => {
+           clearTimeout(ii)
+         }
+       }), [ui, Wi]), ui
+     }
+   },
+   44425: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => si,
+       E: () => gi,
+       d: () => Zi,
+       h: () => Ti,
+ ... (347 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L4-L183) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   42044: (VV, GV, FV) => {
+   42084: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => vi,
+       e: () => li,
+       h: () => Ii,
+       k: () => Gi,
+       l: () => di
+     });
+     var ei = Ui(467),
+       Ri = Ui(2373),
+       Wi = Ui(8128);
+     class mi {
+       constructor(ii, ui) {
+         this.width = ii, this.capacity = ui, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ii * ui)
+       }
+       push(ii) {
+ ... (164 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L185-L188) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L6)

```diff
-       PartyStripFigures: () => oV
+       LOOK_DEBUG_HEADER: () => Si,
+       endLookDebugTake: () => Yi,
+       saveLookCapture: () => di,
+       startLookDebug: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L19` → after: `L190-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L190-L214) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L8-L19)

```diff
-     var kV = FV(76),
-       iV = FV(7227),
-       lV = FV(39350),
-       fV = FV(42049),
-       KV = FV(42065),
-       yV = FV(7220),
-       IV = FV(41492),
-       dV = FV(41500),
-       XV = FV(7223);
- 
-     function MV(VV) {
-       return (0, IV.c)(VV)
+     var ei = Ui(8128),
+       Ri = Ui(1653),
+       Wi = Ui(2573);
+     const mi = new Map(Object.entries(ei.x).map((ii => {
+       let [ui, Ui] = ii;
+       return [Ui, ui]
+     })));
+ 
+     function li(ii) {
+       return (0, Wi.u)(ii).toFixed(1)
+     }
+ 
+     function Gi(ii, ui) {
+       return `camera set by ${mi.get(ii[ui+1])}: heading ${`${li(ii[ui+2])} -> ${li(ii[ui+4])}`} deg, pitch ${`${li(ii[ui+3])} -> ${li(ii[ui+5])}`} deg, at ${ii[ui].toFixed(1)} ms`
+     }
+     var Ii = Ui(42084),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L22-L121` → after: `L217-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L217-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L217-L264) · [Before (L22-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L22-L121)

```diff
-       constructor(VV, GV, FV) {
-         this.container = VV, this.onDone = FV, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.PX = () => {
-           this.frame++;
-           let VV = !1,
-             GV = 0;
-           if (this.keys.forEach(((FV, kV) => {
-               var iV;
-               if (void 0 !== XV.f.current().still(FV)) return;
-               GV++;
-               const lV = function(VV, GV, FV) {
-                 const kV = VV.getBoundingClientRect(),
-                   iV = kV.left + GV * kV.width / FV,
-                   lV = kV.left + (GV + 1) * kV.width / FV,
-                   fV = (iV + lV) / 2;
-                 let KV = null;
-                 for (const RV of VV.querySelectorAll("canvas")) {
- ... (84 more removed lines; see GitHub link above)
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.Fii = 0, this.pastLimit = 0, this.lockSkips = 0, this.KD = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.Fii > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+         return this.Fii > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L123-L155` → after: `L266-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L266-L294) · [Before (L123-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L123-L155)

```diff
-           return null !== (GV = FV.get(VV.name)) && void 0 !== GV ? GV : null
-         }))
-       }), [VV, FV])
-     }
-     var wV = FV(1444);
-     const oV = (0, kV.memo)((function(VV) {
-       let {
-         people: GV,
-         onShown: FV,
-         onStills: IV
-       } = VV;
-       const dV = (0, kV.useRef)(null),
-         XV = (0, kV.useRef)(FV);
-       XV.current = FV;
-       const MV = (0, kV.useRef)(!1),
-         jV = (0, kV.useRef)(null),
- ... (17 more removed lines; see GitHub link above)
+           const Ui = null !== document.pointerLockElement;
+           if (Ii.l.mouseMove(ii, Ui), !this.topicOn) return;
+           const ei = this.tally,
+             {
+               movementX: Ri,
+               movementY: Wi
+             } = ii;
+           ei.events++, ei.pointers.set(this.pointerType, (null !== (ui = ei.pointers.get(this.pointerType)) && void 0 !== ui ? ui : 0) + 1);
+           const mi = Math.max(Math.abs(Ri), Math.abs(Wi));
+           ei.eventMax = Math.max(ei.eventMax, mi), mi > 0 && ("touch" !== this.pointerType || this.pointerMoved) && ei.pointerMoves++, mi >= 200 && (ei.bigEvents++, this.eventOutlier(`big mousemove (${Ri}, ${Wi}) at ${Di(ii.timeStamp)} ms, lock ${Ui?"held":"free"}`))
+         }, this.onLockChange = () => {
+           const ii = document.pointerLockElement;
+           ii ? Ii.l.lockGained() : Ii.l.change(Ii.b.lockLost), this.topicOn && (0, Ri.m)("look", `pointer lock ${ii?`gained (${ii.tagName.toLowerCase()})`:"lost"} at ${Di(performance.now())} ms`)
+         }, this.onLockError = () => {
+           Ii.l.change(Ii.b.lockError), this.topicOn && (0, Ri.m)("look", `pointer lock request failed at ${Di(performance.now())} ms`)
+         }, this.onVisibility = () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L157-L175` → after: `L296-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L296-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L296-L370) · [Before (L157-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L157-L175)

```diff
-         }), [eV]),
-         oV = void 0 !== IV,
-         OV = YV(GV, !oV),
-         tV = (0, kV.useMemo)((() => void 0 === OV ? gV : {
-           ...gV,
-           emotes: OV
-         }), [gV, OV]);
-       return (0, KV.e)(dV, lV.e, tV), (0, kV.useEffect)((() => {
-         var VV;
-         MV.current = !1, null === (VV = XV.current) || void 0 === VV || VV.call(XV, !1)
-       }), [gV]), (0, kV.useEffect)((() => {
-         if (!oV) return;
-         const VV = new LV(dV.current, GV, IV);
-         return MV.current && VV.drawn(), jV.current = VV, () => {
-           VV.stop(), jV.current = null
-         }
- ... (3 more removed lines; see GitHub link above)
+           const ui = ii.looked > 0 ? ii.dtSum / ii.looked : NaN,
+             Ui = [`${ii.frames} frames (${ii.looked} looked, ${ii.idle} idle${"wasm"===Ii.l.client?`, ${ii.KD} carried`:""})`, `dt avg ${Di(ui)} min ${Di(ii.dtMin)} max ${Di(ii.dtMax)}, ${ii.longFrames} long`, `${ii.events} mousemoves (max ${Pi(ii.eventMax)} px, ${ii.bigEvents} b … [truncated]
+           ii.dropped > 0 && Ui.push(`${ii.dropped} doubled spike copies dropped`), ii.cameraSets > 0 && Ui.push(`${ii.cameraSets} camera sets`), ii.cameraSetsLost > 0 && Ui.push(`${ii.cameraSetsLost} camera set records lost`), ii.lost > 0 && Ui.push(`${ii.lost} records lost`), ii … [truncated]
+           const ei = [];
+           ii.events > 0 && ei.push(`moves by pointer: ${Array.from(ii.pointers,(ii=>{let[ui,Ui]=ii;return`${ui} ${Ui}`})).join(", ")}`), "wasm" === Ii.l.client && ei.push(`menu ${ii.menuFrames}, frozen ${ii.frozenFrames}, lockless ${ii.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }
+       }
+       start(ii, ui) {
+         if (Ii.l.start(ii, null !== document.pointerLockElement), this.takes = ui, this.topicOn) {
+           const {
+             screen: ui
+           } = window;
+           (0, Ri.m)("look", `start: ${ii} client, dpr ${window.devicePixelRatio}, screen ${ui.width}x${ui.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+         }
+         if (!this.started) {
+           if (this.started = !0, (0, vi.e)("mousemove", this.onMouseMove), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror" … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L177-L261` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/318.js#L372) · [Before (L177-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/318.js#L177-L261)

```diff
-     }))
-   },
-   42065: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV
-     });
-     var kV = FV(76),
-       iV = FV(5753);
- 
-     function lV(VV, GV, FV) {
-       const lV = (0, kV.useRef)(null),
-         {
-           width: fV,
-           height: KV
-         } = (0, iV.d)(VV);
-       (0, kV.useEffect)((() => {
- ... (69 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/319.js#L4-L6)

```diff
-   54437: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       PostMatchWinners: () => LV
+   42096: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       showInterestPopup: () => Gi
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L65` → after: `L8-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L8-L31) · [Before (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/319.js#L8-L65)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(39350),
-       KV = FV(42049),
-       yV = FV(42065),
-       IV = FV(2696),
-       dV = FV(10189),
-       XV = FV(10187),
-       MV = FV(1444);
-     const LV = (0, kV.memo)((function(VV) {
-       var GV, FV;
-       let {
-         view: iV
-       } = VV;
-       const LV = (0, IV.i)("players"),
- ... (42 more removed lines; see GitHub link above)
+     Ui(7399);
+     var ei = Ui(80),
+       Ri = Ui(1803),
+       Wi = Ui(7404),
+       mi = Ui(7026),
+       li = Ui(1366);
+ 
+     function Gi() {
+       const ii = {
+         saved: !1
+       };
+       return Ri.NotificationProvider.showCustomPopup({
+         body: ui => (0, li.jsx)(Ii, {
+           onSave: Ui => {
+             ii.saved = !0, (0, mi.m)(Ui), ui()
+           },
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L114-L144` → after: `L35-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L35-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/319.js#L35-L46) · [Before (L114-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/319.js#L114-L144)

```diff
-     function fV(VV, GV, FV) {
-       return {
-         vV: 3200,
-         loop: !0,
-         PV: {
-           Root: {
-             timeline: [0, .5, 1].map((VV => ({
-               timeFraction: VV,
-               position: {
-                 xV: "catmull-rom-spline",
-                 point: [0, .5 === VV ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((VV => ({
- ... (15 more removed lines; see GitHub link above)
+     function Ii(ii) {
+       let {
+         onSave: ui,
+         onSkip: Ui
+       } = ii;
+       return (0, ei.useEffect)((() => {
+         (0, mi.i)()
+       }), []), (0, li.jsx)(Wi.b, {
+         onSave: ui,
+         onSkip: Ui,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L4-L179) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   42055: (VV, GV, FV) => {
+   42138: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       PartyStripFigures: () => si
+     });
+     var ei = Ui(80),
+       Ri = Ui(7465),
+       Wi = Ui(39387),
+       mi = Ui(42145),
+       li = Ui(42167),
+       Gi = Ui(7458),
+       Ii = Ui(41589),
+       vi = Ui(41600),
+       Si = Ui(7462);
+ 
+     function Pi(ii) {
+       return (0, Ii.e)(ii)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6-L7` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L181) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/320.js#L6-L7)

```diff
-       d: () => iV,
-       g: () => lV
+       d: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L9` → after: `L183-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L183-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L183-L211) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/320.js#L9)

```diff
-     const kV = new WeakMap;
+     var ei = Ui(80),
+       Ri = Ui(6035);
+ 
+     function Wi(ii, ui, Ui) {
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
+         }
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L12-L87` → after: `L214-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L214-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L214-L251) · [Before (L12-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/320.js#L12-L87)

```diff
-       return kV.set(VV, GV), VV
-     }
- 
-     function lV(VV) {
-       var GV;
-       return null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
-     }
-   },
-   42060: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV
-     });
-     let kV = function(VV) {
-         return VV[VV.Linear = 0] = "Linear", VV[VV.CatmullRomSpline = 1] = "CatmullRomSpline", VV
-       }({}),
-       iV = function(VV) {
- ... (60 more removed lines; see GitHub link above)
+       let [Ui, ei, Ri] = ii;
+       return [0, .5, 1].map((ii => ({
+         timeFraction: ii,
+         rotation: {
+           Fe: "catmull-rom-spline",
+           point: [Ui, ei, Ri + (.5 === ii ? ui : 0)]
+         }
+       })))
+     }
+ 
+     function mi(ii, ui, Ui) {
+       return {
+         Ne: 3200,
+         loop: !0,
+         Ke: {
+           Root: {
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L90-L316` → after: `L254-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L254-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/320.js#L254-L261) · [Before (L90-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/320.js#L90-L316)

```diff
-         const lV = [];
-         for (let IV = 0; IV < iV.length; IV++) {
-           var fV, KV, yV;
-           const VV = iV[IV],
-             GV = null !== (fV = iV[IV - 1]) && void 0 !== fV ? fV : VV,
-             kV = null !== (KV = iV[IV + 1]) && void 0 !== KV ? KV : VV,
-             dV = null !== (yV = iV[IV + 2]) && void 0 !== yV ? yV : kV;
-           lV.push({
-             ...VV,
-             ...FV(GV.post, GV.timeFraction, VV.post, VV.timeFraction, kV.pre, kV.timeFraction, dV.pre, dV.timeFraction)
-           })
-         }
-         return lV
-       }
-       createAnimationFrameWithoutPrecomputes(VV, GV, FV) {
-         let kV, iV, lV = null;
- ... (211 more removed lines; see GitHub link above)
+       }
+     }
+     const li = mi([0, 0, 0], [0, 0, 0], .07),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
+       Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   42077: (VV, GV, FV) => {
+   54736: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       PostMatchWinners: () => Di
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(39387),
+       li = Ui(42145),
+       Gi = Ui(42167),
+       Ii = Ui(2659),
+       vi = Ui(10405),
+       Si = Ui(10403),
+       Pi = Ui(1366);
+     const Di = (0, ei.memo)((function(ii) {
+       var ui, Ui;
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L71) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       settleGuestBackupConflict: () => LV
+       d: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L34` → after: `L73-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L73-L85) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L8-L34)

```diff
-     var kV = FV(1227),
-       iV = FV(2575),
-       lV = FV(1699),
-       fV = FV(2531),
-       KV = FV(21),
-       yV = FV(2998),
-       IV = FV(1572),
-       dV = FV(1156),
-       XV = FV(1475),
-       MV = FV(3011);
-     async function LV() {
-       try {
-         await fV.d;
-         const GV = await XV.userContextManager.getCurrentUserContext(),
-           FV = dV.c.heldConflict();
-         if (null === FV) return;
- ... (11 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(6035);
+ 
+     function Wi(ii, ui, Ui) {
+       const Wi = (0, ei.useRef)(null),
+         {
+           width: mi,
+           height: li
+         } = (0, Ri.b)(ii);
+       (0, ei.useEffect)((() => {
+         const Ui = ui(ii.current);
+         return Wi.current = Ui, () => {
+           Ui.close(), Wi.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L36-L39` → after: `L87-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L87-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L87-L141) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L36-L39)

```diff
-         await async function(VV, GV) {
-           if ("reason" in GV) {
-             var FV;
-             return "hasProgress" === GV.reason && (null === (FV = dV.c.heldConflict()) || void 0 === FV ? void 0 : FV.pageAccountId) !== VV.pageAccountId ? void RV("held", VV) : (await dV.c.settle(), void RV("hasProgress" === GV.reason ? "tX" : GV.reason, VV))
+       }), [ii, ui]), (0, ei.useEffect)((() => {
+         mi <= 0 || li <= 0 || Wi.current.resize(mi, li)
+       }), [mi, li]), (0, ei.useEffect)((() => {
+         Wi.current.show(Ui)
+       }), [Ui])
+     }
+   },
+   42145: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Pi,
+       f: () => Si,
+       j: () => Gi
+     });
+     var ei = Ui(42159),
+       Ri = Ui(42154);
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L41-L56` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L143) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L41-L56)

```diff
-           if (!jV(await XV.userContextManager.getCurrentUserContext(), VV)) return void RV("held", VV);
-           const {
-             backup: kV
-           } = VV;
-           RV("yielded", VV);
-           const {
-             gameAccountReleased: iV
-           } = GV, lV = await (0, MV.h)(kV, {
-             leftKeepsGameAccount: !iV,
-             gameAccountReleased: iV
-           });
-           if (lV !== kV.accountId) return void console.error(`The app's guest backup gave the device ${kV.accountId}, but it signed in as ${lV}`);
-           (0, yV.d)(await XV.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(FV, kV)
-       } catch (VV) {
-         console.error("Failed to settle the app's guest backup's conflict:", VV)
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L59-L80` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/321.js#L146-L151) · [Before (L59-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/321.js#L59-L80)

```diff
- 
-     function jV(VV, GV) {
-       let {
-         whamm: FV,
-         type: lV
-       } = VV;
-       return FV === GV.pageAccountId && null !== lV && (lV === kV.d.ANONYMOUS || (0, iV.d)(lV)) && !(0, KV.f)(KV.e.get("gameState"))
-     }
- 
-     function RV(VV, GV) {
-       let {
-         unread: FV,
-         pageAccountId: kV,
-         backup: iV
-       } = GV;
-       (0, lV.logClientLineFromEveryPage)("guest_backup_conflict", {
- ... (6 more removed lines; see GitHub link above)
+     const li = mi([0, 0, 0], [0, 0, 0], .07),
+       Gi = (0, Ri.d)((0, ei.d)(li), "mobIdle"),
+       Ii = mi([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       vi = mi([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       Si = (0, Ri.d)((0, ei.d)(Ii), "gunReady"),
+       Pi = (0, Ri.d)((0, ei.d)(vi), "gunAimed")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L4-L9)

```diff
-   44111: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       reportLowDroppedToClassic: () => LV,
-       reportShaderPackCouldntRun: () => XV,
-       reportShaderPackFailedInGame: () => MV,
-       reportShaderPackSession: () => jV
+   42154: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       f: () => Wi
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L11-L59` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L9-L15) · [Before (L11-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L11-L59)

```diff
-     var kV = FV(453),
-       iV = FV(940),
-       lV = FV(2008),
-       fV = FV(2461),
-       KV = FV(2019),
-       yV = FV(42107),
-       IV = FV(1257),
-       dV = FV(42096);
- 
-     function XV(VV) {
-       (0, fV.reportClientError)("matchmake_failed", VV, kV.o[kV.o.SHADER_PACK])
-     }
- 
-     function MV() {
-       XV("shaderPack:failedToCompile"), dV.shaderPackPage.loadActivePreset().then((async VV => {
-         if (null !== VV && void 0 !== VV && VV.presetCopy) {
- ... (33 more removed lines; see GitHub link above)
+     const ei = new WeakMap;
+ 
+     function Ri(ii, ui) {
+       return ei.set(ii, ui), ii
+     }
+ 
+     function Wi(ii) {
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L61-L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L17) · [Before (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L61-L69)

```diff
-       const kV = null === (FV = await dV.shaderPackPage.preload()) || void 0 === FV ? void 0 : FV.listing,
-         fV = (0, yV.b)();
-       kV && null !== fV && await KV.e.reportShaderPackSession(VV, {
-         packId: kV.packId,
-         sourceHash: kV.sourceHash,
-         game: (0, lV.g)(GV, iV.H, "other"),
-         playSessionId: fV,
-         visitSessionId: (0, IV.getVisitSessionId)()
-       })
+       return null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L20) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L72)

```diff
-   42107: (VV, GV, FV) => {
+   42159: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L74-L77` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L22) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L74-L77)

```diff
-       b: () => MV,
-       c: () => dV,
-       f: () => LV,
-       j: () => XV
+       d: () => li
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L79-L113` → after: `L24-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L24-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L24-L197) · [Before (L79-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L79-L113)

```diff
-     var kV = FV(169),
-       iV = FV(1164),
-       lV = FV(1263),
-       fV = FV(36);
-     const KV = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       yV = "playSessionGameNameWithVariation",
-       IV = "wasMatchmakePlayer";
- 
-     function dV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
-       (0, lV.j)(VV, KV)
-     }
- ... (19 more removed lines; see GitHub link above)
+     let ei = function(ii) {
+         return ii[ii.Linear = 0] = "Linear", ii[ii.CatmullRomSpline = 1] = "CatmullRomSpline", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.NoLoop = 0] = "NoLoop", ii[ii.LoopOnLastFrame = 1] = "LoopOnLastFrame", ii[ii.HoldOnLastFrame = 2] = "HoldOnLastFrame", ii
+       }({});
+     var Wi = Ui(171),
+       mi = Ui(2573);
+ 
+     function li(ii) {
+       if ("Ne" in ii) return qi.createAnimationScript(ii);
+       return new Ii(ii).createAnimationScript()
+     }
+     class Gi {
+       createAnimationScript(ii) {
+         const {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L115-L126` → after: `L199-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L199-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/322.js#L199-L316) · [Before (L115-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/322.js#L115-L126)

```diff
-       let MV;
-       return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
-           const iV = (0, kV.Ab)(VV),
-             lV = (0, kV.Ab)(GV),
-             fV = (0, kV.vb)(VV),
-             KV = (0, kV.vb)(GV);
-           return !(iV !== lV || !FV) || iV === lV && fV === KV
-         }(dV, VV, XV) ? FV : (0, iV.e)(), (0, lV.n)(GV, KV, MV), GV.setItem(yV, VV),
-         function() {
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).removeItem(IV)
-         }(GV), MV
-     }
+         const Wi = [];
+         for (let Ii = 0; Ii < Ri.length; Ii++) {
+           var mi, li, Gi;
+           const ii = Ri[Ii],
+             ui = null !== (mi = Ri[Ii - 1]) && void 0 !== mi ? mi : ii,
+             ei = null !== (li = Ri[Ii + 1]) && void 0 !== li ? li : ii,
+             vi = null !== (Gi = Ri[Ii + 2]) && void 0 !== Gi ? Gi : ei;
+           Wi.push({
+             ...ii,
+             ...Ui(ui.post, ui.timeFraction, ii.post, ii.timeFraction, ei.pre, ei.timeFraction, vi.pre, vi.timeFraction)
+           })
+         }
+         return Wi
+       }
+       createAnimationFrameWithoutPrecomputes(ii, ui, Ui) {
+         let ei, Ri, Wi = null;
+ ... (102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4-L137` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L4-L6) · [Before (L4-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/323.js#L4-L137)

```diff
-   54041: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       CLASSIC_MAX_PLAYERS: () => UV.c,
-       DOCS_AGENT_PART_CHARS: () => ZG.d,
-       DOCS_LLMS_FULL_TXT_PATH: () => ZG.g,
-       DOCS_LLMS_TXT_PATH: () => ZG.h,
-       DOCS_LLMS_TXT_URL: () => ZG.l,
-       DOCS_SLUG_PATTERN: () => ZG.m,
-       ROOT_LLMS_TXT_PATH: () => ZG.q,
-       allGamemodeSettings: () => kV.d,
-       arcadeModeStaticConfig: () => eV.e,
-       arenaStaticConfig: () => KG,
-       backroomsStaticConfig: () => fG.e,
-       battleBoxStaticConfig: () => XG,
-       bedwarsStaticConfig: () => mV.d,
-       bloxdAggregatorConfig: () => yV.d,
- ... (118 more removed lines; see GitHub link above)
+   42179: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       settleGuestBackupConflict: () => Di
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L139-L142` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L8-L15) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/323.js#L139-L142)

```diff
-     var kV = FV(146),
-       iV = FV(1356),
-       lV = FV(42125),
-       fV = FV(1378),
+     var ei = Ui(1182),
+       Ri = Ui(2546),
+       Wi = Ui(1612),
+       mi = Ui(2480),
+       li = Ui(22),
+       Gi = Ui(3002),
+       Ii = Ui(1478),
+       vi = Ui(1119),
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L144-L420` → after: `L17-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L17-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L17-L57) · [Before (L144-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/323.js#L144-L420)

```diff
-       yV = FV(1370),
-       IV = FV(1351),
-       dV = FV(1365),
-       XV = FV(1344),
-       MV = FV(1336),
-       LV = FV(496),
-       jV = FV(525),
-       RV = FV(501),
-       eV = FV(509),
-       gV = FV(511),
-       YV = FV(519),
-       wV = FV(531),
-       oV = FV(536),
-       OV = FV(540),
-       tV = FV(554),
-       qV = FV(562),
- ... (261 more removed lines; see GitHub link above)
+       Pi = Ui(3015);
+     async function Di() {
+       try {
+         await mi.c;
+         const ui = await Si.userContextManager.getCurrentUserContext(),
+           Ui = vi.b.heldConflict();
+         if (null === Ui) return;
+         if (!Zi(ui, Ui)) return void Xi("held", Ui);
+         let ei;
+         try {
+           ei = await (0, Si.postJsonWithMetricsCookiesAndJsonResponse)(`${Ii.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: Ui.backup.token,
+             unread: Ui.unread
+           }, {
+             retries: 2
+           }, ui.getMetricsCookies())
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L423-L424` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L60-L65) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/323.js#L423-L424)

```diff
-     function DG(VV) {
-       return VV.map((VV => `<p>${(0,aG.f)(VV)}</p>`)).join("")
+     function Zi(ii, ui) {
+       let {
+         whamm: Ui,
+         type: Wi
+       } = ii;
+       return Ui === ui.pageAccountId && null !== Wi && (Wi === ei.d.ANONYMOUS || (0, Ri.b)(Wi)) && !(0, li.e)(li.c.get("gameState"))
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L427-L468` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/323.js#L68-L79) · [Before (L427-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/323.js#L427-L468)

```diff
-     function CG(VV) {
-       return `<ul>${VV.map((VV=>`<li>${VV}</li>`)).join("")}</ul>`
-     }
- 
-     function UG(VV) {
-       return CG(VV.map(aG.f))
-     }
- 
-     function JG(VV, GV) {
-       return CG(VV.similarGames.map((VV => {
-         var FV, iV;
-         const lV = null !== (FV = null === (iV = BG.e[VV]) || void 0 === iV ? void 0 : iV.name) && void 0 !== FV ? FV : GV(kV.d[VV].title);
-         return `<a href="${(0,aG.f)((0,aG.x)(VV))}">${(0,aG.f)(lV)}</a>`
-       })))
-     }
-     async function EG(VV, GV) {
- ... (26 more removed lines; see GitHub link above)
+     function Xi(ii, ui) {
+       let {
+         unread: Ui,
+         pageAccountId: ei,
+         backup: Ri
+       } = ui;
+       (0, Wi.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: ii,
+         unread: Ui ? "1" : "0",
+         page: ei,
+         backup: Ri.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   44582: (VV, GV, FV) => {
+   44072: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/324.js#L6)

```diff
-       LobbyManageView: () => OG
+       reportLowDroppedToClassic: () => Di,
+       reportShaderPackCouldntRun: () => Si,
+       reportShaderPackFailedInGame: () => Pi,
+       reportShaderPackSession: () => Zi
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/324.js#L11-L14) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/324.js#L8)

```diff
-     var kV = FV(76),
+     var ei = Ui(433),
+       Ri = Ui(910),
+       Wi = Ui(1982),
+       mi = Ui(2396),
```
