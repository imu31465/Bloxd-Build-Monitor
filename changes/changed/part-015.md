# Changed — Bundle Modifications Report (Part 015 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `15 / 100` (**248** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (646 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 308. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4858-L4943` → after: `L3591-L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3591-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3591-L3599) · [Before (L4858-L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L4858-L4943)

```diff
-         }), (0, TD.jsx)("button", {
-           className: "WorldCodeAiSecondaryButton",
-           type: "submit",
-           disabled: "" === kD.trim(),
-           children: "Send"
-         })]
-       }), (0, TD.jsx)("button", {
-         ...oE.e,
-         className: "WorldCodeAiSecondaryButton WorldCodeAiQuestionAiPicks",
-         onClick: () => {
-           aD(null, !1)
-         },
-         children: "Let the AI pick"
-       })]
-     })]
-   })
- ... (70 more removed lines; see GitHub link above)
+           cU(vU, UU)
+         }
+         return [...EU.entries()].filter((UU => {
+           let [pU, aU] = UU;
+           return aU > .5 && "prefab" !== pU.kind
+         })).sort(((UU, pU) => pU[1] - UU[1])).slice(0, aU).map((UU => {
+           let [pU] = UU;
+           return pU
+         }))
```

#### 309. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4945-L4965` → after: `L3601-L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3601-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3601-L3605) · [Before (L4945-L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L4945-L4965)

```diff
-       const TD = mD;
-       if ("/" === ED && "/" === DD[mD + 1]) {
-         const ED = DD.indexOf("\n", mD);
-         mD = -1 === ED ? DD.length : ED, aD.push({
-           type: "comment",
-           text: DD.slice(TD + 2, mD).trim(),
-           start: TD,
-           end: mD
-         });
-         continue
-       }
-       if ("/" === ED && "*" === DD[mD + 1]) {
-         const ED = DD.indexOf("*/", mD + 2);
-         if (-1 === ED) return null;
-         mD = ED + 2, aD.push({
-           type: "comment",
- ... (5 more removed lines; see GitHub link above)
+       section(UU) {
+         var pU, aU;
+         const EU = UU.trim().replace(/^api\./, "").replace(/\(.*$/, ""),
+           cU = EU.toLowerCase();
+         return null !== (pU = null !== (aU = this.byName.get(EU)) && void 0 !== aU ? aU : this.sections.find((UU => UU.name.toLowerCase() === cU))) && void 0 !== pU ? pU : null
```

#### 310. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4967-L4980` → after: `L3607-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3607-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3607-L3620) · [Before (L4967-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L4967-L4980)

```diff
-       if ('"' === ED || "'" === ED || "`" === ED) {
-         for (mD++; mD < DD.length && DD[mD] !== ED;) {
-           if ("\\" === DD[mD]) mD++;
-           else if ("\n" === DD[mD] && "`" !== ED) return null;
-           mD++
-         }
-         if (mD >= DD.length) return null;
-         mD++, aD.push({
-           type: "`" === ED ? "template" : "string",
-           text: DD.slice(TD, mD),
-           start: TD,
-           end: mD
-         });
-         continue
+       searchNames(UU, pU) {
+         const aU = Fp(UU).filter((UU => !Rp.has(UU))).map(Pp);
+         if (0 === aU.length) return [];
+         const EU = [...this.itemAndBlockNames, ...this.mobTypes].flatMap((UU => {
+             const pU = new Set(Fp(UU).map(Pp)),
+               EU = aU.filter((UU => pU.has(UU))).length;
+             return 0 === EU ? [] : [{
+               name: UU,
+               found: EU,
+               length: pU.size
+             }]
+           })),
+           cU = Math.max(0, ...EU.map((UU => UU.found)));
+         return [...new Set(EU.filter((UU => UU.found === cU)).sort(((UU, pU) => UU.length - pU.length || UU.name.localeCompare(pU.name))).map((UU => UU.name)))].slice(0, pU)
```

#### 311. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4982-L4990` → after: `L3622-L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3622-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3622-L3632) · [Before (L4982-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L4982-L4990)

```diff
-       const vD = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(DD.slice(mD, mD + 40));
-       if (vD && ("-" !== ED || ":" === (null === (kD = aD[aD.length - 1]) || void 0 === kD ? void 0 : kD.text))) {
-         mD += vD[0].length, aD.push({
-           type: "number",
-           text: vD[0],
-           start: TD,
-           end: mD
-         });
-         continue
+       matchItemAndBlockNames(UU, pU) {
+         const aU = new Set(Fp(UU).map(Pp)),
+           EU = [];
+         for (const cU of this.itemAndBlockNames) {
+           const UU = Fp(cU).filter((UU => !Rp.has(UU))).map(Pp);
+           UU.length > 0 && UU.every((UU => aU.has(UU))) && EU.push({
+             name: cU,
+             length: UU.length
+           })
+         }
+         return EU.sort(((UU, pU) => pU.length - UU.length)).slice(0, pU).map((UU => UU.name))
```

#### 312. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5023-L5054` → after: `L3635-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3635-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3635-L3651) · [Before (L5023-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5023-L5054)

```diff
-     const yD = ED,
-       SD = "word" === yD.type ? yD.text : "string" === yD.type ? ha(yD.text) : null;
-     if (null === SD || ":" !== (null === (TD = aD[kD + 1]) || void 0 === TD ? void 0 : TD.text)) return [];
-     let CD = kD + 2,
-       FD = 0;
-     const jD = [];
-     for (; CD < aD.length - 1;) {
-       const DD = aD[CD];
-       if (0 === FD && "," === DD.text) break;
-       "punct" === DD.type && "{[(".includes(DD.text) ? FD++ : "punct" === DD.type && "}])".includes(DD.text) && FD--, "comment" !== DD.type && jD.push(DD), CD++
-     }
-     const VD = jD.at(-1),
-       eD = "," === (null === (vD = aD[CD]) || void 0 === vD ? void 0 : vD.text) ? aD[CD + 1] : aD.slice(kD + 2, CD).find((DD => "comment" === DD.type && void 0 !== VD && DD.start >= VD.end)),
-       bD = "comment" !== (null === eD || void 0 === eD ? void 0 : eD.type) || void 0 === VD || DD.slice(VD.end, eD.start).includes("\n") ? void 0 : eD.text,
-       WD = 1 === jD.length ? jD[0] : void 0,
-       wD = null !== bD && void 0 !== bD ? bD : mD;
- ... (16 more removed lines; see GitHub link above)
+     var wp = aU(55912),
+       Op = aU(43590),
+       Ua = aU(55983),
+       pa = aU(55879);
+ 
+     function aa() {
+       return (0, dU.jsxs)("svg", {
+         className: "WorldCodeAiKeyIcon",
+         viewBox: "0 0 16 16",
+         "aria-hidden": "true",
+         children: [(0, dU.jsx)("circle", {
+           cx: "4.5",
+           cy: "8",
+           r: "3"
+         }), (0, dU.jsx)("path", {
+           d: "M7.5 8h7.5M12.5 8v3M15 8v2.5"
+ ... (1 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5056-L5061` → after: `L3653-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3653-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3653-L3669) · [Before (L5056-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5056-L5061)

```diff
-     } else if ("string" === (null === WD || void 0 === WD ? void 0 : WD.type)) {
-       const DD = ha(WD.text);
-       null !== DD && cD.push({
-         ...MD,
-         kind: "string",
-         value: DD
+     }
+ 
+     function Ea(UU) {
+       let {
+         detail: pU,
+         onOpen: aU
+       } = UU;
+       return (0, dU.jsxs)("details", {
+         className: "WorldCodeAiKeyDetails",
+         onToggle: UU => {
+           UU.currentTarget.open && (null === aU || void 0 === aU || aU())
+         },
+         children: [(0, dU.jsx)("summary", {
+           children: "Details"
+         }), (0, dU.jsx)("p", {
+           children: pU
+ ... (1 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5287-L5419` → after: `L3672-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3672-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3672-L3714) · [Before (L5287-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5287-L5419)

```diff
-     cD.push({
-       removed: [],
-       added: aD[kD++].lines
-     })
-   }
-   const vD = [];
-   for (const nD of cD) {
-     const DD = vD[vD.length - 1],
-       ED = [...nD.removed, ...nD.added].every(sc);
-     DD && (ED || [...DD.removed, ...DD.added].every(sc)) ? vD[vD.length - 1] = {
-       removed: [...DD.removed, ...nD.removed],
-       added: [...DD.added, ...nD.added]
-     } : vD.push(nD)
-   }
-   return vD.every((DD => Ic(DD.removed) && Ic(DD.added))) ? vD : [DD]
- }
- ... (117 more removed lines; see GitHub link above)
+ 
+     function ca(UU) {
+       let {
+         answeredBy: pU
+       } = UU;
+       return "free" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "Bot.xd (free)"
+       }) : "pastedFromChatGpt" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "From ChatGPT \xb7 pasted by you"
+       }) : (0, dU.jsxs)("div", {
+         className: pU.isSuperBot ? "WorldCodeAiAnsweredBy" : "WorldCodeAiAnsweredBy WorldCodeAiAnsweredBy-key",
+         children: [!pU.isSuperBot && (0, dU.jsx)(aa, {}), pU.model]
+       })
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5421-L5557` → after: `L3716-L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3716-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3716-L3718) · [Before (L5421-L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5421-L5557)

```diff
-       const TD = function(DD, ED, aD) {
-           const cD = Vc(DD.added),
-             mD = Vc(DD.removed),
-             kD = cD.filter((DD => mD.includes(DD))),
-             TD = cD.filter((DD => !kD.includes(DD))),
-             vD = mD.filter((DD => !kD.includes(DD))),
-             nD = new Map([...jc(DD.removed), ...jc(DD.added)]),
-             sD = [...kD, ...TD].filter((DD => nD.has(DD))),
-             ID = (ED, aD) => {
-               return {
-                 names: ED,
-                 configKeys: ED.includes("CONFIG") ? (cD = DD.added, cD.flatMap((DD => {
-                   const ED = /^\s+(\w+)\s*:/.exec(DD);
-                   return ED ? [ED[1]] : []
-                 }))) : [],
-                 plainWords: ED.flatMap((DD => {
- ... (121 more removed lines; see GitHub link above)
+     }
+ 
+     function da(UU) {
```

#### 316. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5559-L5563` → after: `L3720-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3720-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3720-L3722) · [Before (L5559-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5559-L5563)

```diff
-         named: aD,
-         codeNames: cD,
-         isPlain: mD,
-         about: kD,
-         ...nD
+         notice: pU,
+         model: aU,
+         company: EU
```

#### 317. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5565-L5578` → after: `L3724-L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3724-L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3724-L3742) · [Before (L5565-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5565-L5578)

```diff
-       const sD = void 0 !== nD.why && 1 === TD.filter((DD => DD.why === nD.why)).length && nD.why ? nD.why.charAt(0).toUpperCase() + nD.why.slice(1) : void 0,
-         ID = !mD && sD ? sD : aD,
-         uD = vD[ED],
-         yD = uD ? ID.replace(/ \u2014 (added|changed|taken out)$/, "") : ID;
-       return {
-         ...nD,
-         label: yD,
-         codeNames: cD,
-         ...mD && sD ? {
-           detail: sD
-         } : {},
-         ...uD ? {
-           also: uD
-         } : {}
+       switch (pU) {
+         case "badKey":
+           return `Not answered: ${EU} didn't accept your key.`;
+         case "noModel":
+           return `Not answered: ${EU} couldn't find ${aU}.`;
+         case "noCredit":
+           return `Not answered: ${EU} stopped your key for now.`;
+         case "busy":
+           return `Not answered: too many requests to ${aU}.`;
+         case "timeout":
+           return `Not answered: ${aU} took too long.`;
+         case "unreachable":
+           return `Not answered: couldn't reach ${EU}.`;
+         case "blocked":
+           return `Not answered: ${EU} doesn't work from where you are.`;
+         case "unchecked":
+ ... (3 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5645-L5685` → after: `L3745-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3745-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3745-L3747) · [Before (L5645-L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5645-L5685)

```diff
-   }
-   for (const kD of DD.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
-     const ED = Math.max(DD.lastIndexOf(".", kD.index), DD.lastIndexOf("\n", kD.index)) + 1,
-       TD = /[.!?](?=\s|$)|\n/.exec(DD.slice(kD.index)),
-       vD = DD.slice(ED, TD ? kD.index + TD.index : DD.length),
-       nD = cD.some((DD => kD.index < DD.at + DD.length && DD.at < kD.index + kD[0].length)),
-       sD = tc.test(DD.slice(ED, kD.index));
-     Gc.has(kD[1]) || sD || aD(kD.index) || Qc.test(vD) || nD || cD.push({
-       at: kD.index,
-       length: kD[0].length,
-       words: `will ${mD=kD[1],"has"===mD?"have":mD.endsWith("ies")?`${mD.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(mD)?mD.slice(0,-2):mD.slice(0,-1)}`
-     })
-   }
-   var mD;
-   return cD.sort(((DD, ED) => ED.at - DD.at)).reduce(((DD, ED) => DD.slice(0, ED.at) + ED.words + DD.slice(ED.at + ED.length)), DD)
- }
- ... (25 more removed lines; see GitHub link above)
+ 
+     function Ha(UU) {
+       return "busy" === UU || "timeout" === UU || "failed" === UU || "unchecked" === UU
```

#### 319. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5687-L5792` → after: `L3749-L3760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3749-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3749-L3760) · [Before (L5687-L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5687-L5792)

```diff
-   }, VD = () => {
-     if (null !== vD)
-       if ("number" === aD.kind) {
-         const DD = Number(vD.trim());
-         if ("" === vD.trim() || !Number.isFinite(DD)) return ID("That needs to be a number."), void nD(null);
-         jD(DD)
-       } else jD(vD)
-   }, eD = `WorldCodeAiSetting-${ED}-${aD.key}`;
-   return (0, TD.jsxs)("li", {
-     ref: FD,
-     className: "WorldCodeAiSetting",
-     children: [(0, TD.jsxs)("label", {
-       className: "WorldCodeAiSettingLabel",
-       htmlFor: eD,
-       children: [uD, aD.comment && (0, TD.jsx)("code", {
-         children: aD.key
- ... (90 more removed lines; see GitHub link above)
+ 
+     function sa(UU) {
+       let {
+         notice: pU,
+         onRetry: aU,
+         onUseFree: EU,
+         onCheckKey: cU
+       } = UU;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiKeyNoticeActions",
+         children: [(0, dU.jsx)("button", {
+           ...pa.f,
```

#### 320. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5795-L5797` → after: `L3763-L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3763-L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3763-L3769) · [Before (L5795-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5795-L5797)

```diff
-           children: "Try it in my world"
-         }), mD && (0, TD.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
+           children: "Use Bot.xd for this one"
+         }), Ha(pU) && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
+           onClick: aU,
+           children: "Try again"
+         }), "unchecked" !== pU && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
```

#### 321. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5799` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3771) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5799)

```diff
-           children: "Undo these changes"
+           children: "Open AI settings"
```

#### 322. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5801-L5852` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3773-L3774) · [Before (L5801-L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5801-L5852)

```diff
-       }), vD.map((DD => {
-         let {
-           path: ED,
-           fields: cD
-         } = DD;
-         return (0, TD.jsxs)("div", {
-           children: [vD.length > 1 && (0, TD.jsx)("p", {
-             className: "WorldCodeAiAboutHeading",
-             children: ED
-           }), (0, TD.jsx)("ul", {
-             className: "WorldCodeAiSettingList",
-             children: cD.map((DD => {
-               const cD = void 0 === (null === kD || void 0 === kD ? void 0 : kD[ED]) ? void 0 : Ya(kD[ED]).find((ED => ED.key === DD.key));
-               return (0, TD.jsx)(Jc, {
-                 isChanged: !!kD && (null === cD || void 0 === cD ? void 0 : cD.value) !== DD.value,
-                 path: ED,
- ... (36 more removed lines; see GitHub link above)
+       })
+     }
```

#### 323. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L5854-L6178` → after: `L3776-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3776-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3776-L3789) · [Before (L5854-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L5854-L6178)

```diff
- function zc(DD) {
-   return DD.includes("selfharm")
- }
- 
- function fc(DD, ED) {
-   return ED.map((ED => {
-     const aD = (0, WD.b)(ic, ED);
-     return void 0 === aD ? ED.replaceAll("_", " ") : DD(aD)
-   })).join(", ")
- }
- 
- function lc(DD, ED) {
-   let {
-     safety: aD,
-     categories: cD
-   } = ED;
- ... (309 more removed lines; see GitHub link above)
+     function ha(UU) {
+       let {
+         hasCode: pU,
+         canFinish: aU,
+         onFinish: EU
+       } = UU;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiCutShort",
+         children: [(0, dU.jsx)("p", {
+           children: pU ? "The answer was cut short because it was too long." : "The answer was cut short before its code because it was too long."
+         }), aU && (0, dU.jsx)("button", {
+           className: "WorldCodeAiSecondaryButton",
+           onClick: EU,
+           children: "Finish the answer"
```

#### 324. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6180-L6318` → after: `L3791-L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3791-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3791-L3803) · [Before (L6180-L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6180-L6318)

```diff
-       })]
-     })]
-   })
- }
- var Wm = aD(55879),
-   wm = aD(43389);
- 
- function Mm(DD, ED) {
-   const aD = DD.split("\n"),
-     cD = ED.split("\n"),
-     mD = cD.findIndex(((DD, ED) => DD !== aD[ED]));
-   return (-1 === mD ? Math.min(aD.length, cD.length) - 1 : mD) + 1
- }
- 
- function Am(DD, ED) {
-   return DD.filter((DD => DD.path !== ED)).map((DD => ({
- ... (123 more removed lines; see GitHub link above)
+       })
+     }
+     var Da = aU(56077),
+       va = aU(56086),
+       Aa = aU(56068);
+ 
+     function na(UU, pU, aU) {
+       return {
+         request: aU,
+         written: pU.written,
+         cutCall: pU.cutCall,
+         keyId: UU.id,
+         modelId: UU.model.id
```

#### 325. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6321-L6324` → after: `L3806-L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3806-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3806-L3814) · [Before (L6321-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6321-L6324)

```diff
-   }(wa.d),
-   Xm = new class {
-     constructor(DD, ED) {
-       this.store = DD, this.signal = ED, this.Dy = new Map
+ 
+     function Ma(UU, pU) {
+       return "refused" === UU.problem ? null : {
+         notice: UU.problem,
+         model: pU.model.name,
+         company: (0, va.j)(pU.provider, pU.baseUrl, !0),
+         isServer: "custom" === pU.provider,
+         detail: UU.detail && (0, Da.z)(UU.detail, pU.key)
+       }
```

#### 326. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6326-L6370` → after: `L3816-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3816-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3816-L3817) · [Before (L6326-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6326-L6370)

```diff
-     watch(DD, ED) {
-       var aD, cD;
-       return null !== (aD = null === (cD = this.signal) || void 0 === cD ? void 0 : cD.listen((aD => {
-         if (aD !== DD) return;
-         const cD = this.load(DD).then((async ED => Ka(ED, await this.read(DD))));
-         this.Dy.set(DD, cD), cD.then(ED)
-       }))) && void 0 !== aD ? aD : () => {}
-     }
-     list(DD) {
-       return this.load(DD)
-     }
-     async add(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now(),
-         mD = arguments.length > 4 ? arguments[4] : void 0;
-       const kD = (DD, kD) => {
-           const TD = Ka(DD, kD),
- ... (29 more removed lines; see GitHub link above)
+ 
+     function Ka(UU) {
```

#### 327. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6372-L6385` → after: `L3819-L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3819-L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3819-L3824) · [Before (L6372-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6372-L6385)

```diff
-       nD && (null === (sD = this.signal) || void 0 === sD || sD.post(DD));
-       return vD
-     }
-     async relabel(DD, ED, aD) {
-       const cD = this.load(DD).then((async cD => this.save(DD, (DD => Ka(cD, DD).map((DD => DD.id === ED ? {
-         ...DD,
-         label: aD
-       } : DD))))));
-       this.Dy.set(DD, cD.then((DD => {
-         let {
-           snapshots: ED
-         } = DD;
-         return ED
-       })));
+       let {
+         entries: aU,
+         busy: EU,
+         send: cU,
+         onCheckKey: XU
+       } = UU;
```

#### 328. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6387-L6401` → after: `L3826-L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3826-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3826-L3827) · [Before (L6387-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6387-L6401)

```diff
-         snapshots: mD,
-         isSaved: kD
-       } = await cD;
-       var TD;
-       kD && (null === (TD = this.signal) || void 0 === TD || TD.post(DD));
-       return mD
-     }
-     async save(DD, ED) {
-       if (this.store.update) try {
-         return {
-           snapshots: await this.store.update(this.storeKey(DD), (DD => ED(ta(DD) ? DD : null))),
-           isSaved: !0
-         }
-       } catch {}
-       const aD = ED(await this.read(DD));
+         active: dU
+       } = (0, Aa.m)(), HU = null === (pU = aU.findLast((UU => "assistant" === UU.role && !UU.isNotice))) || void 0 === pU ? void 0 : pU.id;
```

#### 329. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6403-L6404` → after: `L3829-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3829-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3829-L3853) · [Before (L6403-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6403-L6404)

```diff
-         snapshots: aD,
-         isSaved: await this.store.setItem(this.storeKey(DD), aD).catch((() => !1))
+         activeKey: dU,
+         cutShortActions: (UU, pU) => ({
+           canFinish: !EU && UU === HU && (null === dU || void 0 === dU ? void 0 : dU.id) === pU.keyId && dU.model.id === pU.modelId,
+           onFinish: () => {
+             cU(pU.request, {
+               retryOf: UU,
+               continueFrom: pU.written
+             })
+           }
+         }),
+         noticeActions: (UU, pU, aU) => ({
+           notice: aU.notice,
+           onRetry: () => {
+             cU(pU, {
+               retryOf: UU
+             })
+ ... (9 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6407-L6419` → after: `L3856-L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3856-L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3856-L3859) · [Before (L6407-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6407-L6419)

```diff
-     read(DD) {
-       return this.store.getItem(this.storeKey(DD)).then((DD => ta(DD) ? DD : null)).catch((() => null))
-     }
-     load(DD) {
-       let ED = this.Dy.get(DD);
-       return ED || (ED = this.store.getItem(this.storeKey(DD)).then((DD => ta(DD) ? DD : [])).catch((() => [])), this.Dy.set(DD, ED)), ED
-     }
-     storeKey(DD) {
-       return `worldCodeAiHistory:${DD}`
-     }
-   }(Rm, Ga("bloxd-worldCodeAiHistory")),
-   om = new Ja.b(Rm, Ga("bloxd-worldCodeAiNotes"));
- const Lm = ["Next in line", "2nd in line", "3rd in line"];
+     var Va = aU(56111),
+       ba = aU(1609),
+       Ca = aU(43578),
+       ra = aU(43556);
```

#### 331. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6421-L6424` → after: `L3861-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3861-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3861-L3885) · [Before (L6421-L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6421-L6424)

```diff
- function xm(DD) {
-   return void 0 === DD || "free" === DD ? "botXd" : "object" === typeof DD && !0 === DD.isSuperBot ? "superBotXd" : null
- }
- let im = null;
+     function Ta(UU) {
+       let {
+         checked: pU,
+         onChange: aU,
+         title: EU,
+         onNote: cU,
+         offNote: XU
+       } = UU;
+       return (0, dU.jsxs)("label", {
+         className: "WorldCodeAiSettingSwitch",
+         children: [(0, dU.jsx)(nU.b, {
+           ariaLabel: EU,
+           checked: pU,
+           onChange: UU => {
+             aU(UU.target.checked)
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6426-L6655` → after: `L3887-L4021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L3887-L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L3887-L4021) · [Before (L6426-L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6426-L6655)

```diff
- function zm() {
-   if (!im) {
-     var DD, ED, aD, cD;
-     const mD = DD => jD.c.find((ED => ED.id === DD)),
-       kD = DD => {
-         var ED, aD;
-         return null !== (ED = null === (aD = mD(DD)) || void 0 === aD ? void 0 : aD.content) && void 0 !== ED ? ED : ""
-       };
-     im = new BE({
-       apiReference: kD("apiReference"),
-       callbacks: kD("callbacks"),
-       clientOptions: kD("clientOptions"),
-       snippets: kD("snippets"),
-       howTo: kD("howTo"),
-       itemNames: null !== (DD = null === (ED = mD("itemNames")) || void 0 === ED ? void 0 : ED.raw) && void 0 !== DD ? DD : "",
-       blockNames: null !== (aD = null === (cD = mD("blockNames")) || void 0 === cD ? void 0 : cD.raw) && void 0 !== aD ? aD : "",
- ... (214 more removed lines; see GitHub link above)
+     function fa(UU) {
+       let {
+         allowEdits: pU,
+         onAllowEditsChange: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, ba.J)(), {
+         answer: cU,
+         hasPlayer: XU
+       } = (0, GU.c)(SU), {
+         answer: HU,
+         hasPlayer: sU
+       } = (0, GU.c)(ra.i), [hU] = (0, bU.v)(bU.g);
+       return aU || XU || sU || bU.g.canChange ? (0, dU.jsxs)("div", {
+         className: "WorldCodeAiAiSettingsSection",
+ ... (119 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6657-L6664` → after: `L4023-L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4023-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4023-L4049) · [Before (L6657-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6657-L6664)

```diff
-                 className: "WorldCodeAiChangePath",
-                 children: DD.path
-               }), cD > 0 && (0, TD.jsx)("span", {
-                 className: "WorldCodeAiAdded",
-                 children: 1 === cD ? "1 line added" : `${cD} lines added`
-               }), mD > 0 && (0, TD.jsxs)("span", {
-                 className: "WorldCodeAiRemoved",
-                 children: [mD, " removed"]
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             })]
+           }), 0 === HU.length && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote",
+             children: "Use a stronger AI with your own key."
+           }), (0, dU.jsx)(Wa, {}), HU.length > 0 && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiForgetAll",
+             children: vU ? (0, dU.jsxs)("span", {
+               className: "WorldCodeAiKeyConfirm",
+               role: "group",
+               "aria-label": "Forget all keys?",
+               onKeyDown: UU => {
+                 "Escape" === UU.key && (UU.stopPropagation(), UU.preventDefault(), bU())
+               },
+ ... (11 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6666-L6708` → after: `L4051-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4051-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4051-L4053) · [Before (L6666-L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6666-L6708)

```diff
-             }), ZD && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiHunks",
-               children: kD.map((ED => {
-                 const aD = `${DD.path}:${ED.index}`,
-                   cD = [ED.added.length > 0 ? `+${ED.added.length}` : "", ED.removed.length > 0 ? `\u2212${ED.removed.length}` : ""].filter(Boolean).join(" "),
-                   mD = [ED.added.length > 0 ? `${ED.added.length} ${1===ED.added.length?"line":"lines"} added` : "", ED.removed.length > 0 ? `${ED.removed.length} taken out` : ""].filter(Boolean).join(", ");
-                 return (0, TD.jsx)("li", {
-                   children: (0, TD.jsxs)("label", {
-                     children: [(0, TD.jsx)(SD.d, {
-                       checked: !lD.has(aD),
-                       onChange: DD => {
-                         const ED = new Set(lD);
-                         DD.target.checked ? ED.delete(aD) : ED.add(aD), hD(ED)
-                       }
-                     }), (0, TD.jsxs)("span", {
-                       children: [ED.also && (0, TD.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+             }) : (0, dU.jsx)("button", {
+               ref: VU,
+               className: "WorldCodeAiKeyLearnMore",
```

#### 335. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6710` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4055) · [Before (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6710)

```diff
-                 dD(!OD)
+                 AU(!0)
```

#### 336. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6712-L6743` → after: `L4057-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4057-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4057-L4080) · [Before (L6712-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6712-L6743)

```diff
-               children: OD ? `Hide the ${kD.length} parts` : `Show the ${kD.length} parts that went in`
-             }), DE && OD && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiHunks WorldCodeAiHunks-done",
-               children: kD.map((ED => (0, TD.jsx)("li", {
-                 children: (0, TD.jsxs)("span", {
-                   children: [ED.label, ED.codeNames.length > 0 && (0, TD.jsx)("code", {
-                     className: "WorldCodeAiHunkCode",
-                     children: ED.codeNames.join(", ")
-                   }), ED.detail && (0, TD.jsx)("span", {
-                     className: "WorldCodeAiHunkDetail",
-                     children: ED.detail
-                   })]
-                 })
-               }, `${DD.path}:${ED.index}`)))
-             }), DD.why && !ZD && !(DE && OD) && (0, TD.jsx)("ul", {
-               className: "WorldCodeAiChangeWhy",
- ... (16 more removed lines; see GitHub link above)
+               children: "Forget all keys"
+             })
+           }), 0 === HU.length && nU && (0, dU.jsx)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: "All keys forgotten in this browser. Bot.xd answers now. To stop a key working everywhere, delete it on its company's website."
+           }), hU && (0, dU.jsxs)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: [hU.name, " removed.", hU.wasInUse && " Bot.xd answers now.", hU.keyPage && (0, dU.jsxs)(dU.Fragment, {
+               children: [" ", "To stop it working everywhere, delete it on", " ", (0, dU.jsxs)("a", {
+                 href: hU.keyPage,
+                 target: "_blank",
+                 rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6745-L6756` → after: `L4082-L4111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4082-L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4082-L4111) · [Before (L6745-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6745-L6756)

```diff
-           }, DD.path)
-         }))
-       })
-     }), TE && (0, TD.jsxs)("div", {
-       className: kD()("WorldCodeAiChangeActions", bD && "WorldCodeAiChangeActions-sticky"),
-       children: [cE.length > 0 && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, TD.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: "Leaving that part out breaks this:"
-         }), (0, TD.jsx)("p", {
-           children: cE[0]
+           }), (0, dU.jsx)(Va.WorldCodeAiModelList, {
+             labelledBy: "WorldCodeAiModelTitle",
+             onPicked: () => {
+               DU(null), fU(null)
+             },
+             canRename: !0,
+             onEdit: XU,
+             refreshingIds: CU,
+             keyNote: TU,
+             onRefresh: UU => {
+               WU(UU)
+             },
+             zI: UU => {
+               var pU;
+               const aU = (null === (pU = Aa.p.activeKey()) || void 0 === pU ? void 0 : pU.id) === UU.id,
+                 EU = sU(UU.id);
+ ... (14 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6758-L6774` → after: `L4113-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4113-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4113-L4138) · [Before (L6758-L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6758-L6774)

```diff
-       }), RD && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, TD.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: LD ? 1 === iD ? `${zD?`Line ${zD.line}`:"This line"} ${XD?"will":"would"} never work:` : `${iD} lines ${XD?"will":"would"} never work:` : 1 === iD ? `${zD?`Line ${zD.line}`:"This line"} ${XD?"will":"would"} break:` : `${iD} lines ${XD?"will":"would"} break:`
-         }), (qD ? JD : JD.slice(0, 1)).map(((DD, ED, aD) => {
-           var mD;
-           const kD = xD.get(DD),
-             vD = ED > 0 && void 0 !== kD && (null === (mD = xD.get(aD[ED - 1])) || void 0 === mD ? void 0 : mD.line) === kD.line;
-           return (0, TD.jsxs)(cD.Fragment, {
-             children: [kD && !(0, Qm.x)(DD) && !vD && (0, TD.jsxs)("p", {
-               className: "WorldCodeAiWarningWhere",
-               children: [iD > 1 && `Line ${kD.line}: `, (0, TD.jsx)("code", {
-                 children: kD.text
-               })]
-             }), (0, TD.jsx)("p", {
- ... (1 more removed lines; see GitHub link above)
+       })
+     }
+     var la = aU(56088);
+     const Ra = ["anthropic", "openai", "gemini", "openrouter"];
+ 
+     function Fa(UU) {
+       let {
+         provider: pU,
+         children: aU
+       } = UU;
+       return (0, dU.jsx)("a", {
+         href: va.w[pU].keyPage,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: aU
+       })
+ ... (10 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6777-L6778` → after: `L4141-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4141-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4141-L4213) · [Before (L6777-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6777-L6778)

```diff
-         })), !qD && JD.length > 1 && (0, TD.jsxs)("button", {
-           className: "WorldCodeAiLinkButton",
+         })), "'s website"]
+       })
+     }
+ 
+     function Ia(UU) {
+       var pU;
+       let {
+         provider: aU
+       } = UU;
+       const [cU, XU] = (0, EU.useState)(!1), HU = (0, EU.useRef)(null);
+       if ((0, EU.useEffect)((() => {
+           if (cU) {
+             var UU, pU, aU;
+             const EU = null === (UU = HU.current) || void 0 === UU || null === (pU = UU.closest("form")) || void 0 === pU ? void 0 : pU.querySelector(".WorldCodeAiAddKeyActions");
+             null === (aU = null !== EU && void 0 !== EU ? EU : HU.current) || void 0 === aU || aU.scrollIntoView({
+               block: "nearest",
+ ... (57 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6780` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4215) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6780)

```diff
-             BD(!0)
+             pU(!UU)
```

#### 341. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6782-L6819` → after: `L4217-L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4217-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4217-L4220) · [Before (L6782-L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6782-L6819)

```diff
-           children: ["Show ", JD.length - 1, " more"]
-         })]
-       }), RD && (0, TD.jsx)("button", {
-         ...fD ? {} : oE.e,
-         className: "WorldCodeAiPrimaryButton",
-         disabled: AD,
-         onClick: wD,
-         children: 1 === (null === (uD = yD.warnings) || void 0 === uD ? void 0 : uD.length) ? "Fix this line" : "Fix these lines"
-       }), "offered" === HD && FD && !mE && (0, TD.jsx)("button", {
-         className: RD ? "WorldCodeAiLinkButton" : "WorldCodeAiPrimaryButton",
-         disabled: ZD && 0 === EE || !!tD && AD,
-         title: tD && AD ? "You can apply it once the AI is done." : void 0,
-         onClick: () => {
-           jD(aE)
-         },
-         children: tD ? tD.codeBlock ? "Apply in that code block" : "Apply in World Code" : ZD && EE < gD ? `Apply ${EE} of ${gD} changes` : RD ? "Apply anyway" : "Apply to my code"
- ... (22 more removed lines; see GitHub link above)
+           children: UU ? "Hide tips" : "Server tips"
+         }), UU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiServerTips",
+           children: "Use https://, or http:// for one on this computer, like http://localhost:1234/v1. It must allow web pages to use it: in LM Studio turn on CORS; for Ollama see its help."
```

#### 342. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6877-L6968` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4223) · [Before (L6877-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6877-L6968)

```diff
-     }), (0, TD.jsxs)("div", {
-       className: "WorldCodeAiChangeActions",
-       children: [(0, TD.jsx)("span", {
-         className: "WorldCodeAiHint",
-         children: "A code block only runs when clicked, so this part goes in World Code."
-       }), aD && (0, TD.jsx)("button", {
-         className: "WorldCodeAiPrimaryButton",
-         onClick: aD,
-         children: "Switch to World Code"
-       }), (0, TD.jsx)("button", {
-         className: "WorldCodeAiLinkButton",
-         onClick: () => {
-           (0, Wa.j)(ED).then((() => {
-             sD(!0)
-           })).catch((() => {}))
-         },
- ... (76 more removed lines; see GitHub link above)
+     }
```

#### 343. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6970-L7078` → after: `L4225-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4225-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4225-L4252) · [Before (L6970-L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L6970-L7078)

```diff
- function Fk(DD) {
-   return DD.keyNotice ? function(DD) {
-     let {
-       notice: ED,
-       model: aD,
-       company: cD
-     } = DD;
-     switch (ED) {
-       case "badKey":
-         return `Not answered: ${cD} didn't accept your key.`;
-       case "noModel":
-         return `Not answered: ${cD} couldn't find ${aD}.`;
-       case "noCredit":
-         return `Not answered: ${cD} stopped your key for now.`;
-       case "busy":
-         return `Not answered: too many requests to ${aD}.`;
- ... (93 more removed lines; see GitHub link above)
+     function xa(UU) {
+       UU.stopPropagation()
+     }
+ 
+     function za(UU) {
+       var pU, aU, cU, XU, HU;
+       let {
+         editing: sU,
+         onAdded: hU,
+         onOpenSettings: DU
+       } = UU;
+       const {
+         remember: vU
+       } = (0, Aa.m)(), [AU, nU] = (0, EU.useState)(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.provider) && void 0 !== pU ? pU : null), [MU, KU] = (0, EU.useState)(!!sU), [VU, bU] = (0, EU.useState)(""), CU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU … [truncated]
+         var pU, aU;
+         return UU === (null === sU || void 0 === sU ? void 0 : sU.provider) && ("custom" !== UU || (null !== (pU = (0, va.q)(fU)) && void 0 !== pU ? pU : "") === (null !== (aU = sU.baseUrl) && void 0 !== aU ? aU : ""))
+ ... (12 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7080-L7146` → after: `L4254-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4254-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4254-L4255) · [Before (L7080-L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7080-L7146)

```diff
-         const ED = JSON.parse(null !== (DD = localStorage.getItem(Tm)) && void 0 !== DD ? DD : "{}");
-         return "object" !== typeof ED || null === ED ? {} : Object.fromEntries(Object.entries(ED).filter((DD => {
-           let [, ED] = DD;
-           return Array.isArray(ED) && ED.every((DD => "number" === typeof DD))
-         })))
-       } catch {
-         return {}
-       }
-     }()), [Va, Wa] = (0, cD.useState)(oc), wa = (0, cD.useRef)(Va);
-     wa.current = Va;
-     const Ma = Va && xD,
-       Aa = (0, cD.useRef)(!1),
-       [Na, Ga] = (0, cD.useState)(null),
-       [ta, Ka] = (0, cD.useState)(""),
-       [Ha, ra] = (0, cD.useState)([]),
-       [qa, Xa] = (0, cD.useState)(null),
- ... (51 more removed lines; see GitHub link above)
+         null === (UU = tU.current) || void 0 === UU || UU.abort()
+       }), []), (0, EU.useEffect)((() => {
```

#### 345. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7148-L7164` → after: `L4257-L4297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4257-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4257-L4297) · [Before (L7148-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7148-L7164)

```diff
-         const aD = DD.getBoundingClientRect().top,
-           cD = ED => DD.scrollTop + ED.getBoundingClientRect().top - aD;
-         let mD = cD(kD);
-         const vD = kD.querySelector(".WorldCodeAiDiff-added, .WorldCodeAiDiff-removed"),
-           nD = kD.querySelector(".WorldCodeAiChangeHeader"),
-           sD = kD.querySelector(".WorldCodeAiChangeActions-sticky");
-         if (null !== (TD = ED.warnings) && void 0 !== TD && TD.length && vD && nD && sD) {
-           const ED = kD.querySelector(".WorldCodeAiDiff-marked"),
-             aD = vD.getBoundingClientRect().height,
-             TD = ED ? cD(ED) + 2 * aD + sD.offsetHeight - DD.clientHeight : cD(vD) + 3 * aD + sD.offsetHeight - DD.clientHeight;
-           mD = Math.max(mD, Math.min(TD, ED ? cD(ED) - aD : cD(nD)))
-         } else if (nD && sD) {
-           const ED = kD.querySelectorAll(".WorldCodeAiChangeWhy li"),
-             aD = ED[ED.length - 1];
-           if (aD) {
-             const ED = cD(aD) + aD.getBoundingClientRect().height + sD.offsetHeight - DD.clientHeight;
- ... (1 more removed lines; see GitHub link above)
+         SU && (null === (UU = yU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [SU]);
+       const kU = () => {
+           var UU;
+           null === (UU = tU.current) || void 0 === UU || UU.abort(), GU(!1), uU(null), iU(null), eU(null)
+         },
+         oU = async () => {
+           const UU = (0, va.e)(VU);
+           bU(UU), eU(null);
+           const pU = null !== AU && void 0 !== AU ? AU : (0, va.h)(UU),
+             aU = RU(pU, UU);
+           if ("" === aU && "custom" !== pU) return void iU("Paste your key first.");
+           if (!pU) return void iU("Pick the company your key is from.");
+           const EU = "custom" === pU ? (0, va.q)(fU) : null;
+ ... (25 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7166-L7180` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4299) · [Before (L7166-L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7166-L7180)

```diff
-         }
-         DD.scrollTo({
-           top: mD
-         })
-       } else 0 === AE.length ? DD.scrollTo({
-         top: 0
-       }) : DD.scrollTo({
-         top: DD.scrollHeight
-       })
-     }), [ME, AE, tE, rE, wE, aa]), (0, cD.useEffect)((() => {
-       ME.entries = AE, ME.dismissedErrorCounts.set(ZD.key, ha)
-     }), [ME, AE, ha, ZD.key]), (0, cD.useEffect)((() => () => {
-       var DD;
-       null === (DD = cc.current) || void 0 === DD || DD.abort(), Fc(),
-         function() {
+         }, gU = () => {
```

#### 347. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7182-L7238` → after: `L4301-L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4301-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4301-L4429) · [Before (L7182-L7238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7182-L7238)

```diff
-           null === (DD = JD) || void 0 === DD || DD.tearDownNotification()
-         }(), dE.f.close(), jm.close()
-     }), []), (0, cD.useEffect)((() => {
-       var DD;
-       FE && (FE.send ? CE && (null === jE || void 0 === jE || jE(), ym.current(FE.text, FE.text, {
-         check: !1,
-         useFree: !1
-       })) : (Ka(FE.text), null === (DD = Vc.current) || void 0 === DD || DD.focus(), null === jE || void 0 === jE || jE()))
-     }), [FE, jE, CE]), (0, cD.useEffect)((() => (0, Qm.n)(WE)), [WE]), (0, cD.useEffect)((() => {
-       let DD = !0;
-       Xm.list(dD).then((ED => {
-         DD && QE(ED)
-       })).catch((DD => {
-         console.error("World Code AI: couldn't read the version history", DD)
-       }));
-       const ED = Xm.watch(dD, QE);
- ... (41 more removed lines; see GitHub link above)
+           if (!AU || !BU) return;
+           const pU = Aa.p.addKey({
+             provider: AU,
+             key: RU(AU),
+             baseUrl: "custom" === AU && null !== (UU = (0, va.q)(fU)) && void 0 !== UU ? UU : void 0,
+             models: BU
+           }, YU, null === sU || void 0 === sU ? void 0 : sU.id);
+           ("" !== IU.trim() || sU) && Aa.p.renameKey(pU, IU), hU()
+         }, mU = null === BU || void 0 === BU ? void 0 : BU.find((UU => UU.id === YU));
+       return (0, dU.jsxs)("form", {
+         className: "WorldCodeAiAddKey",
+         onSubmit: UU => {
+           UU.preventDefault(), BU ? gU() : oU()
+         },
+         children: [(0, dU.jsxs)("label", {
+           className: "WorldCodeAiAddKeyField",
+ ... (113 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7240-L7267` → after: `L4431-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4431-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4431-L4479) · [Before (L7240-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7240-L7267)

```diff
-           }
-         }
-         return null !== (aD = cD) && void 0 !== aD ? aD : (0, RE.d)(DD)
-       }(tc, oD) : {
-         text: ""
-       }), [tc, oD]),
-       Hc = function(DD) {
-         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZD;
-         const aD = ec();
-         return qE(!1), OE(!1), GE((cD => [...cD, {
-           ...DD,
-           id: aD,
-           target: ED
-         }])), aD
-       },
-       Qc = DD => DD.target.key === ZD.key,
- ... (12 more removed lines; see GitHub link above)
+           }, UU.id))), (0, dU.jsx)("button", {
+             type: "button",
+             className: "WorldCodeAiKeyLearnMore",
+             onClick: () => {
+               zU(!0), kU()
+             },
+             children: "Type a model name yourself"
+           })]
+         }), BU && (0, dU.jsxs)("label", {
+           className: "WorldCodeAiAddKeyField",
+           children: [(0, dU.jsx)("span", {
+             children: "Name it (optional)"
+           }), (0, dU.jsx)("input", {
+             className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyName",
+             value: IU,
+             maxLength: Aa.h,
+ ... (33 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7269-L7275` → after: `L4481-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4481-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4481-L4498) · [Before (L7269-L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7269-L7275)

```diff
-     function Yc(DD, ED) {
-       return !!(0, EE.t)(EE.Q.getState()) && ((0, IE.k)({
-         ask: DD,
-         askChatGpt: ED
-       }).then((ED => {
-         ED || DD()
-       })), !0)
+     function Ya(UU) {
+       let {
+         step: pU,
+         placement: aU = "left",
+         onPrevious: EU,
+         children: cU
+       } = UU;
+       const {
+         t: XU
+       } = (0, ba.J)();
+       return (0, dU.jsx)(ua.g, {
+         tutorial: "aiHelperOverview",
+         step: pU,
+         text: XU(`codeEditorAiTutorial:${pU}`),
+         placement: aU,
+         onPrevious: EU,
+ ... (2 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7277-L7289` → after: `L4500-L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4500-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4500-L4502) · [Before (L7277-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7277-L7289)

```diff
-     const Uc = DD => {
-         !ka && Yc((() => {
-           DD(!1)
-         }), (0, Wm.e)({
-           hasKey: null !== vT
-         }) ? () => {
-           DD(!0)
-         } : void 0) || DD(!1)
-       },
-       pc = DD => ({
-         request: DD,
-         files: Wc.current,
-         activePath: LD,
+ 
+     function Na(UU) {
+       let {
```

#### 351. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7291-L7328` → after: `L4504-L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4504-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4504-L4528) · [Before (L7291-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7291-L7328)

```diff
-         canChangeWorldCode: Ak(Lc(wa.current))
-       }),
-       Zc = async function(DD, ED) {
-         var cD;
-         let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: kD = void 0 === ED,
-           about: TD = (null !== ED && void 0 !== ED ? ED : DD.trim()),
-           planStep: vD,
-           wordsOnly: sD = !1,
-           asked: ID,
-           failedEdits: uD,
-           isAutoFix: yD = !1,
-           autoFixRound: SD = 0,
-           useFree: CD,
-           retryOf: FD,
- ... (22 more removed lines; see GitHub link above)
+         hasSettings: aU,
+         canEdit: cU
+       } = UU;
+       return (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiNotes", !pU)
+       }), [pU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiGameSettings", aU)
+       }), [aU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiEdits", cU)
+       }), [cU]), (0, ua.j)("aiHelperOverview")
+     }
+     var La = aU(1685);
+ 
+     function Ga(UU, pU) {
+       const aU = UU.getBoundingClientRect(),
+         EU = Math.max(aU.top, ...Array.from(UU.querySelectorAll(".WorldCodeAiModelGroupHeader"), (UU => {
+ ... (9 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7330-L7417` → after: `L4530-L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4530-L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4530-L4540) · [Before (L7330-L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7330-L7417)

```diff
-         const OD = !ZD;
-         OD || null !== BD.get() || RD || (RD = !0, (async () => {
-           try {
-             if (null !== await BD.refresh() || null === BD.getPlayer()) return;
-             const {
-               NotificationProvider: DD
-             } = await Promise.resolve().then((() => aD(1870)));
-             JD = DD.showPromptPopup({
-               title: "aiHelperDataSharing:title",
-               subtitle: "aiHelperDataSharing:subtitle",
-               confirmText: "aiHelperDataSharing:yes",
-               cancelText: "aiHelperDataSharing:no",
-               middleScreenPopupContainerClassName: rD.e
-             });
-             const ED = await JD.getResult();
-             "notificationTornDown" !== ED && BD.set(ED ? "yes" : "no")
- ... (72 more removed lines; see GitHub link above)
+       if (!dU || dU === pU) return;
+       const HU = UU.scrollTop;
+       UU.scrollTop -= EU + XU - dU.getBoundingClientRect().top, pU.getBoundingClientRect().bottom > aU.bottom && (UU.scrollTop = HU, UU.scrollTop += Math.max(0, dU.getBoundingClientRect().bottom - EU))
+     }
+ 
+     function Sa(UU, pU) {
+       if (UU.scrollHeight <= UU.clientHeight + 1) ia(UU);
+       else {
+         if (!(0, Va.scrollKeyNameToTop)(UU, pU)) {
+           const aU = pU.getBoundingClientRect().bottom - UU.getBoundingClientRect().bottom;
+           aU > 0 && (UU.scrollTop += aU), Ga(UU, pU)
```

#### 353. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7419-L7442` → after: `L4542-L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4542-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4542-L4599) · [Before (L7419-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7419-L7442)

```diff
-         const rE = {
-             lookups: bD,
-             lookupRound: WD,
-             worldCodeFiles: MD,
-             viewedPaths: AD
-           },
-           qE = {
-             retry: XD,
-             retryShown: ED,
-             chatGpt: null === NE || void 0 === NE ? void 0 : NE.chatGpt,
-             retryOptions: {
-               check: yE,
-               about: TD,
-               planStep: vD,
-               wordsOnly: sD,
-               useFree: oD,
- ... (8 more removed lines; see GitHub link above)
+         ia(UU)
+       }
+     }
+ 
+     function ia(UU) {
+       const pU = UU.getBoundingClientRect().top;
+       for (const aU of Array.from(UU.querySelectorAll(".WorldCodeAiModelGroup"))) {
+         const UU = aU.querySelector(".WorldCodeAiModelGroupHeader");
+         if (!UU) continue;
+         const EU = pU + UU.offsetHeight,
+           cU = Array.from(aU.querySelectorAll(".WorldCodeAiModelRow")).some((UU => UU.getBoundingClientRect().bottom > EU + 2));
+         UU.classList.toggle("Unpinned", !cU)
+       }
+     }
+ 
+     function ja(UU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7445-L7448` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4602) · [Before (L7445-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7445-L7448)

```diff
-             var ED;
-             return null !== (ED = qE.chatGpt) && void 0 !== ED ? ED : DD ? {
-               reply: ""
-             } : void 0
+             "Escape" !== UU.key || (0, La.f)(UU) || (UU.stopPropagation(), UU.preventDefault(), (0, Va.dismissSuperBotXdNotice)() || (0, Tp.e)() || CU())
```

#### 355. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7450-L7479` → after: `L4604-L4605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4604-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4604-L4605) · [Before (L7450-L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7450-L7479)

```diff
-         if (qD) {
-           var oE;
-           Jc(QE, {
-             isNotice: !0
-           });
-           const DD = Hc({
-             role: "assistant",
-             text: "You're asking ChatGPT this one, as you have no Super Bot.xd usage left.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0,
-             ...qE,
-             chatGpt: null !== (oE = qE.chatGpt) && void 0 !== oE ? oE : {
-               reply: ""
-             }
- ... (14 more removed lines; see GitHub link above)
+         return document.addEventListener("pointerdown", dU), document.addEventListener("keydown", HU, !0), () => {
+           null === EU || void 0 === EU || EU.removeEventListener("scroll", XU), document.removeEventListener("pointerdown", dU), document.removeEventListener("keydown", HU, !0)
```

#### 356. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7481-L7562` → after: `L4607-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4607-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4607-L4659) · [Before (L7481-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7481-L7562)

```diff
-         if (OD) return Jc(QE, {
-           isNotice: !0
-         }), void Hc({
-           role: "assistant",
-           text: `${fD?ea(fD):FE?EE.x:"Bot.xd"} can't be used without the safety check.`,
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           ...qE,
-           needsSafetyCheck: !0,
-           chatGpt: RE(dD)
-         });
-         const LE = new AbortController;
-         cc.current = LE;
-         const xE = ME.turns;
-         xE.requestStarted(QE, void 0 !== PD);
- ... (66 more removed lines; see GitHub link above)
+       }), [nU]);
+       const rU = cU && null !== hU,
+         TU = rU ? "Bot.xd (free) \xb7 once" : hU ? ja(hU) : AU ? Dp.F : "Bot.xd (free)";
+       return (0, dU.jsxs)("div", {
+         ref: KU,
+         className: "WorldCodeAiModelChipRow",
+         onBlur: UU => {
+           var pU;
+           !nU || !UU.relatedTarget || null !== (pU = KU.current) && void 0 !== pU && pU.contains(UU.relatedTarget) || MU(!1)
+         },
+         children: [(0, dU.jsxs)("button", {
+           ref: VU,
+           className: XU()("WorldCodeAiModelChip", nU && "Open"),
+           "aria-expanded": nU,
+           "aria-label": `AI model: ${TU}`,
+           title: "Change AI model",
+ ... (37 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7564-L7600` → after: `L4661-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4661-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4661-L4814) · [Before (L7564-L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7564-L7600)

```diff
-             };
-           let HD = null;
-           if (fD && !UD && !YD) {
-             const DD = Date.now();
-             ac(DD), KE({
-               phase: "checking",
-               startedAt: DD,
-               playingThrough: aD,
-               keyModel: cD
-             });
-             const ED = await mm({
-               ...yE ? {
-                 request: XD
-               } : {},
-               code: (0, wD.i)(VD, (0, QD.n)(fD.model.callFormat)),
-               schematicId: DE
- ... (21 more removed lines; see GitHub link above)
+             })
+           }), (0, dU.jsxs)("div", {
+             className: "WorldCodeAiModelMenuActions",
+             children: [(0, dU.jsxs)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiAddKeyButton",
+               onClick: () => {
+                 MU(!1), pU()
+               },
+               children: [(0, dU.jsx)("span", {
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             }), hU && (0, dU.jsxs)("span", {
+               className: "WorldCodeAiModelMenuBotxd",
+               children: [HU && (rU ? (0, dU.jsxs)("button", {
+                 className: "WorldCodeAiKeyLearnMore",
+ ... (138 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7602-L7621` → after: `L4816-L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4816-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4816-L4951) · [Before (L7602-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7602-L7621)

```diff
-           const rD = new Map,
-             qD = DD => {
-               var ED;
-               const aD = `${DD.format} ${DD.nativeTools}`,
-                 cD = null !== (ED = rD.get(aD)) && void 0 !== ED ? ED : (0, wD.e)(zm(), VD, DD);
-               return rD.set(aD, cD), cD
-             },
-             BD = (0, wD.j)(VD),
-             JD = (0, EE.w)(null === (fE = EE.Q.getState().status) || void 0 === fE ? void 0 : fE.provider),
-             RD = (DD, ED) => {
-               mc.current = null, null !== ED && xE.refused(QE, ED, "unsafe" === DD.safety ? "answerUnsafe" : "answerUnchecked"), Jc(QE, {
-                 isNotice: !0
-               }), Hc({
-                 role: "assistant",
-                 text: "unsafe" === DD.safety ? hc(bE, DD.categories) : "Bloxd's safety check couldn't look at that answer, so it isn't shown. Try again in a minute.",
-                 changes: [],
- ... (4 more removed lines; see GitHub link above)
+         }
+       }
+     }
+ 
+     function Oa(UU) {
+       return Array.isArray(UU) && UU.every((UU => {
+         if ("object" !== typeof UU || null === UU || !("id" in UU) || !("at" in UU) || !("label" in UU) || !("files" in UU)) return !1;
+         const pU = UU.files;
+         return "object" === typeof pU && null !== pU && Object.values(pU).every((UU => "string" === typeof UU))
+       }))
+     }
+ 
+     function UE(UU, pU) {
+       const aU = Object.keys(UU);
+       return aU.length === Object.keys(pU).length && aU.every((aU => UU[aU] === pU[aU]))
+     }
+ ... (120 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7623-L7767` → after: `L4953-L4977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4953-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4953-L4977) · [Before (L7623-L7767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7623-L7767)

```diff
-             LD = async DD => {
-               var ED;
-               const cD = "superBotXd" === DD ? JD : TE,
-                 mD = Date.now();
-               ac(mD), KE({
-                 phase: "thinking",
-                 startedAt: mD,
-                 playingThrough: aD,
-                 isSuperBot: "superBotXd" === DD,
-                 model: cD.name
-               });
-               const kD = jE < 0 ? AE : AE.slice(0, jE),
-                 TD = kD.findLastIndex((DD => "assistant" === DD.role && !DD.isNotice && !DD.leftOut && Qc(DD))),
-                 vD = kD[TD],
-                 yD = kD.findIndex((DD => DD.id === PD)),
-                 SD = kD.slice(0, Math.max(0, TD)).findLastIndex((DD => "user" === DD.role)),
- ... (129 more removed lines; see GitHub link above)
+             children: hU ? "Hide" : "Compare"
+           }), qU.length > 0 && sU && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             onClick: sU,
+             children: "Go back to this code"
+           }), 0 === qU.length && (0, dU.jsx)("span", {
+             className: "WorldCodeAiSnapshotNow",
+             children: "Same as your code now"
+           })]
+         }), hU && (0, dU.jsxs)("div", {
+           className: "WorldCodeAiChanges",
+           children: [(0, dU.jsx)("p", {
+             className: "WorldCodeAiSnapshotCompareNote",
+             children: "What changed since then:"
+           }), (0, dU.jsx)("div", {
+             ref: rU,
+ ... (9 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7769-L7839` → after: `L4979-L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4979-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L4979-L5015) · [Before (L7769-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7769-L7839)

```diff
-               } catch (AD) {
-                 if (LE.signal.aborted) throw AD;
-                 console.warn(`AI Helper: ${cD.name} couldn't be reached`, AD), MD = {
-                   kind: "failed"
-                 }
-               }
-               if ("answered" === MD.kind || "refused" === MD.kind || "blocked" === MD.kind) {
-                 const ED = {
-                   input: VD,
-                   responder: "superBotXd" === DD ? "super_bot_xd" : "bot_xd",
-                   model: cD.name,
-                   promptVersion: lD(eD),
-                   safetyScores: MD.scores
-                 };
-                 if ("answered" === MD.kind) {
-                   const DD = "" === MD.reply.answer;
- ... (55 more removed lines; see GitHub link above)
+               }), (0, dU.jsx)(ma, {
+                 change: UU
+               })]
+             }, UU.path)))
+           })]
+         })]
+       })
+     }
+ 
+     function sE(UU) {
+       let {
+         snapshots: pU,
+         files: aU,
+         now: EU,
+         onRestore: cU
+       } = UU;
+ ... (21 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7841-L7913` → after: `L5017-L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5017-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5017-L5080) · [Before (L7841-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7841-L7913)

```diff
-             };
-             try {
-               const DD = await (0, pE.c)(fD, mD, {
-                 signal: LE.signal,
-                 onProgress: kD,
-                 tools: BD,
-                 continueFrom: jD
-               });
-               ZD = DD, ME = {
-                 model: fD.name ? `${fD.name} \xb7 ${fD.model.name}` : fD.model.name
-               }, DD.isCutShort && (uE = function(DD, ED, aD) {
-                 return {
-                   request: aD,
-                   written: ED.written,
-                   cutCall: ED.cutCall,
-                   keyId: DD.id,
- ... (57 more removed lines; see GitHub link above)
+             }, UU.id)
+           }))
+         })]
+       })
+     }
+     var hE = aU(55955);
+ 
+     function DE(UU) {
+       let {
+         notes: pU,
+         outline: aU,
+         uF: cU,
+         onDelete: XU
+       } = UU;
+       const [HU, sU] = (0, EU.useState)(""), [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), nU = pU.length >= hE.m, MU = aU.callbacks.length + aU.commands.length + aU.functions.length > 0;
+       return (0, dU.jsxs)("div", {
+ ... (48 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7915-L7945` → after: `L5082-L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5082-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5082-L5158) · [Before (L7915-L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7915-L7945)

```diff
-             NE = !0
-           }
-           const tE = zm(),
-             oE = (0, JE.k)(ZD.answer, OD, CD, cE, tE.callbackNames(), WE ? eD.c : void 0, iE, new Set([(0, wD.z)(CD, cE, WE), cE, ...AD, ...Object.keys(null !== MD && void 0 !== MD ? MD : {})].filter((DD => null !== DD))), tE.realName),
-             dE = sD ? {
-               ...oE,
-               changes: [],
-               failedEdits: [],
-               inPlace: !1,
-               worldCode: [],
-               plan: [],
-               actions: []
-             } : oE;
-           if (!NE && !pD) {
-             const DD = Date.now();
-             ac(DD), KE({
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             type: "submit",
+             disabled: "" === HU.trim() || vU,
+             children: vU ? "Adding\u2026" : "Add"
+           })]
+         }), nU && (0, dU.jsxs)("p", {
+           className: "WorldCodeAiHint",
+           children: ["That's ", hE.m, " notes, the most it keeps: delete one to add another."]
+         }), hU && (0, dU.jsx)("p", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), (0, dU.jsx)("p", {
+           className: "WorldCodeAiAboutHeading",
+           children: "In your code now"
+         }), MU ? (0, dU.jsxs)("ul", {
+ ... (61 more added lines; see GitHub link above)
```

#### 363. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7947-L7999` → after: `L5160-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5160-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5160-L5241) · [Before (L7947-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L7947-L7999)

```diff
-             aa = Ea(dE.changes),
-             ca = "direct" === iE ? (0, XE.e)(aa) : [],
-             ma = ca.length > 0 ? {
-               ...dE,
-               changes: dE.changes.map((DD => ({
-                 ...DD,
-                 after: (0, XE.q)(DD.after, ca)
-               })))
-             } : dE,
-             ka = ma.changes.filter((DD => WE && (0, eD.f)(DD.path))).map((DD => ({
-               ...DD,
-               path: (0, eD.g)(DD.path)
-             }))),
-             Ta = ma.changes.filter((DD => !WE || !(0, eD.f)(DD.path))),
-             va = ka.length > 0 ? {
-               ...ma,
- ... (37 more removed lines; see GitHub link above)
+             children: "Yes, remember it"
+           }), (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             onClick: () => {
+               EU(!1)
+             },
+             children: "No"
+           })]
+         })]
+       })
+     }
+     var nE = aU(55962);
+ 
+     function ME(UU) {
+       let {
+         steps: pU,
+ ... (66 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8002-L8053` → after: `L5252-L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5252-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5252-L5274) · [Before (L8002-L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8002-L8053)

```diff
-             Na = 0 === va.changes.length && 0 === va.worldCode.length,
-             Ga = Ma.length > 0 && ("direct" === iE || hD && Na && Ma.every(KD)),
-             ta = UD ? [] : va.notes,
-             Ka = UD ? [] : va.plan,
-             Ha = Ga && Na && 0 === ta.length,
-             Qa = eE ? va.question : null,
-             qa = ZD.isCutShort ? va.text.replace(/(<tool_call|<function=|<\|channel\||\{\s*"jsonrpc")[\s\S]*$/, "").trim() : va.text,
-             Ba = ZD.isCutShort && !uE ? "\n\nThe answer got too long and was cut off, so part of it is missing. Try asking for one thing at a time." : "",
-             Ra = Va.length > 0 && va.changes.length > 0 && !ZD.isCutShort ? "\n\nPart of this answer couldn't go in, so it isn't in the change." : "",
-             Xa = 0 === va.changes.length && 0 === Va.length && 0 === Ca.length && 0 === ka.length && 0 === va.worldCode.length,
-             oa = () => va.changes.length > 0 ? "Here's a change for your code." : ka.length > 0 ? "This changes your World Code." : va.worldCode.length > 0 ? "This needs World Code." : Ca.length > 0 ? `I'll put it into ${Ca.map((DD=>DD.path)).join(" and ")}.` : Qa ? "Quick questi … [truncated]
-             La = Xa && 0 === Ma.length && null === Qa && 0 === Ka.length && 0 === ta.length && 0 === va.actions.length,
-             xa = "botXd" === xm(ME) && !sD && La && (0, QD.i)({
-               ...ZD,
-               words: qa,
-               leavesCodeSame: va.leavesCodeSame
- ... (36 more removed lines; see GitHub link above)
+             children: [(0, dU.jsx)("input", {
+               className: "WorldCodeAiInput",
+               value: XU,
+               maxLength: 200,
+               placeholder: "Or type your own answer",
+               "aria-label": "Your own answer",
+               onChange: UU => {
+                 HU(UU.target.value)
+               },
+               onKeyDown: UU => {
+                 UU.stopPropagation()
+               }
+             }), (0, dU.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton",
+               type: "submit",
+               disabled: "" === XU.trim(),
+ ... (7 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8055-L8078` → after: `L5276-L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5276-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5276-L5330) · [Before (L8055-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8055-L8078)

```diff
-             za = PE && void 0 !== FD ? (ZE = FD, OE = ia, GE((DD => DD.map((DD => DD.id === ZE ? {
-               ...OE,
-               id: ZE,
-               target: DD.target
-             } : DD)))), ZE) : Hc(ia),
-             fa = va.inPlace && xD && !Ia && !ZD.isCutShort && !ZD.hasCallsFromReasoning,
-             la = fa && await Fm({
-               id: za,
-               changes: va.changes
-             }, TD);
-           if (!va.inPlace || Ia || la || Jc(za, {
-               editedInPlace: void 0
-             }), ua && void 0 !== ia.note && ((la || Ia || Xa) && !LE.signal.aborted ? Yk({
-               id: za,
-               note: ia.note,
-               changes: [],
- ... (8 more removed lines; see GitHub link above)
+             children: "Let the AI pick"
+           })]
+         })]
+       })
+     }
+     const bE = /^(?:const|let|var)\s+CONFIG\s*=\s*\{/gm;
+ 
+     function CE(UU, pU) {
+       let aU = 0;
+       for (; aU < pU;) {
+         const EU = UU[aU],
+           cU = UU[aU + 1];
+         let XU = aU + 1;
+         if ("/" === EU && "/" === cU) {
+           const pU = UU.indexOf("\n", aU);
+           XU = -1 === pU ? UU.length : pU
+ ... (39 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8080-L8104` → after: `L5332-L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5332-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5332-L5341) · [Before (L8080-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8080-L8104)

```diff
-           Ia && (Jc(za, {
-             warningsSentBack: !0
-           }), ra((DD => [{
-             id: ec(),
-             text: (0, Pa.u)(sa),
-             shown: "Fix this line",
-             check: !1,
-             isAutoFix: !0,
-             autoFixRound: kE + 1
-           }, ...DD]))), la && Am(va.changes, cE).forEach(((DD, ED) => {
-             const aD = () => {
-               Hc({
-                 role: "assistant",
-                 text: Pm(DD.path),
-                 changes: [],
-                 status: "offered",
- ... (9 more removed lines; see GitHub link above)
+           continue
+         }
+         if ("/" === pU && "*" === UU[cU + 1]) {
+           const pU = UU.indexOf("*/", cU + 2);
+           if (-1 === pU) return null;
+           cU = pU + 2, aU.push({
+             type: "comment",
+             text: UU.slice(dU + 2, pU).trim(),
+             start: dU,
+             end: cU
```

#### 367. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8106-L8125` → after: `L5343-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5343-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5343-L5349) · [Before (L8106-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8106-L8125)

```diff
-           const Ya = 0 === Ma.length ? va.actions.find((DD => "switchToWorldCode" === DD.kind)) : void 0,
-             Ua = va.changes.length > 0 && !la && xD,
-             pa = la ? va.changes.map((DD => ({
-               path: DD.path,
-               text: DD.before
-             }))) : void 0,
-             ga = ka.length > 0 && ua && !!SE,
-             Za = ga && !Ua;
-           if (ka.length > 0) {
-             const DD = Hc({
-               role: "assistant",
-               text: "This is the part of the change that goes in World Code.",
-               changes: ka,
-               status: "offered",
-               warnings: Ea(ka, !1),
-               answeredBy: ME,
- ... (4 more removed lines; see GitHub link above)
+           continue
+         }
+         if ('"' === pU || "'" === pU || "`" === pU) {
+           for (cU++; cU < UU.length && UU[cU] !== pU;) {
+             if ("\\" === UU[cU]) cU++;
+             else if ("\n" === UU[cU] && "`" !== pU) return null;
+             cU++
```

#### 368. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8127-L8166` → after: `L5351-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5351-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5351-L5356) · [Before (L8127-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8127-L8166)

```diff
-           if ("stopped" === (Ga ? await Nk(Ma, Aa, {
-               replaced: pa,
-               signal: LE.signal
-             }) : "none")) return void Hc({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0
-           });
-           Ca.length > 0 && ra((DD => [...Ca.map((DD => ({
-             id: ec(),
-             text: dm(XD, DD.path, DD.code),
-             shown: "Put the code in",
-             followUp: {
- ... (24 more removed lines; see GitHub link above)
+           if (cU >= UU.length) return null;
+           cU++, aU.push({
+             type: "`" === pU ? "template" : "string",
+             text: UU.slice(dU, cU),
+             start: dU,
+             end: cU
```

#### 369. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8168-L8229` → after: `L5358-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5358-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5358-L5366) · [Before (L8168-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8168-L8229)

```diff
-           else if (Oa) {
-             const DD = va.worldCode.join("\n\n"),
-               ED = "switchToWorldCode" === (null === Ya || void 0 === Ya ? void 0 : Ya.kind) ? Ya.request : null,
-               aD = ba ? function(DD, ED) {
-                 return `In a code block, they asked: "${DD}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
-               }(XD, DD) : null;
-             Pk(null !== aD && void 0 !== aD ? aD : ED ? function(DD) {
-               return `In a code block, they asked for this in World Code, which is open now: ${DD}`
-             }(ED) : null, {
-               check: pD,
-               about: TD,
-               useFree: oD,
-               lookupOf: QE
-             }, ba ? DD : void 0)
-           }
-           const da = !!aE && 0 === ka.length && !Oa && ("switchToWorldCode" === (null === Ya || void 0 === Ya ? void 0 : Ya.kind) || ua && va.worldCode.length > 0);
- ... (46 more removed lines; see GitHub link above)
+           continue
+         }
+         const HU = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(UU.slice(cU, cU + 40));
+         if (HU && ("-" !== pU || ":" === (null === (XU = aU[aU.length - 1]) || void 0 === XU ? void 0 : XU.text))) {
+           cU += HU[0].length, aU.push({
+             type: "number",
+             text: HU[0],
+             start: dU,
+             end: cU
```

#### 370. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8231-L8251` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5368) · [Before (L8231-L8251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8231-L8251)

```diff
-           else {
-             const DD = Da instanceof QD.b ? Da.reason : "failed",
-               ED = Da instanceof QD.b ? Da.why : void 0,
-               aD = "unavailable" === DD && null === zD && void 0 === ED ? (0, EE.B)(EE.Q.getState()) : null,
-               cD = Wm.h[DD] && dD,
-               mD = null !== ED && void 0 !== ED ? ED : !cD || "busy" !== DD && "unavailable" !== DD ? (0, QD.v)(DD) : "Bot.xd doesn't seem to be working right now.";
-             Hc({
-               role: "assistant",
-               text: null === aD ? mD : `${mD} ${aD}`,
-               changes: [],
-               status: "offered",
-               isNotice: !0,
-               ...qE,
-               isFreeUnavailable: "unavailable" === DD || void 0,
-               isCheckUnavailable: "checkUnavailable" === DD || void 0,
-               chatGpt: RE(cD),
- ... (5 more removed lines; see GitHub link above)
+           continue
```

#### 371. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8253-L8273` → after: `L5370-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5370-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5370-L5375) · [Before (L8253-L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8253-L8273)

```diff
-         var ZE, OE
-       }, Oc = (DD, ED, aD, cD) => {
-         const mD = function(DD, ED) {
-           return "refused" === DD.problem ? null : {
-             notice: DD.problem,
-             model: ED.model.name,
-             company: (0, UE.l)(ED.provider, ED.baseUrl, !0),
-             isServer: "custom" === ED.provider,
-             detail: DD.detail && (0, YE.A)(DD.detail, ED.key)
-           }
-         }(DD, ED);
-         if (!mD) return (DD => {
-           Jc(DD, {
-             leftOut: !0
-           })
-         })(aD), void Hc({
- ... (5 more removed lines; see GitHub link above)
+         const sU = /^[A-Za-z_$][\w$]*/.exec(UU.slice(cU, cU + 80));
+         if (sU) cU += sU[0].length, aU.push({
+           type: "word",
+           text: sU[0],
+           start: dU,
+           end: cU
```

#### 372. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8275-L8280` → after: `L5377-L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5377-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5377-L5473) · [Before (L8275-L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8275-L8280)

```diff
-         Hc({
-           role: "assistant",
-           text: "",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
+         else if (cU++, aU.push({
+             type: "punct",
+             text: pU,
+             start: dU,
+             end: cU
+           }), "{[(".includes(pU)) EU++;
+         else if ("}])".includes(pU) && (EU--, 0 === EU)) return aU
+       }
+       return null
+     }
+ 
+     function fE(UU) {
+       const pU = UU.slice(1, -1);
+       let aU = "";
+       for (let EU = 0; EU < pU.length; EU++) {
+         if ("\\" !== pU[EU]) {
+ ... (81 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8282-L8293` → after: `L5475-L5476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5475-L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5475-L5476) · [Before (L8282-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8282-L8293)

```diff
-           keyNotice: mD
-         })
-       }, dc = function() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const ED = ta.trim();
-         if ("" === ED || tE && Ha.length >= 3) return;
-         const aD = ka && null !== vT;
-         if (!(!aD && null !== vT && !VD.e.get()) && null === dE.h.get()) return void(0, dE.c)().then((DD => {
-           null !== DD && Dm.current()
-         }));
-         const cD = (0, Wm.e)({
-           hasKey: null !== vT
+           kind: "boolean",
+           value: "true" === TU.text
```

#### 374. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8295-L8346` → after: `L5478-L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5478-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5478-L5481) · [Before (L8295-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8295-L8346)

```diff
-         if (tE || aD || DD || !Yc((() => {
-             Dm.current()
-           }), cD ? () => {
-             Dm.current(!0)
-           } : void 0)) {
-           if (Ta(!1), qa) {
-             const cD = tm(qa, ED),
-               mD = Km(qa, ED),
-               kD = {
-                 check: !0,
-                 useFree: aD,
-                 isSelfContained: !0
-               };
-             return DD && !tE ? Zc(cD, mD, {
-               ...kD,
-               viaChatGpt: DD
- ... (36 more removed lines; see GitHub link above)
+         XU = MU, rU && "," === (null === (vU = aU[XU]) || void 0 === vU ? void 0 : vU.text) && (XU += 2)
+       }
+       return EU.slice(0, 30)
+     }
```

#### 375. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8349-L8350` → after: `L5484-L5512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5484-L5512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5484-L5512) · [Before (L8349-L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8349-L8350)

```diff
-       if (tE) {
-         if (Ha.length < 3) {
+       const EU = WE(UU).find((UU => UU.key === pU.key));
+       if (!EU || EU.kind !== pU.kind || EU.raw !== pU.raw) return null;
+       let cU;
+       if ("number" === pU.kind) {
+         if ("number" !== typeof aU || !Number.isFinite(aU)) return null;
+         cU = String(Number(aU.toPrecision(12)))
+       } else if ("boolean" === pU.kind) {
+         if ("boolean" !== typeof aU) return null;
+         cU = aU ? "true" : "false"
+       } else {
+         if ("string" !== typeof aU) return null;
+         const UU = pU.raw.startsWith("'") ? "'" : '"',
+           EU = "'" === UU ? '"' : "'";
+         XU = aU, cU = `${dU=aU.includes(UU)&&!aU.includes(EU)?EU:UU}${XU.slice(0,200).replace(/\\/g,"\\\\").replace('"'===dU?/"/g:/'/g,`\\${dU}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0 … [truncated]
+       }
+       var XU, dU;
+ ... (13 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8352-L8359` → after: `L5514-L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5514-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5514-L5515) · [Before (L8352-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8352-L8359)

```diff
-           const mD = null !== (cD = aD.useFree) && void 0 !== cD ? cD : ka && null !== vT;
-           mD && Ta(!1), ra([...Ha, {
-             id: ec(),
-             text: DD,
-             shown: ED,
-             ...aD,
-             useFree: mD
-           }])
+           const pU = WE(hU).find((pU => pU.key === UU));
+           pU && pU.value !== aU && sU.get(UU) === pU.value && (hU = null !== (DU = qE(hU, pU, aU)) && void 0 !== DU ? DU : hU)
```

#### 377. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8361-L8375` → after: `L5517-L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5517-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5517-L5525) · [Before (L8361-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8361-L8375)

```diff
-       } else Zc(DD, ED, aD)
-     }(0, cD.useEffect)((() => {
-       var DD, ED, aD;
-       const [cD, ...mD] = Ha;
-       if (tE || !cD || Tc > 0) return;
-       const kD = null === (DD = cD.followUp) || void 0 === DD ? void 0 : DD.lookupOf;
-       if (void 0 !== kD && !AE.some((DD => DD.id === kD))) return void ra(mD);
-       if (null === (ED = cD.replaced) || void 0 === ED ? void 0 : ED.some((DD => {
-           var ED;
-           let {
-             path: aD,
-             text: cD
-           } = DD;
-           return (null !== (ED = oD[aD]) && void 0 !== ED ? ED : "") === cD
-         }))) {
+         return hU === dU ? [] : [{
+           path: cU,
+           text: hU
+         }]
+       }))
+     }
+ 
+     function RE(UU) {
+       if (!Number.isInteger(UU)) {
```

#### 378. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8377-L8384` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5527-L5528) · [Before (L8377-L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8377-L8384)

```diff
-         const DD = (null !== (TD = cD.until) && void 0 !== TD ? TD : 0) - Date.now();
-         if (DD <= 0) return void ra(mD);
-         const ED = setTimeout((() => {
-           ra((DD => [...DD]))
-         }), DD);
-         return () => {
-           clearTimeout(ED)
-         }
+         const aU = Math.min(3, (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length);
+         return 10 ** -Math.max(1, aU)
```

#### 379. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8386-L8407` → after: `L5530-L5572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5530-L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5530-L5572) · [Before (L8386-L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8386-L8407)

```diff
-       if (void 0 !== cD.opensPath && cD.opensPath !== LD) {
-         var vD;
-         (null === (vD = cm.current) || void 0 === vD ? void 0 : vD.id) !== cD.id && (cm.current = {
-           id: cD.id,
-           until: Date.now() + 3e3
-         }, am.current({
-           role: "assistant",
-           text: Pm(cD.opensPath),
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), gD(cD.opensPath, 1));
-         const DD = cm.current.until - Date.now();
-         if (DD > 0) {
-           const ED = setTimeout((() => {
- ... (6 more removed lines; see GitHub link above)
+       const aU = Math.abs(UU);
+       return aU >= 100 ? 10 ** (Math.floor(Math.log10(aU)) - 1) : 1
+     }
+ 
+     function FE(UU) {
+       return UU.comment ? UU.comment.charAt(0).toUpperCase() + UU.comment.slice(1) : xE(UU.key)
+     }
+ 
+     function PE(UU) {
+       return "boolean" === typeof UU ? UU ? "on" : "off" : "number" === typeof UU ? String(UU) : UU.length > 20 ? `\u201c${UU.slice(0,19)}\u2026\u201d` : `\u201c${UU}\u201d`
+     }
+ 
+     function IE(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "changing";
+       if (0 === UU.length) return `Before ${pU} settings`;
+       const aU = 3 === UU.length ? 3 : 2,
+ ... (27 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8409-L8441` → after: `L5574-L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5574-L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5574-L5620) · [Before (L8409-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8409-L8441)

```diff
-       const nD = null !== (aD = cD.followUp) && void 0 !== aD ? aD : {
-         ...void 0 === cD.shown ? {} : {
-           check: cD.check,
-           wordsOnly: cD.wordsOnly,
-           isSelfContained: cD.isSelfContained,
-           isAutoFix: cD.isAutoFix,
-           autoFixRound: cD.autoFixRound
-         },
-         useFree: cD.useFree
-       };
-       if (Om(nD) && (0, EE.t)(EE.Q.getState())) {
-         if (nm !== cD.id) {
-           sm(cD.id);
-           const DD = (0, Wm.e)({
-             hasKey: null !== pE.q.activeKey(),
-             shown: cD.shown,
- ... (17 more removed lines; see GitHub link above)
+       return pU
+     }
+ 
+     function uE(UU, pU) {
+       const aU = BE(pU);
+       return [...BE(UU)].filter((UU => !aU.has(UU)))
+     }
+     const YE = new Map([
+         ["tick", ["second", "minute", "timer", "time", "every", "countdown", "wave", "always", "clock"]],
+         ["playerCommand", ["command", "/"]],
+         ["onPlayerJoin", ["join", "start", "welcome", "spawn", "enter", "arrive"]],
+         ["onPlayerLeave", ["leave", "left", "goodbye", "bye", "quit"]],
+         ["onPlayerChat", ["chat", "message", "say", "type"]],
+         ["onPlayerJump", ["jump"]],
+         ["onPlayerClick", ["click", "tap"]],
+         ["onPlayerAttack", ["attack", "hit", "swing"]],
+ ... (31 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8443-L8491` → after: `L5622-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5622-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5622-L5631) · [Before (L8443-L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8443-L8491)

```diff
-         if (null === eE || void 0 === eE || eE(), "change" === VE.action) return Xa(VE), void(null === (DD = Vc.current) || void 0 === DD || DD.focus());
-         Xa(null), ym.current(tm(VE), Km(VE), {
-           check: !1,
-           wordsOnly: "explain" === VE.action,
-           isSelfContained: !0
-         })
-       }
-     }), [VE, eE]);
-     const Sm = (DD, ED, aD) => {
-         Xm.add(dD, DD, ED, Date.now(), aD).then(QE).catch((DD => {
-           console.error("World Code AI: couldn't keep a version of the code", DD)
-         }))
-       },
-       Cm = (0, cD.useRef)(new Set),
-       Fm = async function(DD, ED) {
-         let {
- ... (33 more removed lines; see GitHub link above)
+         const XU = null !== (cU = YE.get(pU)) && void 0 !== cU ? cU : [];
+         return !!(EU.includes(pU.toLowerCase()) || XU.includes("/") && EU.includes("/")) || SE(aU, [...XU.flatMap(LE), ...LE(UU.plainWords.join(" ")), ...UU.configKeys.flatMap(LE)])
+       }))
+     }
+ 
+     function jE(UU, pU) {
+       const aU = pU ? LE(pU) : [];
+       if (!pU || 0 === aU.length) return UU.map((() => {}));
+       const EU = UU.map((UU => iE(UU, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)))),
+         cU = new Set(UU.flatMap(((UU, pU) => {
```

#### 382. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8493-L8510` → after: `L5633-L5635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5633-L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5633-L5635) · [Before (L8493-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8493-L8510)

```diff
-           const cD = null === (aD = ED.findLast((ED => "user" === ED.role && ED.id < DD.id))) || void 0 === aD ? void 0 : aD.planStep;
-           return cD ? ED.map((DD => {
-             var ED;
-             return DD.id === cD.planId ? {
-               ...DD,
-               planDone: Math.max(null !== (ED = DD.planDone) && void 0 !== ED ? ED : 0, cD.index + 1)
-             } : DD
-           })) : ED
-         })), bc.current = Date.now(), !0
-       }, Vm = !tE && 0 === Tc && (0 === Ha.length || Ha[0].id === nm), Gm = (0, cD.useRef)((() => Promise.resolve(!0)));
-     Gm.current = async () => {
-       var DD;
-       const ED = ME.pendingApply;
-       if (!ED || ED.targetKey !== ZD.key) return !0;
-       const aD = AE.find((DD => DD.id === ED.entryId));
-       if (!aD || "offered" !== aD.status) return ME.pendingApply = void 0, !0;
- ... (2 more removed lines; see GitHub link above)
+           return EU[pU] && null !== (aU = UU.uses) && void 0 !== aU ? aU : []
+         }))),
+         XU = UU.map(((UU, pU) => {
```

#### 383. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8512` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5637) · [Before (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8512)

```diff
-           return (null !== (ED = Wc.current[DD.path]) && void 0 !== ED ? ED : "") === DD.before
+           return EU[pU] || (null !== (aU = UU.uses) && void 0 !== aU ? aU : []).some((UU => cU.has(UU)))
```

#### 384. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8514-L8565` → after: `L5639-L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5639-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5639-L5648) · [Before (L8514-L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8514-L8565)

```diff
-       if (Date.now() > ED.until) return ME.pendingApply = void 0, mD && Hc({
-         role: "assistant",
-         text: "That change couldn't go in. Press Apply to try again.",
-         changes: [],
-         status: "offered",
-         isNotice: !0
-       }), !0;
-       if (!mD || Cm.current.has(aD.id)) return !1;
-       const kD = await Fm({
-         id: aD.id,
-         changes: cD,
-         isPartial: void 0 !== ED.picked
-       }, gk(aD.id), {
-         tryAgainLater: !0
-       });
-       kD && ME.pendingApply === ED && (ME.pendingApply = void 0), kD && ED.byItself && Jc(aD.id, {
- ... (36 more removed lines; see GitHub link above)
+       if (!EU.includes(!0)) return UU.map((() => {}));
+       const dU = new Set(UU.flatMap((UU => UU.names)));
+       return UU.map(((UU, EU) => {
+         if (0 === UU.names.length) {
+           var HU, sU;
+           const EU = (null !== (HU = UU.takesOut) && void 0 !== HU ? HU : []).filter((UU => ("CONFIG" === UU || YE.has(UU)) && !dU.has(UU)));
+           return 0 === EU.length || iE({
+             ...UU,
+             names: EU
+           }, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)) || (null !== (sU = UU.removedUses) && void 0 !== sU ? sU : []).some((UU => cU.has(UU))) ? void 0 : "takesOut"
```

#### 385. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8567-L8568` → after: `L5650-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5650-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5650-L5699) · [Before (L8567-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8567-L8568)

```diff
-       }, ...ED])), !0)
-     }, (0, cD.useEffect)((() => {
+         if (!XU[EU]) return UU.onlyAdds ? "adds" : "changes"
+       }))
+     }
+     const eE = new Map([
+       ["tick", "Runs all the time"],
+       ["playerCommand", "Chat commands like /help"],
+       ["onPlayerJoin", "When a player joins"],
+       ["onPlayerLeave", "When a player leaves"],
+       ["onPlayerChat", "Chat messages"],
+       ["onPlayerJump", "When a player jumps"],
+       ["onPlayerClick", "When a player clicks"],
+       ["onPlayerAttack", "When a player attacks"],
+       ["onPlayerKilledOtherPlayer", "When someone gets a kill"],
+       ["onPlayerDamagingOtherPlayer", "When players hit each other"],
+       ["onPlayerKilledMob", "When a player kills a mob"],
+       ["onPlayerDamagingMob", "When a player hits a mob"],
+ ... (34 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8570-L8749` → after: `L5701-L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5701-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5701-L5723) · [Before (L8570-L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8570-L8749)

```diff
-       if ((null === (DD = ME.pendingInsert) || void 0 === DD ? void 0 : DD.targetKey) !== ZD.key) return;
-       const ED = setInterval((() => {
-         Rm.current() && clearInterval(ED)
-       }), 250);
-       return () => {
-         clearInterval(ED)
-       }
-     }), [ME, ZD.key, CE, oD]);
-     const im = DD => {
-         Cc((() => {
-           (0, sD.d)()
-         }), Math.max(0, bc.current + 600 - Date.now())), Hc({
-           role: "assistant",
-           text: DD ? "Saving your game with //export, without this change. Apply it and ask me to save again to keep it too." : "Saving your game with //export. The chat says when it's saved.",
-           changes: [],
-           status: "offered",
- ... (164 more removed lines; see GitHub link above)
+       return null !== (pU = eE.get(UU)) && void 0 !== pU ? pU : "CONFIG" === UU ? "Settings" : void 0
+     }
+     eE.keys();
+     const tE = /^(?:export\s+)?(?:async\s+)?function\b|^(?:(?:const|let|var)\s+)?\w+\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|\w+\s*=>)/;
+ 
+     function JE(UU) {
+       const pU = UU.trim();
+       return "" === pU || /^(?:\/\/|\/\*|\*)/.test(pU)
+     }
+ 
+     function yE(UU) {
+       const pU = UU.map((UU => UU.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "").replace(/\/\/.*$/, ""))).join("\n");
+       return ["{}", "()", "[]"].every((UU => {
+         let [aU, EU] = UU;
+         return pU.split(aU).length === pU.split(EU).length
+       }))
+ ... (7 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8751` → after: `L5725-L5729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5725-L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5725-L5729) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8751)

```diff
-           LE(await om.remove(dD, ED))
+           const XU = UU.slice(aU, EU).find((UU => tE.test(UU)));
+           pU.push({
+             name: void 0 === XU ? null : null !== (cU = mE(XU)) && void 0 !== cU ? cU : null,
+             lines: UU.slice(aU, EU)
+           }), aU = EU
```

#### 388. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8753-L8821` → after: `L5731-L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5731-L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5731-L5755) · [Before (L8753-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8753-L8821)

```diff
-       } catch (cD) {
-         console.error("World Code AI: couldn't forget a note", cD), Jc(DD.id, {
-           forgetStatus: void 0
-         })
-       }
-     }, Qk = (0, cD.useCallback)((DD => DD.flatMap((DD => (0, Qm.q)(zm(), DD, WE)))), [WE]), rk = (0, cD.useRef)({}), qk = (0, cD.useRef)({}), Bk = (0, cD.useRef)(Promise.resolve()), Jk = (0, cD.useRef)([]), Rk = (0, cD.useRef)(new Map), Xk = (0, cD.useRef)(new Map), Lk = (0, cD.u … [truncated]
-       Aa.current = !1, Jk.current = [], Rk.current = new Map, Xk.current = new Map, Lk.current = null, rk.current = {}, qk.current = {}, Ga(null)
-     }, ik = async () => {
-       if (!Na) return;
-       const DD = Wc.current,
-         ED = function(DD, ED, aD) {
-           return Object.entries(ED).flatMap((ED => {
-             var cD;
-             let [mD, kD] = ED;
-             const TD = aD[mD];
-             if (void 0 === TD) return [];
- ... (53 more removed lines; see GitHub link above)
+       };
+       for (let cU = 1; cU < UU.length; cU++)
+         if (tE.test(UU[cU])) {
+           let pU = cU;
+           for (; pU > aU && JE(UU[pU - 1]);) pU--;
+           EU(pU)
+         } return EU(UU.length), pU
+     }
+ 
+     function oE(UU) {
+       const pU = kE(UU.removed),
+         aU = kE(UU.added);
+       if (pU.length + aU.length <= 1) return [UU];
+       const EU = [];
+       let cU = 0,
+         XU = 0;
+ ... (9 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8823-L8825` → after: `L5757-L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5757-L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5757-L5767) · [Before (L8823-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8823-L8825)

```diff
-       return "unchecked" === aD.safety ? jk : "ok" !== aD.safety ? function(DD, ED) {
-         return zc(ED) ? DD("aiHelperRefusal:noteRefused") : DD("aiHelperRefusal:noteFlagged", {
-           categories: fc(DD, ED)
+       else {
+         if (!(XU < aU.length) || dU(aU[XU].name, pU, cU)) {
+           EU.push({
+             removed: pU.slice(cU).flatMap((UU => UU.lines)),
+             added: aU.slice(XU).flatMap((UU => UU.lines))
+           });
+           break
+         }
+         EU.push({
+           removed: [],
+           added: aU[XU++].lines
```

#### 390. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8827-L8841` → after: `L5769-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5769-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5769-L5810) · [Before (L8827-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8827-L8841)

```diff
-       }(bE, aD.categories) : (LE(await om.add(dD, ED)), null)
-     }, hk = (DD, ED) => {
-       Jc(DD, {
-         noteStatus: ED
-       })
-     }, Yk = async (DD, ED) => {
-       if (ED && void 0 !== DD.note)
-         if (DD.changes.length > 0 && "offered" === DD.status) hk(DD.id, "pending");
-         else {
-           hk(DD.id, "checking");
-           try {
-             const ED = await lk(DD.note);
-             hk(DD.id, null === ED ? "saved" : ED === jk ? "unchecked" : "refused")
-           } catch (aD) {
-             console.error("World Code AI: couldn't keep a note", aD), hk(DD.id, "asked")
+       }
+       const HU = [];
+       for (const sU of EU) {
+         const UU = HU[HU.length - 1],
+           pU = [...sU.removed, ...sU.added].every(JE);
+         UU && (pU || [...UU.removed, ...UU.added].every(JE)) ? HU[HU.length - 1] = {
+           removed: [...UU.removed, ...sU.removed],
+           added: [...UU.added, ...sU.added]
+         } : HU.push(sU)
+       }
+       return HU.every((UU => yE(UU.removed) && yE(UU.added))) ? HU : [UU]
+     }
+ 
+     function gE(UU, pU) {
+       const aU = [];
+       for (const XU of (0, wp.d)(UU, pU)) {
+ ... (26 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8844-L8852` → after: `L5818-L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5818-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5818-L5828) · [Before (L8844-L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8844-L8852)

```diff
-       else hk(DD.id, "declined")
-     }, Uk = DD => {
-       var ED;
-       const aD = null === (ED = AE.find((ED => ED.id === DD))) || void 0 === ED ? void 0 : ED.target.key;
-       return AE.findLast((ED => "user" === ED.role && ED.id < DD && ED.target.key === aD))
-     }, pk = DD => {
-       var ED;
-       return null === (ED = Uk(DD)) || void 0 === ED ? void 0 : ED.asked
-     }, gk = DD => {
+         for (const aU of pU) EU.push({
+           kind: "hunk",
+           index: cU++,
+           removed: aU.removed,
+           added: aU.added
+         })
+       }
+       return EU
+     }
+ 
+     function mE(UU) {
```

#### 392. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8855-L8871` → after: `L5836-L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5836-L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5836-L5857) · [Before (L8855-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8855-L8871)

```diff
-       return null !== (ED = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.about) && void 0 !== aD ? aD : null === cD || void 0 === cD ? void 0 : cD.text) && void 0 !== ED ? ED : "a change"
-     }, Zk = AE.filter(Qc), Ok = null === (jD = Zk[Zk.length - 1]) || void 0 === jD ? void 0 : jD.id, dk = null !== (WD = null === (MD = Zk.findLast((DD => "user" === DD.role))) || void 0 === MD ? void 0 : MD.id) && void 0 !== WD ? WD : 0, DT = Zk.length < AE.length, ET = Zk[Zk.le … [truncated]
-       var aD;
-       Zc(null !== (aD = DD.retry) && void 0 !== aD ? aD : "", DD.retryShown, {
-         ...DD.retryOptions,
-         retryOf: DD.id,
-         ...ED
-       })
-     }, mT = (0, cD.useRef)(!1), kT = () => {
-       mT.current = !0, ma("settings")
-     }, TT = () => {
-       qE(!1), OE(!1), Ea(!1), na.current = null, Ia(null), ma("addKey")
-     }, {
-       activeKey: vT,
-       cutShortActions: nT,
-       noticeActions: sT
- ... (1 more removed lines; see GitHub link above)
+       if (!pU || /^\s/.test(UU)) return;
+       return /^(?:export\s+)?(?:async\s+)?function\b/.test(UU) || /=\s*(?:async\s+)?(?:function\b|\(|\w+\s*=>)/.test(UU) || "CONFIG" === pU ? QE(pU) : void 0
+     }
+ 
+     function OE(UU) {
+       const pU = new Map;
+       for (const aU of UU) {
+         const UU = wE(aU),
+           EU = mE(aU);
+         UU && EU && pU.set(EU, UU)
+       }
+       return pU
+     }
+ 
+     function Uc(UU) {
+       return [...new Set(UU.flatMap((UU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8873-L8881` → after: `L5859-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5859-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5859-L5963) · [Before (L8873-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8873-L8881)

```diff
-       let {
-         entries: aD,
-         busy: cD,
-         send: mD,
-         onCheckKey: kD
-       } = DD;
-       const {
-         active: TD
-       } = (0, pE.o)(), vD = null === (ED = aD.findLast((DD => "assistant" === DD.role && !DD.isNotice))) || void 0 === ED ? void 0 : ED.id;
+       return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
+     }
+ 
+     function ac(UU) {
+       return UU.replace(/_/g, " ").replace(/([a-z\d])([A-Z])/g, "$1 $2").trim().toLowerCase()
+     }
+ 
+     function Ec(UU) {
+       return UU.charAt(0).toUpperCase() + UU.slice(1)
+     }
+     const cc = new Set("api const let var function return if else for of in new true false null undefined this typeof while break continue playerId attacker killed damaged command ms Math Date JSON String Number Object Array console length push".split(" "));
+ 
+     function Xc(UU) {
+       return [...new Set(UU.flatMap((UU => {
+         const pU = UU.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "");
+         return (0, Wp.e)(pU, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, Wp.n).map((UU => UU[0])).filter((UU => !cc.has(UU)))
+ ... (89 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8883-L8889` → after: `L5965-L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5965-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5965-L5991) · [Before (L8883-L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8883-L8889)

```diff
-         activeKey: TD,
-         cutShortActions: (DD, ED) => ({
-           canFinish: !cD && DD === vD && (null === TD || void 0 === TD ? void 0 : TD.id) === ED.keyId && TD.model.id === ED.modelId,
-           onFinish: () => {
-             mD(ED.request, {
-               retryOf: DD,
-               continueFrom: ED.written
+         named: 0 === UU.added.length ? `Takes out lines from line ${aU}` : `Changes line ${aU}`,
+         codeNames: [],
+         takesOut: [],
+         isPlain: !1,
+         about: DU([], !1)
+       }
+     }
+ 
+     function Hc(UU, pU) {
+       var aU;
+       const EU = (null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => {
+           return {
+             why: UU.why,
+             lines: (pU = UU.code, new Set(pU.split("\n").map((UU => UU.trim())).filter((UU => UU.length > 1))))
+           };
+           var pU
+ ... (11 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8892-L8912` → after: `L5994-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L5994-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L5994-L6041) · [Before (L8892-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8892-L8912)

```diff
-         }),
-         noticeActions: (DD, ED, aD) => ({
-           notice: aD.notice,
-           onRetry: () => {
-             mD(ED, {
-               retryOf: DD
-             })
-           },
-           onUseFree: () => {
-             mD(ED, {
-               useFree: !0,
-               retryOf: DD
-             })
-           },
-           onCheckKey: kD
-         })
- ... (5 more removed lines; see GitHub link above)
+           const dU = dc(UU, cU.slice(0, pU), XU),
+             HU = XU;
+           return XU += UU.added.length, [{
+             index: UU.index,
+             removed: UU.removed,
+             added: UU.added,
+             line: HU,
+             ...dU,
+             ...aU ? {
+               why: aU.why
+             } : {}
+           }]
+         })),
+         HU = jE(dU.map((UU => ({
+           ...UU.about,
+           ...UU.why ? {
+ ... (32 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8914-L8916` → after: `L6043-L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6043-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6043-L6044) · [Before (L8914-L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8914-L8916)

```diff
-           useFree: aD,
-           retryOf: cD,
-           continueFrom: mD
+           line: pU,
+           ...aU
```

#### 397. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8918-L8924` → after: `L6046-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6046-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6046-L6070) · [Before (L8918-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8918-L8924)

```diff
-         const kD = AE.find((DD => DD.id === cD));
-         return Zc(DD, null === kD || void 0 === kD ? void 0 : kD.retryShown, {
-           ...null === kD || void 0 === kD ? void 0 : kD.retryOptions,
-           useFree: aD,
-           retryOf: cD,
-           continueFrom: mD
-         })
+         return sU.filter((UU => hU(UU) === hU(aU))).length > 1 ? {
+           ...aU,
+           label: `${aU.label} (line ${pU})`
+         } : aU
+       }))
+     }
+ 
+     function sc(UU, pU) {
+       const aU = gE(UU.before, UU.after),
+         EU = aU.flatMap((UU => "same" === UU.kind ? [UU.text] : pU.has(UU.index) ? UU.added : UU.removed));
+       if (0 === EU.length) return "";
+       const cU = (aU.every((UU => "same" === UU.kind || pU.has(UU.index))) ? UU.after : UU.before).endsWith("\n") ? "\n" : "";
+       return `${EU.join("\n")}${cU}`
+     }
+     const hc = {
+         added: "adds",
+ ... (9 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8926-L8963` → after: `L6072-L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6072-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6072-L6109) · [Before (L8926-L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8926-L8963)

```diff
-       onCheckKey: kT
-     }), IT = (0, EE.q)(ic) ? ic.status : null, uT = (0, mE.r)(), yT = function(DD, ED) {
-       return DD ? {
-         status: DD,
-         store: EE.Q,
-         resetsAt: DD.isSuper ? DD.resetsAt : null
-       } : "ok" === (null === ED || void 0 === ED ? void 0 : ED.availability) || "noUsageLeft" === (null === ED || void 0 === ED ? void 0 : ED.availability) ? {
-         status: ED,
-         store: mE.k,
-         resetsAt: ED.resetsAt
-       } : null
-     }(IT, vT ? null : uT), ST = null !== (PD = null === yT || void 0 === yT ? void 0 : yT.resetsAt) && void 0 !== PD ? PD : null, CT = null !== (GD = null === yT || void 0 === yT ? void 0 : yT.store) && void 0 !== GD ? GD : null, FT = (0, cD.useRef)({
-       store: null,
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
- ... (22 more removed lines; see GitHub link above)
+       Dc = Object.keys(hc).join("|"),
+       vc = new Set(["is", "its", "this", "was", "as", "us", "always", "less", "plus", "across", "yours", "theirs"]),
+       Ac = /(?:^|[,;:(]|\b(?:and|so|but|or|then|right|because|until|since|just|even))\s*$/i;
+     const nc = /```[\s\S]*?(?:```|$)|`[^`\n]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|['\u2018][^'\u2019\n]*['\u2019](?![\w])/g;
+ 
+     function Mc(UU) {
+       return !/^['\u2018]/.test(UU[0]) || !(0, Wp.c)(UU, "\\w\u2019'")
+     }
+ 
+     function Kc(UU) {
+       return (0, Wp.e)(UU, nc, Mc).map((UU => [UU.index, UU.index + UU[0].length]))
+     }
+     const Vc = /\b(?:last time|before|earlier|previous(?:ly)?|already|in my last|a mistake|an error|wrong)\b/i;
+ 
+     function bc(UU) {
+       const pU = Kc(UU),
+ ... (22 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8966-L9000` → after: `L6112-L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6112-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6112-L6122) · [Before (L8966-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L8966-L9000)

```diff
-       const DD = setTimeout((() => {
-         ac(Date.now())
-       }), Math.max(0, (ST - Ec - 1) % 6e4 + 1 - (Date.now() - Ec)));
-       return () => {
-         clearTimeout(DD)
-       }
-     }), [ST, CT, Ec]);
-     const jT = vT ? `${vT.id}/${vT.model.id}` : null;
-     (0, cD.useEffect)((() => {
-       Ta(!1)
-     }), [jT]);
-     const VT = Object.values(oD).some((DD => "" !== DD.trim())),
-       eT = rE || fE || Da || null !== aa,
-       bT = "aiAnswer" === fk || ("aiNotes" === fk || "aiGameSettings" === fk || "aiGear" === fk) && eT ? fk : "aiPanel",
-       WT = (0, cD.useRef)(null),
-       wT = (0, cD.useRef)(null),
- ... (19 more removed lines; see GitHub link above)
+       for (const XU of UU.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
+         const pU = Math.max(UU.lastIndexOf(".", XU.index), UU.lastIndexOf("\n", XU.index)) + 1,
+           dU = /[.!?](?=\s|$)|\n/.exec(UU.slice(XU.index)),
+           HU = UU.slice(pU, dU ? XU.index + dU.index : UU.length),
+           sU = EU.some((UU => XU.index < UU.at + UU.length && UU.at < XU.index + XU[0].length)),
+           hU = Ac.test(UU.slice(pU, XU.index));
+         vc.has(XU[1]) || hU || aU(XU.index) || Vc.test(HU) || sU || EU.push({
+           at: XU.index,
+           length: XU[0].length,
+           words: `will ${cU=XU[1],"has"===cU?"have":cU.endsWith("ies")?`${cU.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(cU)?cU.slice(0,-2):cU.slice(0,-1)}`
+         })
```

#### 400. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9041-L9072` → after: `L6125-L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6125-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6125-L6168) · [Before (L9041-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9041-L9072)

```diff
-       ra([]), null === (DD = cc.current) || void 0 === DD || DD.abort(), Fc()
-     }, tT = (0, TD.jsxs)("div", {
-       className: kD()("WorldCodeAiPanel", aa && "WorldCodeAiPanel-aiView"),
-       children: [(0, TD.jsxs)("div", {
-         className: "WorldCodeAiHeader",
-         "data-panel-drag": !0,
-         children: [(0, TD.jsx)("span", {
-           className: "WorldCodeAiTitle",
-           children: "AI Helper"
-         }), (0, TD.jsx)("span", {
-           ref: AT,
-           className: "WorldCodeAiDisclosure",
-           title: "AI can be wrong. Check its changes.",
-           children: "AI can be wrong."
-         }), eT && (0, TD.jsx)("button", {
-           ref: WT,
- ... (16 more removed lines; see GitHub link above)
+       return EU.sort(((UU, pU) => pU.at - UU.at)).reduce(((UU, pU) => UU.slice(0, pU.at) + pU.words + UU.slice(pU.at + pU.length)), UU)
+     }
+ 
+     function Cc(UU) {
+       return UU.replace(/^(?:xml|html|text|plaintext)[ \t]*\n+(?=```|<tool_call\b)/gm, "")
+     }
+     var rc = aU(56043);
+ 
+     function Tc(UU) {
+       let {
+         path: pU,
+         field: aU,
+         onWrite: cU,
+         isChanged: XU
+       } = UU;
+       const [HU, sU] = (0, EU.useState)(null), [hU, DU] = (0, EU.useState)(null), vU = FE(aU), [AU, MU] = (0, EU.useState)(!1), KU = (0, EU.useRef)(null), VU = async UU => {
+ ... (28 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9074-L9083` → after: `L6170-L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6170-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6170-L6187) · [Before (L9074-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9074-L9083)

```diff
-         }), eT && tE && (0, TD.jsx)("button", {
-           className: "WorldCodeAiStop WorldCodeAiHeaderStop",
-           onClick: GT,
-           children: "Stop answer"
-         }), !eT && !WE && (0, TD.jsx)(Ca, {
-           step: "aiNotes",
-           placement: "bottom",
-           children: (0, TD.jsx)("button", {
-             className: kD()("WorldCodeAiLinkButton", fE && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": fE,
+         }), "boolean" === aU.kind ? (0, dU.jsxs)("label", {
+           className: "WorldCodeAiSwitch",
+           children: [(0, dU.jsx)(nU.b, {
+             id: CU,
+             checked: !0 === aU.value,
+             disabled: !cU,
+             onChange: UU => {
+               VU(UU.target.checked)
+             }
+           }), (0, dU.jsx)("span", {
+             children: aU.value ? "On" : "Off"
+           })]
+         }) : (0, dU.jsxs)("div", {
+           className: "WorldCodeAiSettingControl",
+           children: ["number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+ ... (2 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9085` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6189) · [Before (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9085)

```diff
-               qE(!1), Ea(!1), OE(!fE)
+               VU(aU.value - RE(aU.value))
```

#### 403. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9087-L9096` → after: `L6191-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6191-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6191-L6201) · [Before (L9087-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9087-L9096)

```diff
-             children: "AI notes"
-           })
-         }), !eT && zk && (0, TD.jsx)(Ca, {
-           step: "aiGameSettings",
-           placement: "bottom",
-           children: (0, TD.jsx)("button", {
-             className: kD()("WorldCodeAiLinkButton", Da && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": Da,
-             onClick: () => {
-               xk(), qE(!1), OE(!1), Ea(!Da)
+             children: "\u2212"
+           }), (0, dU.jsx)("input", {
+             id: CU,
+             className: "WorldCodeAiInput WorldCodeAiSettingInput",
+             type: "number" === aU.kind ? "number" : "text",
+             inputMode: "number" === aU.kind ? "decimal" : void 0,
+             maxLength: "string" === aU.kind ? 200 : void 0,
+             value: null !== HU && void 0 !== HU ? HU : String(aU.value),
+             disabled: !cU,
+             onChange: UU => {
+               sU(UU.target.value)
```

#### 404. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9098-L9121` → after: `L6203-L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6203-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6203-L6210) · [Before (L9098-L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9098-L9121)

```diff
-             children: "Game settings"
-           })
-         }), !eT && HE.length > 0 && (0, TD.jsx)("button", {
-           className: kD()("WorldCodeAiLinkButton", rE && "WorldCodeAiLinkButton-active"),
-           "aria-pressed": rE,
-           onClick: () => {
-             ac(Date.now()), OE(!1), Ea(!1), qE(!rE)
-           },
-           children: "History"
-         }), !eT && AE.length > 0 && (0, TD.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
-           disabled: !!tE,
-           onClick: () => {
-             Kk(), ra([]), GE([]), ME.turns = new UD
-           },
-           children: "New chat"
- ... (8 more removed lines; see GitHub link above)
+             onBlur: bU,
+             onKeyDown: UU => {
+               UU.stopPropagation(), (0, La.f)(UU.nativeEvent) || ("Enter" === UU.key ? bU() : "Escape" === UU.key && sU(null))
+             }
+           }), "number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+             "aria-label": `More ${vU}`,
+             disabled: !cU,
```

#### 405. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9123` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6212) · [Before (L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9123)

```diff
-               mT.current = !1, ma("settings")
+               VU(aU.value + RE(aU.value))
```

#### 406. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9125-L9132` → after: `L6214-L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6214-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6214-L6221) · [Before (L9125-L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9125-L9132)

```diff
-             children: [(0, TD.jsx)(FD.e, {
-               name: "gear"
-             }), NT && (0, TD.jsx)("span", {
-               ref: PT,
-               className: "WorldCodeAiGearLabel",
-               children: "Settings"
-             })]
-           })
+             children: "+"
+           })]
+         }), hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), XU && !hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiSettingDone",
+           children: "\u2713 Changed in your code"
```

#### 407. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9134-L9738` → after: `L6223-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6223-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6223-L6252) · [Before (L9134-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9134-L9738)

```diff
-       }), (0, TD.jsxs)("div", {
-         className: "WorldCodeAiMessages",
-         ref: jc,
-         role: eT ? void 0 : "log",
-         "aria-live": eT ? void 0 : "polite",
-         children: [rE && (0, TD.jsx)(Ba, {
-           snapshots: HE,
-           files: oD,
-           now: Ec,
-           onRestore: xD && !tE ? DD => {
-             (async DD => {
-               const ED = Wc.current,
-                 aD = Qa(DD, ED);
-               if (0 === aD.length) return;
-               if (!await fD(aD)) return;
-               Sm("Before going back", ED), qE(!1), null !== nc && Kk();
- ... (589 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function fc(UU) {
+       let {
+         files: pU,
+         onWrite: aU,
+         onTryIt: EU,
+         onUndo: cU,
+         before: XU
+       } = UU;
+       const HU = Object.entries(pU).flatMap((UU => {
+         let [pU, aU] = UU;
+         const EU = WE(aU);
+         return EU.length > 0 ? [{
+           path: pU,
+ ... (14 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9740-L9742` → after: `L6254-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6254-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6254-L6257) · [Before (L9740-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9740-L9742)

```diff
-             children: WE ? "What should happen when someone clicks this block? Ask in your own words." : "What do you want your world to do? Ask in your own words."
-           }), (0, TD.jsxs)("div", {
-             className: "WorldCodeAiChips",
+             className: "WorldCodeAiAboutNote",
+             children: "Changes go into your code straight away. Try them in your world."
+           }), (EU || cU) && (0, dU.jsxs)("div", {
+             className: "WorldCodeAiSettingActions",
```

#### 409. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9744-L9796` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6259) · [Before (L9744-L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9744-L9796)

```diff
-               ...oE.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Zc("Explain what my code does")
-               },
-               children: "Explain my code"
-             }), VT && !WE && !zk && xD && (0, TD.jsx)("button", {
-               ...oE.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Zc("Put the numbers and messages in my code that I might want to change (times, amounts, messages) in CONFIG settings at the top, and use them from there. Change nothing else.", "Make settings I can change")
-               },
-               children: "Make settings I can change"
-             }), (xD ? WE ? lm : fm : []).map((DD => (0, cD.createElement)("button", {
-               ...oE.e,
-               key: DD,
- ... (37 more removed lines; see GitHub link above)
+               className: "WorldCodeAiPrimaryButton",
```

#### 410. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9798-L9819` → after: `L6261-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6261-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6261-L6263) · [Before (L9798-L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9798-L9819)

```diff
-               children: "Stop"
-             })]
-           })
-         }), !eT && !tE && Sc && (0, TD.jsx)("div", {
-           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
-           children: (0, TD.jsxs)("div", {
-             className: "WorldCodeAiBusy",
-             role: "status",
-             children: [(0, TD.jsx)("span", {
-               className: "WorldCodeAiSpinner"
-             }), (0, TD.jsx)("span", {
-               className: "WorldCodeAiBusyText",
-               children: (0, TD.jsx)(vD, {
-                 title: "Testing\u2026",
-                 isCalm: !0,
-                 children: (0, TD.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+               children: "Try it in my world"
+             }), cU && (0, dU.jsx)("button", {
+               className: "WorldCodeAiLinkButton",
```

#### 411. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9821` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6265) · [Before (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9821)

```diff
-               children: "Stop"
+               children: "Undo these changes"
```

#### 412. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9823-L9837` → after: `L6267-L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6267-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6267-L6286) · [Before (L9823-L9837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9823-L9837)

```diff
-           })
-         }), !eT && Im.map(((DD, ED) => {
-           var aD, cD;
-           return (0, TD.jsxs)("div", {
-             className: "WorldCodeAiEntry WorldCodeAiEntry-user WorldCodeAiQueued",
-             children: [(0, TD.jsx)("p", {
-               children: null !== (aD = DD.shown) && void 0 !== aD ? aD : DD.text
-             }), (0, TD.jsxs)("span", {
-               className: "WorldCodeAiQueuedNote",
-               children: [DD.id === nm ? "Pick Bot.xd to send it" : null !== (cD = Lm[ED]) && void 0 !== cD ? cD : "In line", (0, TD.jsx)("button", {
-                 className: "WorldCodeAiLinkButton",
-                 onClick: () => {
-                   ra((ED => ED.filter((ED => ED.id !== DD.id))))
-                 },
-                 children: "Delete"
+           }), HU.map((UU => {
+             let {
+               path: pU,
+               fields: EU
+             } = UU;
+             return (0, dU.jsxs)("div", {
+               children: [HU.length > 1 && (0, dU.jsx)("p", {
+                 className: "WorldCodeAiAboutHeading",
+                 children: pU
+               }), (0, dU.jsx)("ul", {
+                 className: "WorldCodeAiSettingList",
+                 children: EU.map((UU => {
+                   const EU = void 0 === (null === XU || void 0 === XU ? void 0 : XU[pU]) ? void 0 : WE(XU[pU]).find((pU => pU.key === UU.key));
+                   return (0, dU.jsx)(Tc, {
+                     isChanged: !!XU && (null === EU || void 0 === EU ? void 0 : EU.value) !== UU.value,
+                     path: pU,
+ ... (4 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9839-L9910` → after: `L6288-L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6288-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6288-L6289) · [Before (L9839-L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9839-L9910)

```diff
-             })]
-           }, DD.id)
-         }))]
-       }), tc && !tE && (0, TD.jsxs)("div", {
-         className: "WorldCodeAiErrorBanner",
-         children: [(0, TD.jsxs)("div", {
-           className: "WorldCodeAiErrorPlain",
-           children: [void 0 !== Kc.line && (0, TD.jsxs)(TD.Fragment, {
-             children: [(0, TD.jsxs)("button", {
-               className: "WorldCodeAiLinkButton",
-               title: "Show this line in your code",
-               onClick: () => {
-                 var DD, ED;
-                 gD(null !== (DD = Kc.path) && void 0 !== DD ? DD : LD, null !== (ED = Kc.line) && void 0 !== ED ? ED : 1), (0, CD.e)() && pD()
-               },
-               children: [Kc.path && Kc.path !== LD ? `${Kc.path} line` : "Line", " ", Kc.line]
- ... (56 more removed lines; see GitHub link above)
+             }, pU)
+           }))]
```

#### 414. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9912-L10061` → after: `L6291-L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6291-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6291-L6323) · [Before (L9912-L10061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L9912-L10061)

```diff
-       }), (0, TD.jsx)(Ca, {
-         step: "aiAskBox",
-         children: (0, TD.jsx)("form", {
-           className: "WorldCodeAiInputRow",
-           onSubmit: DD => {
-             DD.preventDefault(), dc()
-           },
-           children: (0, TD.jsxs)(uD.c, {
-             level: 3,
-             surface: "panel",
-             className: "WorldCodeAiAsk",
-             children: [(0, TD.jsx)("textarea", {
-               ref: Vc,
-               className: "WorldCodeAiAskInput",
-               value: ta,
-               maxLength: 1e3,
- ... (134 more removed lines; see GitHub link above)
+       })
+     }
+     const Wc = "worldCodeAiAllowEdits";
+ 
+     function qc() {
+       try {
+         return "false" !== localStorage.getItem(Wc)
+       } catch {
+         return !0
+       }
+     }
+ 
+     function lc(UU) {
+       try {
+         localStorage.setItem(Wc, String(UU))
+       } catch {}
+ ... (17 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10064-L10093` → after: `L6326-L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6326-L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6326-L6337) · [Before (L10064-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10064-L10093)

```diff
-   function vD(DD) {
-     let {
-       hasKey: ED,
-       shown: aD,
-       isSelfContained: mD = !1,
-       lookupOf: kD
-     } = DD;
-     return !ED && (void 0 === aD || mD) && void 0 === kD && cD.featureFlags.isOwnTopLevelSite
-   }
- }, 55858: (DD, ED, aD) => {
-   aD.d(ED, {
-     d: () => wD,
-     h: () => CD,
-     k: () => AD,
-     m: () => MD
-   });
- ... (14 more removed lines; see GitHub link above)
+     function Ic(UU) {
+       return UU.includes("selfharm")
+     }
+ 
+     function Zc(UU, pU) {
+       return pU.map((pU => {
+         const aU = (0, TU.c)(Pc, pU);
+         return void 0 === aU ? pU.replaceAll("_", " ") : UU(aU)
+       })).join(", ")
+     }
+ 
+     function xc(UU, pU) {
```

#### 416. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10095` → after: `L6339-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6339-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6339-L6340) · [Before (L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10095)

```diff
-         purchasesAllowed: ED
+         safety: aU,
+         categories: EU
```

#### 417. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10097-L10281` → after: `L6342-L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6342-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6342-L6346) · [Before (L10097-L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10097-L10281)

```diff
-       const mD = ED();
-       cD.Q.setCanBuySuperRank(mD), mD || (FD ??= Promise.resolve().then((() => aD(5435))).then((DD => {
-         let {
-           getPremiumCurrencyWallet: ED,
-           premiumCurrencyWalletStore: aD
-         } = DD;
-         const mD = () => {
-           const DD = aD.getState().data;
-           cD.Q.setHoldsSuperGems(null === DD ? null : DD.balance > 0)
-         };
-         aD.subscribe(mD), ED().then(mD)
-       }), (DD => {
-         FD = null, console.warn("AI Helper: couldn't find out whether the player holds SuperGems", DD)
-       })))
-     }), (DD => {
-       SD = null, console.warn("AI Helper: couldn't find out whether Super rank is sold here", DD)
- ... (169 more removed lines; see GitHub link above)
+       if (Ic(EU)) return UU("unsafeContext" === aU ? "aiHelperRefusal:codeRefused" : "aiHelperRefusal:questionRefused");
+       const cU = {
+         categories: Zc(UU, EU)
+       };
+       return UU("unsafeContext" === aU ? "aiHelperRefusal:codeFlagged" : "personalInfo" === aU ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", cU)
```

#### 418. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10285-L10287` → after: `L6349-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6349-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6349-L6354) · [Before (L10285-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10285-L10287)

```diff
-   function nD(DD) {
-     return DD.replace(/\\(["\\nt])/g, ((DD, ED) => "n" === ED ? "\n" : "t" === ED ? "\t" : ED))
-   }
+     function zc(UU, pU) {
+       return {
+         text: xc(UU, pU),
+         showsHelpline: "unsafeContext" !== pU.safety && Ic(pU.categories)
+       }
+     }
```

#### 419. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10289-L10294` → after: `L6356-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6356-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6356-L6359) · [Before (L10289-L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10289-L10294)

```diff
-   function sD(DD) {
-     let ED = null !== DD && void 0 !== DD ? DD : {};
-     if ("string" === typeof ED) try {
-       ED = JSON.parse("" === ED ? "{}" : ED)
-     } catch {
-       return null
+     function Bc(UU, pU) {
+       return pU.length > 0 && !Ic(pU) ? UU("aiHelperRefusal:answerFlagged", {
+         categories: Zc(UU, pU)
+       }) : UU("aiHelperRefusal:answerFailedCheck")
```

#### 420. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10302-L10367` → after: `L6362-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6362-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6362-L6365) · [Before (L10302-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10302-L10367)

```diff
-   function ID(DD, ED) {
-     let aD = 0,
-       cD = !1;
-     for (let mD = ED; mD < DD.length; mD++) {
-       const ED = DD[mD];
-       if (cD) "\\" === ED ? mD++ : '"' === ED && (cD = !1);
-       else if ('"' === ED) cD = !0;
-       else if ("{" === ED) aD++;
-       else if ("}" === ED && (aD--, 0 === aD)) return mD + 1
-     }
-     return null
-   }
- 
-   function uD(DD, ED) {
-     let aD = DD;
-     for (const {
- ... (50 more removed lines; see GitHub link above)
+     function uc(UU, pU) {
+       return Ic(pU) ? UU("aiHelperRefusal:noteRefused") : UU("aiHelperRefusal:noteFlagged", {
+         categories: Zc(UU, pU)
+       })
```

#### 421. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10369-L10382` → after: `L6367-L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6367-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6367-L6371) · [Before (L10369-L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10369-L10382)

```diff
-     return ED
-   }
- 
-   function sD(DD) {
-     var ED, aD, cD, kD;
-     let TD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     if ("object" !== typeof DD || null === DD) return [];
-     const vD = DD;
-     if (Array.isArray(vD.tool_calls)) return vD.tool_calls.flatMap((DD => sD(DD, !0)));
-     if (void 0 !== vD.tool_call) return sD(vD.tool_call, !0);
-     if (void 0 !== vD.function) return sD(vD.function, !0);
-     const nD = null !== (ED = null !== (aD = null !== (cD = null !== (kD = vD.arguments) && void 0 !== kD ? kD : vD.params) && void 0 !== cD ? cD : vD.param) && void 0 !== aD ? aD : vD.args) && void 0 !== ED ? ED : vD.input,
-       ID = (0, mD.n)(vD.tool);
-     if (null !== ID) {
+     var Yc = aU(3995),
+       Nc = aU(2376),
+       Lc = aU(11128);
+ 
+     function Gc() {
```

#### 422. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10384-L10547` → after: `L6373-L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6373-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6373-L6379) · [Before (L10384-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10384-L10547)

```diff
-         tool: DD,
-         ...ED
-       } = vD, aD = (0, mD.g)(null !== nD && void 0 !== nD ? nD : ED);
-       return null === aD ? [] : [{
-         name: ID,
-         args: aD
-       }]
-     }
-     if (!TD && void 0 === nD) return [];
-     const uD = (0, mD.n)(vD.name),
-       yD = (0, mD.g)(nD);
-     return null === uD || null === yD ? [] : [{
-       name: uD,
-       args: yD
-     }]
-   }
- ... (148 more removed lines; see GitHub link above)
+         t: UU
+       } = (0, ba.J)(), [pU, aU] = (0, Nc.d)(UU, "aiHelperRefusal:helpline", "site");
+       return (0, dU.jsxs)("p", {
+         children: [pU, (0, dU.jsx)(Lc.e, {
+           href: `https://${Yc.h}`,
+           children: Yc.h
+         }), aU]
```

#### 423. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10550-L10585` → after: `L6382-L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6382-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6382-L6385) · [Before (L10550-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10550-L10585)

```diff
-     const yD = uD.filter((DD => "" !== DD.boxes));
-     0 === yD.length && ID.push("It is all air.");
-     let SD = ID.join("\n").length;
-     for (const cD of yD) {
-       const DD = `y${TD(cD.from,cD.to)}: ${cD.boxes}`;
-       if (SD += DD.length + 1, SD > kD) {
-         ID.push(`Cut short: the layers from y${cD.from} up aren't shown, as there are too many blocks.`);
-         break
-       }
-       ID.push(DD)
-     }
-     return ID.join("\n")
-   }
- }, 55672: (DD, ED, aD) => {
-   aD.d(ED, {
-     e: () => yD,
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Sc(UU) {
+       const pU = [];
+       return Qc(UU, 0, !1, pU), pU.map((UU => UU.trim())).filter((UU => "" !== UU))
```

#### 424. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10587-L10662` → after: `L6387-L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6387-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6387-L6395) · [Before (L10587-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10587-L10662)

```diff
-     if ("https:" !== aD.protocol && "http:" !== aD.protocol || aD.host !== vD && aD.host !== `www.${vD}`) return null;
-     const kD = aD.pathname.toLowerCase();
-     return sD(kD) || null !== (0, mD.B)(kD) ? kD : (0, mD.A)(kD)
-   }
- 
-   function sD(DD) {
-     return DD === mD.f || DD === mD.o
-   }
- 
-   function ID(DD) {
-     const ED = nD(DD);
-     return null === ED ? DD : `${cD.d}${ED}`
-   }
- 
-   function uD(DD) {
-     const ED = (0, mD.B)(DD);
- ... (60 more removed lines; see GitHub link above)
+     const ic = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+     function jc(UU, pU) {
+       let aU = pU - 1;
+       for (; aU >= 0 && /\s/.test(UU[aU]);) aU--;
+       if (aU < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(UU[aU])) return !0;
+       let EU = aU;
+       for (; EU > 0 && /[\w$]/.test(UU[EU - 1]);) EU--;
+       return ic.has(UU.slice(EU, aU + 1))
```

#### 425. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10664-L10675` → after: `L6397-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6397-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6397-L6410) · [Before (L10664-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10664-L10675)

```diff
-     const TD = sD(DD),
-       ID = new Set(sD(aD)),
-       uD = [];
-     let yD = DD;
-     for (const sD of TD) {
-       var SD;
-       if (cD.has(sD) || ID.has(sD) || !/^(on|player)[A-Z]/.test(sD)) continue;
-       const DD = null !== (SD = mD.get(nD(sD))) && void 0 !== SD ? SD : [];
-       1 !== DD.length || TD.includes(DD[0]) || (yD = (0, vD.v)(yD, new RegExp(`${sD}(?![\\w$])`, "g"), vD.l, (() => DD[0])), uD.push({
-         from: sD,
-         to: DD[0]
-       }))
+ 
+     function ec(UU, pU) {
+       let aU = !1;
+       for (let EU = pU + 1; EU < UU.length; EU++) {
+         const pU = UU[EU];
+         if ("\\" === pU) EU++;
+         else {
+           if ("\n" === pU) break;
+           if (aU) aU = "]" !== pU;
+           else if ("[" === pU) aU = !0;
+           else if ("/" === pU) return EU + 1
+         }
+       }
+       return pU + 1
```

#### 426. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10677-L10834` → after: `L6412-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6412-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6412-L6438) · [Before (L10677-L10834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10677-L10834)

```diff
-     return {
-       code: yD,
-       renames: uD
-     }
-   }
-   const uD = String.raw`(?:clear(?:s|ing)?|(?:remov|delet|eras|wip)(?:e|es|ing)|empt(?:y|ies|ying))`,
-     yD = String.raw`(?:world\s+code(?:\s+file)?|code(?:\s+file)?|file|script|everything)`,
-     SD = String.raw`all\s+(?:of\s+)?`,
-     CD = String.raw`(?:(?:the|your|this)\s+)?`,
-     FD = String.raw`(?:${SD})?${CD}(?:(?:whole|entire|current|existing|old)\s+)?${yD}`,
-     jD = String.raw`${SD}${CD}(?:pasted|custom)\s+${yD}`,
-     VD = String.raw`^\s*${uD}(?:\s+out)?\s+`,
-     eD = String.raw`(?:\s+so\s+you\s+can\s+start\s+(?:fresh|over|again))?\s*\.?\s*$`,
-     bD = new RegExp(`${VD}(?:${FD}|${jD})${eD}`, "i"),
-     WD = String.raw`(?:${SD}(?:(?:the|your)\s+)?(?:(?:current|existing)\s+)?(?:world\s+)?code|(?:(?:the|your)\s+)?(?:whole|entire)\s+(?:world\s+)?code|everything)`,
-     wD = new RegExp(String.raw`${VD}${WD}\s+(?:from|in)\s+(?:(?:the|this)\s+file|${"`"}?(?<file>[^${"`"}\s]+?)${"`"}?)${eD}`,"i");const MD=/\b(?:clear(?:s|ed|ing)?|(?:delet|remov|eras|wip)(?:e|es|ed|ing))\s+(?:out\s+)?(?:all\s+(?:of\s+)?(?:the\s+|your\s+)?(?:current\s+|existing\s … [truncated]
- ... (142 more removed lines; see GitHub link above)
+ 
+     function Qc(UU, pU, aU, EU) {
+       let cU = pU,
+         XU = 0;
+       for (; cU < UU.length;) {
+         const pU = UU[cU],
+           dU = UU[cU + 1];
+         if ("/" === pU && "/" === dU) {
+           const pU = UU.indexOf("\n", cU);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU
+         } else if ("/" === pU && "*" === dU) {
+           const pU = UU.indexOf("*/", cU + 2);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU + 2
+         } else if ("/" === pU && jc(UU, cU)) cU = ec(UU, cU);
+         else if ('"' === pU || "'" === pU || "`" === pU) {
+           const aU = EU.length;
+ ... (11 more added lines; see GitHub link above)
```

#### 427. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10836-L10856` → after: `L6440-L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6440-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6440-L6453) · [Before (L10836-L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10836-L10856)

```diff
-         AE().forEachChild(aD, nD)
-       };
-     return nD(cD), (0, PE.d)(DD, vD)
-   }
- 
-   function ma(DD, ED, aD) {
-     const cD = DD => ("string" === typeof DD ? DD.split("\n") : DD).map((DD => DD.trim())),
-       mD = (DD, ED) => ED > 0 ? `${DD[ED-1]}\n${DD[ED]}` : DD[ED],
-       kD = cD(ED),
-       TD = new Map,
-       vD = new Set;
-     cD(aD).forEach(((DD, ED) => {
-       DD === kD[ED] ? vD.add(DD) : (TD.set(kD[ED], DD), TD.set(mD(kD, ED), DD))
-     }));
-     const nD = cD(DD);
-     return DD.split("\n").map(((DD, ED) => {
- ... (5 more removed lines; see GitHub link above)
+       }
+       return cU
+     }
+ 
+     function tc(UU, pU) {
+       const aU = new Map;
+       for (const cU of Sc(UU)) {
+         var EU;
+         aU.set(cU, (null !== (EU = aU.get(cU)) && void 0 !== EU ? EU : 0) + 1)
+       }
+       return Sc(pU).filter((UU => {
+         var pU;
+         const EU = null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : 0;
+         return aU.set(UU, EU - 1), EU <= 0
```

#### 428. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10858-L10895` → after: `L6455-L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6455-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6455-L6482) · [Before (L10858-L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10858-L10895)

```diff
-     })).join("\n")
-   }
- 
-   function ka(DD) {
-     const ED = Ta(DD);
-     let aD = 0;
-     for (const cD of [...ED, {
-         from: DD.length,
-         to: DD.length,
-         isOpen: !1
-       }]) {
-       if (cD.isOpen || /\S/.test(DD.slice(aD, cD.from))) return null;
-       aD = cD.to
-     }
-     return ED
-   }
- ... (22 more removed lines; see GitHub link above)
+     }
+ 
+     function Jc(UU) {
+       return [UU.text, ...UU.question ? [UU.question.question, ...UU.question.choices] : [], ...UU.plan, ...UU.notes, ...UU.actions.flatMap((UU => "switchToWorldCode" === UU.kind && UU.request ? [UU.request] : [])), ...UU.lookups.flatMap((UU => Object.values(UU.args).filter((UU = … [truncated]
+         var pU, aU;
+         return [...null !== (pU = UU.why) && void 0 !== pU ? pU : [], ...(null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => UU.why)), ...tc(UU.before, UU.after)]
+       })), ...UU.worldCode.flatMap((UU => Sc(UU)))].map((UU => UU.trim())).filter((UU => "" !== UU)).join("\n")
+     }
+     async function yc(UU, pU, aU, EU) {
+       try {
+         return await (0, Ap.postToGameServer)(UU, pU, EU)
+       } catch (cU) {
+         if (null !== EU && void 0 !== EU && EU.aborted) throw cU;
+         return console.warn("AI Helper: the safety check couldn't be reached", cU), aU
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 429. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10897-L10899` → after: `L6484-L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6484-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6484-L6490) · [Before (L10897-L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10897-L10899)

```diff
-     return cD(ED), aD
-   }
-   const va = /[sSdDwWb]/;
+       return yc("/ai-helper/check/answer", {
+         text: aU
+       }, {
+         safety: "unchecked"
+       }, pU)
+     }
+     const gc = "worldCodeAiAnswerTimes";
```

#### 430. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10901-L10904` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6492) · [Before (L10901-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10901-L10904)

```diff
-   function na(DD) {
-     let ED = "",
-       aD = !1;
-     for (let mD = 0; mD < DD.length; mD++) {
+     function mc(UU, pU, aU) {
```

#### 431. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10906-L10909` → after: `L6494-L6496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6494-L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6494-L6496) · [Before (L10906-L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10906-L10909)

```diff
-       const kD = DD[mD];
-       if ("\\" !== kD) {
-         "[" === kD ? aD = !0 : "]" === kD && (aD = !1), ED += kD;
-         continue
+       return !Number.isFinite(aU) || aU <= 0 ? UU : {
+         ...UU,
+         [pU]: [...null !== (EU = UU[pU]) && void 0 !== EU ? EU : [], aU].slice(-10)
```

#### 432. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10932-L10944` → after: `L6500-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6500-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6500-L6503) · [Before (L10932-L10944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10932-L10944)

```diff
-   function Ia(DD, ED, aD) {
-     if (!DD.includes("\\\\")) return DD;
-     let cD = DD;
-     for (const mD of function(DD, ED) {
-         const aD = [],
-           cD = DD => {
-             DD.kind === AE().SyntaxKind.RegularExpressionLiteral && aD.push(DD), AE().forEachChild(DD, cD)
-           };
-         return cD((0, NE.E)(DD, ED)), aD
-       }(DD, aD).reverse()) {
-       const DD = mD.getText(),
-         aD = na(DD);
-       aD !== DD && !ED.includes(DD) && sa(aD) && (cD = `${cD.slice(0,mD.getStart())}${aD}${cD.slice(mD.getEnd())}`)
+     function wc(UU) {
+       const pU = [...UU].sort(((UU, pU) => UU - pU)),
+         aU = Math.floor(pU.length / 2);
+       return pU.length % 2 === 1 ? pU[aU] : (pU[aU - 1] + pU[aU]) / 2
```

#### 433. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10950-L10978` → after: `L6506-L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6506-L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6506-L6514) · [Before (L10950-L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10950-L10978)

```diff
-   function ya(DD) {
-     const ED = [],
-       aD = DD => {
-         ED.push(DD), AE().forEachChild(DD, aD)
-       };
-     return aD(DD), ED
-   }
- 
-   function Sa(DD, ED) {
-     const aD = ED.text.slice(0, DD.getStart(ED)).trimEnd(),
-       cD = ED.text.slice(DD.getEnd()).trimStart(),
-       mD = cD.indexOf("\n");
-     return `${aD.slice(aD.lastIndexOf("\n")+1).trim()}\n${(mD<0?cD:cD.slice(0,mD)).trim()}`
-   }
- 
-   function Ca(DD) {
- ... (13 more removed lines; see GitHub link above)
+     function Oc(UU) {
+       const pU = Math.max(5, 5 * Math.round(UU / 5e3));
+       if (pU < 60) return `about ${pU} seconds`;
+       const aU = 10 * Math.round(UU / 1e4),
+         EU = Math.floor(aU / 60),
+         cU = aU % 60,
+         XU = `${EU} ${1===EU?"minute":"minutes"}`;
+       return 0 === cU ? `about ${XU}` : `about ${XU} ${cU} seconds`
+     }
```

#### 434. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L10980-L11179` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6516) · [Before (L10980-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L10980-L11179)

```diff
-   function Fa(DD) {
-     return ya(DD).flatMap((DD => {
-       var ED, aD;
-       return null !== (ED = null === (aD = (0, mD.i)(DD)) || void 0 === aD ? void 0 : aD.text) && void 0 !== ED ? ED : []
-     }))
-   }
- 
-   function ja(DD, ED) {
-     return AE().findAncestor(DD, (DD => (0, ua.g)(DD, ED)))
-   }
- 
-   function Va(DD, ED) {
-     return ya(DD).some((DD => AE().isPropertyAccessExpression(DD) && (0, NE.z)(DD.expression) && DD.name.text === ED))
-   }
- 
-   function ea(DD, ED) {
- ... (184 more removed lines; see GitHub link above)
+     function UX(UU, pU) {
```

#### 435. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11181-L11284` → after: `L6518-L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6518-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6518-L6521) · [Before (L11181-L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11181-L11284)

```diff
-       const [, cD, kD] = DD.arguments;
-       if (!cD || !AE().isStringLiteralLike(cD) || !kD || !AE().isObjectLiteralExpression(kD)) return [];
-       const TD = kD.properties.filter((DD => "style" !== (0, PE.p)(DD))),
-         [vD] = TD;
-       if (1 !== TD.length || !AE().isPropertyAssignment(vD) || !["text", "str"].includes(null !== (aD = (0, PE.p)(vD)) && void 0 !== aD ? aD : "")) return [];
-       const nD = [(0, mD.D)(vD.name, "str", ED)];
-       return [{
-         object: kD,
-         item: kD,
-         text: vD.initializer,
-         isNamed: !0,
-         properties: kD.properties,
-         renames: nD
-       }]
-     }(DD, TD))), ...(0, mD.X)(TD).flatMap((DD => {
-       let {
- ... (88 more removed lines; see GitHub link above)
+       const EU = pU && null !== (aU = UU[pU]) && void 0 !== aU ? aU : [],
+         cU = EU.length >= 2 ? EU : Object.values(UU).flat();
+       return cU.length < 2 ? "Usually under a minute." : `Usually ${Oc(wc(cU))}.`
+     }
```

#### 436. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11286-L11528` → after: `L6523-L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6523-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6523-L6524) · [Before (L11286-L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11286-L11528)

```diff
-   function La(DD, ED) {
-     return !oa.has(DD.text) && !ED.has(DD.text) && !AE().isPartOfTypeNode(DD) && ! function(DD) {
-       return void 0 !== AE().findAncestor(ja(DD, DD.text), AE().isFunctionLike)
-     }(DD)
-   }
- 
-   function xa(DD) {
-     return DD.replace(/[_$]|players?/gi, "").replace(/^(?:last|current)(?![a-z])|(?:Last|Current)(?![a-z])/g, "").replace(/s$/i, "").toLowerCase()
-   }
- 
-   function ia(DD, ED) {
-     const aD = [xa(DD), xa(ED)],
-       cD = aD.includes("") ? [DD.toLowerCase(), ED.toLowerCase()] : aD,
-       [mD, kD] = cD.sort(((DD, ED) => DD.length - ED.length));
-     if (mD.length < 2) return mD === kD;
-     const TD = Math.min(4, mD.length);
- ... (227 more removed lines; see GitHub link above)
+     function pX() {
+       try {
```

#### 437. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11530-L11553` → after: `L6526-L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6526-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6526-L6532) · [Before (L11530-L11553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11530-L11553)

```diff
-         return AE().isPropertyAccessExpression(DD) && AE().isIdentifier(DD.expression) && "CONFIG" === DD.expression.text && null !== (ED = aD.get(DD.name.text)) && void 0 !== ED ? ED : DD.getText()
-       },
-       TD = DD => DD && (AE().isStringLiteral(DD) || AE().isNoSubstitutionTemplateLiteral(DD)) ? DD.text : DD && AE().isObjectLiteralExpression(DD) ? DD.properties.flatMap((DD => AE().isPropertyAssignment(DD) && (AE().isIdentifier(DD.name) || AE().isStringLiteral(DD.name)) ? [`${D … [truncated]
-     for (const vD of ED.statements) {
-       const DD = AE().isExpressionStatement(vD) ? vD.expression : null;
-       if (!DD || !AE().isCallExpression(DD) || !AE().isIdentifier(DD.expression) || !/^use_?prefab$/i.test(DD.expression.text)) continue;
-       const [ED, aD] = DD.arguments;
-       if (ED && (AE().isStringLiteral(ED) || AE().isNoSubstitutionTemplateLiteral(ED))) cD.push({
-         name: ED.text,
-         settings: TD(aD)
-       });
-       else {
-         if (!ED || !AE().isObjectLiteralExpression(ED)) continue;
-         {
-           const DD = DD => {
-               var aD;
- ... (8 more removed lines; see GitHub link above)
+         const pU = JSON.parse(null !== (UU = localStorage.getItem(gc)) && void 0 !== UU ? UU : "{}");
+         return "object" !== typeof pU || null === pU ? {} : Object.fromEntries(Object.entries(pU).filter((UU => {
+           let [, pU] = UU;
+           return Array.isArray(pU) && pU.every((UU => "number" === typeof UU))
+         })))
+       } catch {
+         return {}
```

#### 438. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11560-L11562` → after: `L6535-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6535-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6535-L6539) · [Before (L11560-L11562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11560-L11562)

```diff
-     return {
-       code: (0, PE.d)(DD, mD),
-       calls: cD
+ 
+     function aX(UU) {
+       try {
+         localStorage.setItem(gc, JSON.stringify(UU))
+       } catch {}
```

#### 439. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11564` → after: `L6541-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6541-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6541-L6545) · [Before (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11564)

```diff
-   }
+     var EX = aU(2038),
+       cX = aU(8691),
+       XX = aU(56005),
+       dX = aU(55928),
+       HX = aU(56029);
```

#### 440. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11566-L11579` → after: `L6547-L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6547-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6547-L6613) · [Before (L11566-L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11566-L11579)

```diff
-   function Ic(DD) {
-     if (!/=\s*(?:on[A-Z]\w*|tick|playerCommand)\b/.test(DD)) return DD;
-     const ED = vc(DD),
-       aD = new Set(ED.statements.flatMap((DD => AE().isFunctionDeclaration(DD) && DD.name ? [DD.name.text] : []))),
-       cD = [];
-     for (const mD of ED.statements)
-       if (AE().isExpressionStatement(mD) && AE().isBinaryExpression(mD.expression) && mD.expression.operatorToken.kind === AE().SyntaxKind.EqualsToken && AE().isIdentifier(mD.expression.left) && aD.add(mD.expression.left.text), AE().isVariableStatement(mD))
-         for (const DD of mD.declarationList.declarations) {
-           const ED = DD.initializer;
-           ED && AE().isIdentifier(ED) && (0, PE.h)(ED.text) && !aD.has(ED.text) && cD.push({
-             from: ED.getStart(),
-             to: ED.getEnd(),
-             text: "function () {}"
-           }), ED && AE().isIdentifier(DD.name) && aD.add(DD.name.text)
+     function sX(UU) {
+       var pU;
+       const aU = !0 === UU.codeBlock,
+         EU = aU ? Object.fromEntries(Object.entries(UU.files).filter((UU => {
+           let [pU] = UU;
+           return !(0, CU.g)(pU)
+         }))) : UU.files,
+         cU = Object.keys(EU),
+         XU = cU.length > 1 && cU.some((UU => "" !== EU[UU].trim())),
+         dU = (0, fU.u)(cU),
+         HU = XU && cU.includes(dU) && (0, fU.A)(EU, UU.activePath, !1) !== dU,
+         sU = {
+           ...UU,
+           files: EU,
+           errors: [],
+           history: [],
+ ... (51 more added lines; see GitHub link above)
```

#### 441. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11581-L11582` → after: `L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6615) · [Before (L11581-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11581-L11582)

```diff
-     return (0, PE.d)(DD, cD)
-   }
+       };
```

#### 442. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11584-L11598` → after: `L6617-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6617-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6617-L6638) · [Before (L11584-L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11584-L11598)

```diff
-   function uc(DD, ED) {
-     if (!DD.includes("api.setBlockRect(")) return DD;
-     const aD = vc(DD);
-     if (aD.statements.some((DD => {
-         var ED;
-         return AE().isFunctionDeclaration(DD) && "fillBox" === (null === (ED = DD.name) || void 0 === ED ? void 0 : ED.text) && 3 !== DD.parameters.length
-       }))) return DD;
-     const cD = [],
-       mD = DD => {
-         var kD;
-         AE().isFunctionDeclaration(DD) && "fillBox" === (null === (kD = DD.name) || void 0 === kD ? void 0 : kD.text) || ((0, HE.g)(DD, aD) && "setBlockRect" === DD.expression.name.text && 3 === DD.arguments.length && !ED.includes(DD.getText()) && cD.push({
-           from: DD.expression.getStart(),
-           to: DD.expression.getEnd(),
-           text: "fillBox"
-         }), AE().forEachChild(DD, mD))
+     function nX(UU, pU) {
+       const aU = () => {
+         const aU = UU(),
+           EU = sX(aU),
+           {
+             url: cU,
+             sendsPrompt: XU
+           } = (0, cX.i)(EU),
+           dU = UU => {
+             pU({
+               how: UU,
+               link: cU,
+               files: aU.files,
+               openPath: aU.activePath
+             })
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 443. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11600-L11699` → after: `L6640-L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6640-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6640-L6730) · [Before (L11600-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11600-L11699)

```diff
-     return mD(aD), (0, PE.d)(DD, cD)
-   }
-   var yc = aD(55791);
-   const Sc = 4,
-     Cc = 4,
-     Fc = /\byour\s+(?:real\s+|full\s+|first\s+|last\s+)?(?:name|age|school|address|email|phone|birthday)\b|\bhow old\b|\bwhere (?:do )?you live\b|\be-?mail\b|\bphone number\b|\bpassword\b/i;
- 
-   function jc(DD) {
-     var ED, aD, cD, mD, kD, TD;
-     const vD = function(DD) {
-         var ED, aD;
-         const cD = null === (ED = DD.questions) || void 0 === ED ? void 0 : ED.trim();
-         if (null !== (aD = DD.question) && void 0 !== aD && aD.trim() || !cD) return DD;
-         const mD = {
-           ...DD,
-           question: cD
- ... (84 more removed lines; see GitHub link above)
+       !0 !== Ja.g.getItem(DX) ? vX.ask().then((UU => {
+         UU && aU()
+       })) : aU()
+     }
+ 
+     function MX(UU) {
+       let {
+         paste: pU,
+         onChange: aU,
+         request: EU,
+         onPaste: cU
+       } = UU;
+       const {
+         opened: XU,
+         reply: HU
+       } = pU;
+ ... (75 more added lines; see GitHub link above)
```

#### 444. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11703-L11705` → after: `L6733-L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6733-L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6733-L6735) · [Before (L11703-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11703-L11705)

```diff
-   function rc(DD) {
-     return DD.trim().replace(/^\.?\//, "")
-   }
+     function rX(UU) {
+       return `Moving to ${UU} code\u2026`
+     }
```

#### 445. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11707-L11709` → after: `L6737-L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6737-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6737-L6739) · [Before (L11707-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11707-L11709)

```diff
-   function qc(DD) {
-     return DD.replace(Gc, "function $1$2")
-   }
+     function TX(UU) {
+       return UU.fromLine === UU.toLine ? `line ${UU.fromLine}` : `lines ${UU.fromLine}-${UU.toLine}`
+     }
```

#### 446. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11711-L11713` → after: `L6741-L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6741-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6741-L6744) · [Before (L11711-L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11711-L11713)

```diff
-   function Bc(DD) {
-     return DD.replace(/\bif\s*\(\s*(\/\*(?:(?!\*\/)[^])*\*\/)\s*\)/g, "if (false $1)")
-   }
+     function fX(UU) {
+       const pU = UU.text.length > 4e3 ? `${UU.text.slice(0,4e3)}\n...` : UU.text;
+       return `The part I picked (${UU.path}, ${TX(UU)}):\n\`\`\`\n${pU}\n\`\`\``
+     }
```

#### 447. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11715-L11717` → after: `L6746-L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6746-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6746-L6756) · [Before (L11715-L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11715-L11717)

```diff
-   function Jc(DD) {
-     return DD.replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")
-   }
+     function WX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       switch (UU.action) {
+         case "explain":
+           return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${fX(UU)}`;
+         case "fix":
+           return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${fX(UU)}`;
+         case "change":
+           return `${pU.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${fX(UU)}`
+       }
+     }
```

#### 448. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11719-L11737` → after: `L6758-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6758-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6758-L6775) · [Before (L11719-L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11719-L11737)

```diff
-   function Rc(DD, ED, aD, vD) {
-     let nD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [],
-       sD = arguments.length > 5 ? arguments[5] : void 0,
-       uD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "offer",
-       yD = arguments.length > 7 ? arguments[7] : void 0,
-       SD = arguments.length > 8 ? arguments[8] : void 0;
-     const CD = {
-         ...aD
-       },
-       FD = new Set,
-       jD = [];
-     let VD;
-     const eD = (DD, ED, aD, cD) => {
-       jD.push({
-         tool: DD,
-         path: ED,
- ... (3 more removed lines; see GitHub link above)
+     function qX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const aU = TX(UU);
+       switch (UU.action) {
+         case "explain":
+           return `Explain ${aU}`;
+         case "fix":
+           return `Fix ${aU}`;
+         case "change":
+           return `${pU.trim()} (${aU})`
+       }
+     }
+     var lX = aU(56026),
+       RX = aU(55967);
+     const FX = "Looking up";
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 449. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11739-L11762` → after: `L6777-L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6777-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6777-L6848) · [Before (L11739-L11762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11739-L11762)

```diff
-         ...VD ? {
-           call: VD
-         } : {}
-       })
-     };
-     let WD = DD;
-     const AD = Object.keys(aD).some(Tc.f),
-       PD = DD => null !== DD && AD && (0, Tc.f)(DD),
-       ND = DD => PD(DD) ? `${Tc.j}${(0,Tc.g)(DD)}` : null !== sD && void 0 !== sD ? sD : rc(DD),
-       GD = DD => void 0 === sD || PD(DD),
-       tD = DD => void 0 !== yD && !yD.has(DD),
-       KD = new Set,
-       HD = DD => JSON.stringify({
-         name: DD.name,
-         args: DD.args
-       }),
- ... (8 more removed lines; see GitHub link above)
+         call: void 0
+       }
+     }
+     const IX = 15e3,
+       ZX = new Map;
+ 
+     function xX(UU, pU) {
+       var aU;
+       let EU;
+       for (const [cU, XU] of Object.entries(pU)) {
+         const {
+           text: pU,
+           line: aU
+         } = (0, Op.b)(UU, XU);
+         if (void 0 !== aU) {
+           if (EU) return (0, Op.b)(UU);
+ ... (56 more added lines; see GitHub link above)
```

#### 450. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11765-L11885` → after: `L6862-L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6862-L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6862-L6868) · [Before (L11765-L11885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11765-L11885)

```diff
-           aD = VD ? {
-             ...ED,
-             call: VD
-           } : ED;
-         KD.add(HD(aD)), qD(aD)
-       },
-       rD = [],
-       qD = DD => {
-         const ED = HD(DD);
-         rD.length < Sc && !rD.some((DD => HD(DD) === ED)) && rD.push(DD)
-       },
-       BD = [],
-       JD = [],
-       RD = [],
-       XD = new Map,
-       oD = new Map,
- ... (105 more removed lines; see GitHub link above)
+           setItem: async (pU, aU) => {
+             if (!await dU()) return UU.setItem(pU, aU);
+             try {
+               const UU = await XU("readwrite");
+               return UU.objectStore(ya).put(aU, pU), await ka(UU), !0
+             } catch {
+               return !1
```

#### 451. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11887-L11934` → after: `L6870-L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6870-L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6870-L6880) · [Before (L11887-L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11887-L11934)

```diff
-           return yD + DD.slice(SD)
-         }(ID, kD, TD, ED) : null) && void 0 !== mD ? mD : ID.slice(0, ED.from) + uD + ID.slice(ED.to), FD.add(DD), LD(DD, vD, uD), !0
-       };
-     let dD;
-     const DE = (0, Ja.k)(DD, ED),
-       EE = DE.reduce(((DD, ED) => DD.replace(ED.source, "")), DD),
-       aE = 1 === DE.filter((DD => !(0, oE.f)(DD.name))).length,
-       mE = (DD, ED) => {
-         var cD;
-         if (function(DD) {
-             return MD.test(DD) || cE.test(wE(DD))
-           }(EE) || function(DD) {
-             return void 0 !== DD && bD.test(DD)
-           }(ED)) return !0;
-         if (void 0 === DD || !aE) return !1;
-         const mD = ND(DD),
- ... (32 more removed lines; see GitHub link above)
+           },
+           update: async (pU, aU) => {
+             if (!await dU()) throw new Error("No IndexedDB: read and write localforage instead");
+             const EU = await UU.getItem(pU).catch((() => null)),
+               cU = await XU("readwrite"),
+               HU = cU.objectStore(ya);
+             let sU;
+             const hU = HU.get(pU);
+             return hU.onsuccess = () => {
+               sU = aU(void 0 === hU.result ? EU : hU.result), HU.put(sU, pU)
+             }, await ka(cU), sU
```

#### 452. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11936-L11952` → after: `L6882-L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6882-L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6882-L6924) · [Before (L11936-L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11936-L11952)

```diff
-         } : mD,
-         {
-           path: nD,
-           content: ID,
-           code: uD
-         } = ED.args,
-         yD = (0, oE.e)(ED.name),
-         jD = `${ED.name}\n${JSON.stringify({...ED.args,why:void 0})}`,
-         bD = xD.has(jD);
-       if (yD.annotations.idempotentHint && bD) WD = WD.replace(ED.source, "");
-       else {
-         if (xD.add(jD), (0, oE.f)(ED.name)) {
-           const DD = Object.fromEntries(Object.entries(ED.args).flatMap((DD => {
-             let [ED, aD] = DD;
-             return void 0 === aD || "" === aD.trim() ? [] : [
-               [ED, aD.trim()]
- ... (1 more removed lines; see GitHub link above)
+         }
+       }(Ja.f),
+       uX = new class {
+         constructor(UU, pU) {
+           this.store = UU, this.signal = pU, this.pA = new Map
+         }
+         watch(UU, pU) {
+           var aU, EU;
+           return null !== (aU = null === (EU = this.signal) || void 0 === EU ? void 0 : EU.listen((aU => {
+             if (aU !== UU) return;
+             const EU = this.load(UU).then((async pU => pE(pU, await this.read(UU))));
+             this.pA.set(UU, EU), EU.then(pU)
+           }))) && void 0 !== aU ? aU : () => {}
+         }
+         list(UU) {
+           return this.load(UU)
+ ... (27 more added lines; see GitHub link above)
```

#### 453. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11954-L11975` → after: `L6926-L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6926-L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6926-L6929) · [Before (L11954-L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11954-L11975)

```diff
-           qD({
-             name: ED.name,
-             args: Qc(ED.name, DD),
-             call: VD
-           })
-         } else if ("add_world_code" === ED.name) {
-           if (void 0 === sD) continue;
-           void 0 !== uD ? ZD(uD) : eD(ED.name, null, "missingArgs")
-         } else if ("use_prefab" === ED.name) {
-           const DD = void 0 !== nD && "" !== nD.trim() ? ND(nD) : void 0 === sD ? null !== vD && void 0 !== vD ? vD : "index.js" : null;
-           if (void 0 === ED.args.name || "" === ED.args.name.trim()) eD(ED.name, DD, "missingArgs");
-           else if (null !== DD && GD(DD)) {
-             var yE;
-             pD(DD, ED.args.name, null !== (yE = ED.args.settings) && void 0 !== yE ? yE : "", ED.args.why)
-           } else eD(ED.name, DD, "prefab", {
-             detail: "A prefab goes in World Code, not in a code block."
- ... (6 more removed lines; see GitHub link above)
+           const {
+             snapshots: HU,
+             isSaved: sU
+           } = await dU;
```

#### 454. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11977-L11981` → after: `L6931-L6948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6931-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6931-L6948) · [Before (L11977-L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11977-L11981)

```diff
-           const DD = (0, kD.e)(null !== (CE = ED.args.note) && void 0 !== CE ? CE : "");
-           null !== DD && 0 === hD.length && hD.push(DD)
-         } else if ("export_game" === ED.name || "switch_to_world_code" === ED.name) {
-           if ("switch_to_world_code" === ED.name && void 0 === sD) continue;
-           const DD = "export_game" === ED.name ? "exportGame" : "switchToWorldCode";
+           sU && (null === (hU = this.signal) || void 0 === hU || hU.post(UU));
+           return HU
+         }
+         async relabel(UU, pU, aU) {
+           const EU = this.load(UU).then((async EU => this.save(UU, (UU => pE(EU, UU).map((UU => UU.id === pU ? {
+             ...UU,
+             label: aU
+           } : UU))))));
+           this.pA.set(UU, EU.then((UU => {
+             let {
+               snapshots: pU
+             } = UU;
+             return pU
+           })));
+           const {
+             snapshots: cU,
+ ... (2 more added lines; see GitHub link above)
```

#### 455. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L11983-L12004` → after: `L6950-L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6950-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6950-L6957) · [Before (L11983-L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L11983-L12004)

```diff
-           if (!JD.some((ED => ED.kind === DD))) JD.push("export_game" === ED.name ? {
-             kind: "exportGame"
-           } : {
-             kind: "switchToWorldCode",
-             request: (null === (FE = ED.args.request) || void 0 === FE ? void 0 : FE.trim()) || null
-           })
-         } else if ("write_file" === ED.name) {
-           var jE, VE;
-           if ((0, Ja.f)(ED)) {
-             if (void 0 !== ID && ("" === ID.trim() && !mE(nD, ED.args.why) || Wc(Kc(ID), void 0 === nD ? "" : null !== (jE = CD[ND(nD)]) && void 0 !== jE ? jE : ""))) eD(ED.name, void 0 === nD ? null : ND(nD), "placeholder");
-             else if (void 0 !== nD && void 0 !== ID && UD(nD, ID)) ZD(ID);
-             else if (void 0 !== nD && tD(ND(nD)) && "" !== (null !== (VE = aD[ND(nD)]) && void 0 !== VE ? VE : "").trim()) eD(ED.name, ND(nD), "unread", void 0 === ID ? void 0 : {
-               code: Hc(ID)
-             }), QD(ND(nD));
-             else if (void 0 !== nD && void 0 !== ID) {
-               const DD = ND(nD),
- ... (6 more removed lines; see GitHub link above)
+           XU && (null === (dU = this.signal) || void 0 === dU || dU.post(UU));
+           return cU
+         }
+         async save(UU, pU) {
+           if (this.store.update) try {
+             return {
+               snapshots: await this.store.update(this.storeKey(UU), (UU => pU(Oa(UU) ? UU : null))),
+               isSaved: !0
```

#### 456. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12006-L12058` → after: `L6959-L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6959-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6959-L6963) · [Before (L12006-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12006-L12058)

```diff
-           } else eD(ED.name, void 0 === nD ? null : ND(nD), "missingArgs")
-         } else if ("replace_function" === ED.name || "insert_code" === ED.name) {
-           var eE, ME, GE;
-           const DD = void 0 === nD ? null : ND(nD),
-             aD = "replace_function" === ED.name ? ED.args.name : ED.args.after,
-             cD = void 0 === aD ? void 0 : (0, NE.e)(aD),
-             mD = null === DD ? "" : null !== (eE = CD[DD]) && void 0 !== eE ? eE : "",
-             kD = void 0 === uD ? "" : Kc(uD),
-             TD = null === DD ? void 0 : zD.get(DD),
-             vD = "replace_function" === ED.name && void 0 !== TD && void 0 !== cD && Nc.test(cD) && (0, PE.z)(TD.prefab.code).has(cD),
-             sD = null === DD || void 0 === uD || void 0 === aD ? null : vD ? null !== (ME = null === (GE = (0, PE.i)(mD, kD, {
-               owner: "extra",
-               runsLast: !0
-             })) || void 0 === GE ? void 0 : GE.text) && void 0 !== ME ? ME : null : "replace_function" === ED.name ? (0, NE.I)(mD, aD, kD) : (0, NE.v)(mD, aD, kD);
-           null === DD || null === sD ? eD(ED.name, DD, (0, Ja.f)(ED) ? "brokenCode" : "missingArgs") : Wc(kD, mD) ? eD(ED.name, DD, "placeholder") : "replace_function" === ED.name && tD(DD) && (0, NE.K)(mD, null !== aD && void 0 !== aD ? aD : "", kD) ? (eD(ED.name, DD, "unread",  … [truncated]
-             code: Hc(kD)
- ... (37 more removed lines; see GitHub link above)
+           } catch {}
+           const aU = pU(await this.read(UU));
+           return {
+             snapshots: aU,
+             isSaved: await this.store.setItem(this.storeKey(UU), aU).catch((() => !1))
```

#### 457. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12061-L12081` → after: `L6966-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6966-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6966-L6967) · [Before (L12061-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12061-L12081)

```diff
-         WD = WD.replace(ED.source, "")
-       }
-     }
-     if (dD && 1 === jD.length && !FD.has(dD.filePath)) {
-       var qE;
-       const {
-         filePath: DD,
-         search: ED,
-         replace: cD,
-         why: mD
-       } = dD, kD = function(DD, ED, aD) {
-         const cD = ED.replace(pE, ""),
-           mD = aD.replace(pE, ""),
-           kD = cD.split("\n"),
-           TD = ED.split("\n").some(((DD, ED) => "" !== DD.trim() && DD === kD[ED]));
-         if (cD === ED || !TD || /^n/m.test(mD)) return null;
- ... (5 more removed lines; see GitHub link above)
+         read(UU) {
+           return this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : null)).catch((() => null))
```

#### 458. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12083-L12117` → after: `L6969-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6969-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6969-L6971) · [Before (L12083-L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12083-L12117)

```diff
-       }(null !== (qE = aD[DD]) && void 0 !== qE ? qE : "", ED, cD);
-       kD && OD(DD, kD.range, {
-         searched: kD.search,
-         written: kD.replace,
-         why: mD
-       }) && jD.pop()
-     }
-     if (VD = void 0, WD = lE((0, Ja.o)(WD), DE.length > 0), 0 === DE.length) {
-       var BE, JE;
-       const ED = [...DD.matchAll(Mc)],
-         aD = 1 === ED.length ? ED[0][1] : null,
-         cD = null !== (BE = null !== sD && void 0 !== sD ? sD : vD) && void 0 !== BE ? BE : "index.js",
-         mD = null !== (JE = CD[cD]) && void 0 !== JE ? JE : "";
-       if (null !== aD && UD(null, aD)) ZD(aD), WD = WD.replace(ED[0][0], "");
-       else if (null !== aD && tc.test(aD) && !Wc(aD, mD) && ! function(DD, ED) {
-           const aD = wc(ED);
- ... (19 more removed lines; see GitHub link above)
+         load(UU) {
+           let pU = this.pA.get(UU);
+           return pU || (pU = this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : [])).catch((() => [])), this.pA.set(UU, pU)), pU
```

#### 459. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12119-L12136` → after: `L6973-L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6973-L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6973-L6974) · [Before (L12119-L12136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12119-L12136)

```diff
-         const aD = Object.values(CD).some((DD => /\brequire\s*\(/.test(DD)));
-         CD[kD] = uc(Ic(aD ? CD[kD] : Jc(CD[kD])), ED);
-         const cD = new Set(DD.flatMap((DD => [...(0, PE.z)(DD)]))),
-           mD = (0, yc.e)(CD[kD], cD);
-         CD[kD] = mD.text, fD.push(...mD.added)
-       }
-       const vD = ID(Bc(qc(CD[kD])), GD(kD) ? nD : [], ED);
-       if (CD[kD] = vD.code, GD(kD)) {
-         CD[kD] = Na(CD[kD], ED, TD);
-         const aD = CD[kD],
-           cD = XE(ca(aD, ED, TD), ED, TD),
-           vD = DD => (0, mD.ab)(Ia(DD, ED, TD), ED, TD),
-           nD = vD(cD),
-           sD = jD.length > 0 ? nD.split("\n") : OE(KE(Ba(wa(nD, ED, TD, DD), ED, TD, DD), ED, TD), ED, TD),
-           ID = sD.join("\n");
-         for (const DD of null !== (xE = oD.get(kD)) && void 0 !== xE ? xE : []) {
- ... (2 more removed lines; see GitHub link above)
+         storeKey(UU) {
+           return `worldCodeAiHistory:${UU}`
```

#### 460. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12138-L12144` → after: `L6976-L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6976-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6976-L6986) · [Before (L12138-L12144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12138-L12144)

```diff
-         const uD = [...Object.entries(CD).flatMap((DD => {
-           let [ED, aD] = DD;
-           return ED === kD ? [] : [aD]
-         })), ...BD];
-         CD[kD] = jD.length > 0 ? ID : mc(ID, ED, TD, uD)
-       }
-       RD.push(...vD.renames)
+       }(BX, wa("bloxd-worldCodeAiHistory")),
+       YX = new hE.b(BX, wa("bloxd-worldCodeAiNotes"));
+ 
+     function NX(UU) {
+       const pU = [...new Set(UU.flatMap((UU => {
+         var pU;
+         return null !== (pU = UU.why) && void 0 !== pU ? pU : []
+       })))];
+       if (0 === pU.length) return;
+       const aU = pU.map(((UU, pU) => 0 === pU ? UU.charAt(0).toUpperCase() + UU.slice(1) : UU.charAt(0).toLowerCase() + UU.slice(1))).join(", ");
+       return aU.length > 400 ? `${aU.slice(0,400).trimEnd()}\u2026` : aU
```

#### 461. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12146-L12149` → after: `L6988-L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6988-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6988-L6991) · [Before (L12146-L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12146-L12149)

```diff
-     for (const cD of iD) {
-       const DD = cD.problems.length > 0 ? ` Kept as it was: ${cD.problems.join("; ")}.` : "",
-         ED = cD.fixed.length > 0 ? ` Names changed to real ones: ${cD.fixed.join(", ")}.` : "";
-       WD += `\n\nThis uses the ready-made ${cD.title}.${ED}${DD}${cD.setup?` ${cD.setup}`:""}`
+ 
+     function LX(UU) {
+       const pU = UU.replace(/\s+/g, " ").trim();
+       return `Before "${pU.length>200?`${pU.slice(0,200).trimEnd()}\u2026`:pU}"`
```

#### 462. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12151-L12171` → after: `L6993-L7028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6993-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L6993-L7028) · [Before (L12151-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12151-L12171)

```diff
-     for (const {
-         from: cD,
-         to: mD
-       }
-       of RD) WD += `\n\nI renamed \`${cD}\` to \`${mD}\`, the name World Code calls.`;
-     const iE = [];
-     for (const cD of FD) {
-       var zE;
-       const DD = null !== (zE = aD[cD]) && void 0 !== zE ? zE : "";
-       if (CD[cD] !== DD) {
-         const ED = XD.get(cD);
-         iE.push(ED ? {
-           path: cD,
-           before: DD,
-           after: CD[cD],
-           why: ED,
- ... (5 more removed lines; see GitHub link above)
+     const GX = ["Next in line", "2nd in line", "3rd in line"];
+ 
+     function SX(UU) {
+       return void 0 === UU || "free" === UU ? "botXd" : "object" === typeof UU && !0 === UU.isSuperBot ? "superBotXd" : null
+     }
+ 
+     function iX(UU, pU) {
+       return UU ? {
+         status: UU,
+         store: Dp.V,
+         resetsAt: UU.isSuper ? UU.resetsAt : null
+       } : "ok" === (null === pU || void 0 === pU ? void 0 : pU.availability) || "noUsageLeft" === (null === pU || void 0 === pU ? void 0 : pU.availability) ? {
+         status: pU,
+         store: np.m,
+         resetsAt: pU.resetsAt
+       } : null
+ ... (20 more added lines; see GitHub link above)
```

#### 463. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12175-L12287` → after: `L7033-L7039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7033-L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7033-L7039) · [Before (L12175-L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12175-L12287)

```diff
-     const fE = "direct" === uD && iE.length > 0,
-       YE = iE.length > 0 || BD.length > 0;
-     return {
-       text: WD.replace(/\n{3,}/g, "\n\n").trim(),
-       changes: iE,
-       failedEdits: jD,
-       leavesCodeSame: DE.length > 0 && FD.size > 0 && 0 === iE.length,
-       renamedCallbacks: RD,
-       worldCode: BD,
-       inPlace: fE,
-       actions: JD,
-       question: YE ? null : lD,
-       notes: hD,
-       plan: YE ? [] : YD,
-       lookups: YE ? rD.filter((DD => KD.has(HD(DD)))) : null !== lD || YD.length > 0 ? [] : rD,
-       prefabs: iD,
- ... (97 more removed lines; see GitHub link above)
+     const QX = ["Welcome players when they join", "Give everyone a sword when they join", "Make a /spawn command", "Show a timer on the screen"],
+       tX = ["Give me a diamond sword", "Teleport me onto this block", "Make me jump really high", "Tell everyone I clicked it"],
+       JX = ["Explain these changes", "Make it simpler"],
+       yX = "Nothing was changed.",
+       kX = ["Make the change"],
+       oX = ["Explain how it works", "Add a sound or effect", "Make it harder to play"],
+       gX = ["It didn't work: nothing happened in my world.", "It didn't work: an error showed up.", "It didn't work: it did something different from what I asked."];
```

#### 464. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12289-L12291` → after: `L7041-L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7041-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7041-L7044) · [Before (L12289-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12289-L12291)

```diff
-   function uD(DD, ED) {
-     return ED ? mD().createSourceFile("worldCode.ts", DD, mD().ScriptTarget.Latest, !0, mD().ScriptKind.TS) : mD().createSourceFile("worldCode.js", DD, mD().ScriptTarget.Latest, !0, mD().ScriptKind.JS)
-   }
+     function mX(UU) {
+       const pU = UU.replace(/^It didn't work: /, "").replace(/\.$/, "");
+       return pU.charAt(0).toUpperCase() + pU.slice(1)
+     }
```

#### 465. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12293-L12363` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7046) · [Before (L12293-L12363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12293-L12363)

```diff
-   function yD(DD) {
-     const {
-       parseDiagnostics: ED = []
-     } = DD;
-     let aD = null;
-     for (const cD of ED) aD = null === aD ? cD.start : Math.min(aD, cD.start);
-     return aD
-   }
- 
-   function SD(DD) {
-     return null !== yD(DD)
-   }
- 
-   function CD(DD) {
-     const ED = mD().createSourceFile("worldCode.js", DD, mD().ScriptTarget.Latest, !1, mD().ScriptKind.JS),
-       aD = [],
- ... (55 more removed lines; see GitHub link above)
+     function wX(UU) {
```

#### 466. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12365-L12366` → after: `L7048-L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7048-L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7048-L7049) · [Before (L12365-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12365-L12366)

```diff
-         functions: nD,
-         hasErrors: sD
+         requests: pU,
+         onPick: aU
```

#### 467. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12368-L12489` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7051) · [Before (L12368-L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12368-L12489)

```diff
-       const ID = null === (TD = WD(kD)) || void 0 === TD ? void 0 : TD.statement;
-       if (sD || !ID || !mD().isFunctionDeclaration(ID) || (null === (vD = ID.name) || void 0 === vD ? void 0 : vD.text) !== aD.name || aD.name !== jD(cD)) return [];
-       const uD = new Set(wD(kD)),
-         yD = nD.filter((DD => DD.topLevel && !DD.isProperty && DD.name === aD.name)),
-         SD = yD.filter((DD => DD.isDeclaration));
-       if (SD.length < 2 || SD.length !== yD.length || SD.at(-1) !== aD) return [];
-       const CD = [];
-       for (const mD of SD.slice(0, -1)) {
-         const ED = wD(DD.slice(mD.from, mD.to));
-         if (!ED) return [];
-         ED.every((DD => uD.has(DD))) && CD.push(mD)
-       }
-       return CD
-     }(DD, cD, TD, ED, aD).reduceRight(((DD, ED) => function(DD, ED) {
-       var aD, cD;
-       const mD = DD.slice(ED.commentFrom, ED.from),
- ... (106 more removed lines; see GitHub link above)
+       const cU = (0, EU.useRef)(null);
```

#### 468. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12491-L12513` → after: `L7053-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7053-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7053-L7061) · [Before (L12491-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12491-L12513)

```diff
-       const mD = ED,
-         kD = function(DD, ED) {
-           let aD = "`" === ED ? "`" : null,
-             cD = "/*" === ED,
-             mD = !1;
-           for (let kD = 0; kD < DD.length; kD++) {
-             const ED = DD[kD];
-             if (cD) "*" === ED && "/" === DD[kD + 1] && (cD = !1, kD++);
-             else if (null !== aD) "\\" === ED ? kD++ : ED === aD && (aD = null);
-             else if ('"' === ED || "'" === ED || "`" === ED) aD = ED;
-             else {
-               if ("/" === ED && "/" === DD[kD + 1]) return {
-                 commentAt: kD,
-                 hasSlashBeforeComment: mD,
-                 open: null
-               };
- ... (7 more removed lines; see GitHub link above)
+       return XU = cU, (0, EU.useLayoutEffect)((() => {
+         const UU = XU.current,
+           pU = null === UU || void 0 === UU ? void 0 : UU.closest(".WorldCodeAiMessages");
+         if (!UU || !pU) return;
+         const aU = () => {
+           const aU = pU.getBoundingClientRect().bottom;
+           for (const pU of Array.from(UU.children)) {
+             const UU = pU.getBoundingClientRect();
+             pU.style.visibility = UU.top < aU && UU.bottom > aU + 1 ? "hidden" : ""
```

#### 469. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12560-L12564` → after: `L7064-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7064-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7064-L7069) · [Before (L12560-L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12560-L12564)

```diff
-         const aD = DD[mD + ED.length - 1];
-         cD = {
-           from: DD[mD].from,
-           to: aD.from + aD.text.length,
-           start: mD
+         aU(), pU.addEventListener("scroll", aU, {
+           passive: !0
+         });
+         const EU = "function" === typeof ResizeObserver ? new ResizeObserver(aU) : null;
+         return null === EU || void 0 === EU || EU.observe(pU), null === EU || void 0 === EU || EU.observe(UU), () => {
+           pU.removeEventListener("scroll", aU), null === EU || void 0 === EU || EU.disconnect()
```

#### 470. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12566` → after: `L7071-L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7071-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7071-L7082) · [Before (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12566)

```diff
-       }
+       }), [XU]), (0, dU.jsx)("div", {
+         ref: cU,
+         className: "WorldCodeAiChips WorldCodeAiFollowUps",
+         children: pU.map((UU => (0, EU.createElement)("button", {
+           ...pa.f,
+           key: UU,
+           className: "WorldCodeAiChip",
+           onClick: () => {
+             aU(UU)
+           }
+         }, mX(UU))))
+       })
```

#### 471. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12568-L12596` → after: `L7084-L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7084-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7084-L7092) · [Before (L12568-L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12568-L12596)

```diff
-     return cD ? {
-       ...cD,
-       isOnly: !0
-     } : null
-   }
- 
-   function uD(DD, ED) {
-     var aD;
-     if ("" === ED.trim()) return null;
-     const cD = TD(DD),
-       uD = function(DD) {
-         return DD.split("\n").map((DD => DD.trim())).filter(((DD, ED, aD) => "" !== DD || ED > 0 && ED < aD.length - 1))
-       }(ED),
-       yD = ID(cD, uD, (DD => DD.trim()));
-     if (null !== yD) return {
-       from: yD.from,
- ... (13 more removed lines; see GitHub link above)
+ 
+     function OX(UU) {
+       let {
+         useFree: pU,
+         retryOf: aU,
+         isAutoFix: EU,
+         lookupOf: cU
+       } = UU;
+       return !0 !== pU && (void 0 !== aU || !0 !== EU && void 0 === cU)
```

#### 472. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12598-L12606` → after: `L7094-L7096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7094-L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7094-L7096) · [Before (L12598-L12606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12598-L12606)

```diff
-     const FD = DD.indexOf(ED);
-     if (-1 !== FD) {
-       var jD, VD, eD;
-       const aD = /\w/.test(ED[0]) && /\w/.test(null !== (jD = DD[FD - 1]) && void 0 !== jD ? jD : "") || /\w/.test(null !== (VD = ED.at(-1)) && void 0 !== VD ? VD : "") && /\w/.test(null !== (eD = DD[FD + ED.length]) && void 0 !== eD ? eD : "");
-       return {
-         from: FD,
-         to: FD + ED.length,
-         isLoose: aD || -1 !== DD.indexOf(ED, FD + 1)
-       }
+ 
+     function Ud(UU, pU, aU) {
+       return `They asked: "${UU}"\nYour last answer wrote this for ${pU}, but you hadn't seen that file, so it didn't go in. ${pU} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${aU.repla … [truncated]
```

#### 473. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12608-L12697` → after: `L7098-L7112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7098-L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7098-L7112) · [Before (L12608-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12608-L12697)

```diff
-     const bD = cD.filter((DD => "" !== vD(DD.text))),
-       WD = ED.split("\n"),
-       wD = DD => ID(bD, WD.map(DD).filter(Boolean), vD),
-       MD = null !== (aD = wD(vD)) && void 0 !== aD ? aD : (() => {
-         const DD = WD.flatMap((DD => Array.from(vD(DD).matchAll(nD), (DD => `"${DD[2]}":`))));
-         return DD.length > 0 && bD.every((ED => {
-           const aD = vD(ED.text).replace(/\\+"/g, '"');
-           return DD.every((DD => !aD.includes(DD)))
-         }))
-       })() ? wD(sD) : null;
-     if (null !== MD) return {
-       from: MD.from,
-       to: MD.to,
-       isLoose: !0
-     };
-     const AD = kD(uD),
- ... (74 more removed lines; see GitHub link above)
+ 
+     function pd(UU, pU) {
+       return `In a code block, they asked: "${UU}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never defined twic … [truncated]
+     }
+ 
+     function Ed(UU) {
+       return `In a code block, they asked for this in World Code, which is open now: ${UU}`
+     }
+ 
+     function cd() {
+       return "The world's blocks can't be seen from here."
+     }
+ 
+     function Xd() {
+       return "The world can't be seen from here."
```

#### 474. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12699-L12700` → after: `L7114-L7122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7114-L7122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7114-L7122) · [Before (L12699-L12700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12699-L12700)

```diff
-     let mD = 0;
-     for (const TD of ED) {
+     const dd = "Try the missing change again",
+       Hd = 1e4;
+ 
+     function sd(UU) {
+       return UU ? "Apply this change first, then press Switch to World Code." : "Apply this change first, then ask me again to go to World Code."
+     }
+     const hd = 1500;
+ 
+     function Dd(UU, pU) {
```

#### 475. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12702-L12732` → after: `L7124-L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7124-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7124-L7128) · [Before (L12702-L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12702-L12732)

```diff
-       const DD = null !== (kD = aD.get(TD)) && void 0 !== kD ? kD : 0;
-       DD > 0 && (aD.set(TD, DD - 1), mD++)
-     }
-     return mD
-   }
- 
-   function VD(DD) {
-     return {
-       text: DD,
-       pieces: Array.from({
-         length: DD.length - 1
-       }, ((ED, aD) => DD.slice(aD, aD + 2)))
-     }
-   }
-   const eD = .5;
- 
- ... (15 more removed lines; see GitHub link above)
+       return Object.entries(null !== (aU = UU.leftFiles) && void 0 !== aU ? aU : {}).every((UU => {
+         var aU;
+         let [EU, cU] = UU;
+         return (null !== (aU = pU[EU]) && void 0 !== aU ? aU : "") === cU
+       }))
```

#### 476. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12787-L12789` → after: `L7131-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7131-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7131-L7140) · [Before (L12787-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12787-L12789)

```diff
-   function SD(DD) {
-     return (0, kD.e)(DD.name).inputSchema.required.every((ED => void 0 !== DD.args[ED]))
-   }
+     function vd(UU) {
+       let pU = 0,
+         aU = 0;
+       for (const EU of (0, wp.d)(UU.before, UU.after)) "added" === EU.kind ? pU++ : "removed" === EU.kind && aU++;
+       return {
+         added: pU,
+         removed: aU
+       }
+     }
+     const Ad = "Check your code: go through my request part by part and play it in your head as each player, from the start: what do they see and when, and what happens the first time, the last time, and with things that shouldn't count? Only something that stops my request worki … [truncated]
```

#### 477. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12791-L12796` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7142-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7142-L7144) · [Before (L12791-L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12791-L12796)

```diff
-   function CD(DD, ED) {
-     const aD = (0, cD.n)(DD),
-       mD = (0, cD.g)(ED);
-     return null === aD || null === mD ? null : {
-       name: aD,
-       args: mD
+     function nd(UU) {
+       const pU = [...new Set(UU)];
+       return pU.length > 0 ? `${Ad} These names were checked against the game and are right, so keep them: ${pU.map((UU=>`"${UU}"`)).join(", ")}.` : Ad
```

#### 478. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12800-L12803` → after: `L7147-L7150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7147-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7147-L7150) · [Before (L12800-L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12800-L12803)

```diff
-   function FD(DD) {
-     const ED = (0, cD.n)(DD);
-     return null !== ED && yD[ED] <= yD.edit_code_in_place
-   }
+     function Md(UU) {
+       var pU;
+       return (0, Ua.r)(null !== (pU = UU.warnings) && void 0 !== pU ? pU : [], UU.changes.map((UU => UU.after)))
+     }
```

#### 479. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12805-L12808` → after: `L7152-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7152-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7152-L7153) · [Before (L12805-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12805-L12808)

```diff
-   function jD(DD, ED) {
-     const aD = [];
-     for (const kD of (0, mD.f)(ED)) aD.push(...kD((0, cD.d)(DD, aD)));
-     return aD.map((DD => {
+     function Kd(UU) {
+       var pU, aU, cU, sU, hU, DU, vU;
```

#### 480. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12810` → after: `L7155-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7155-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7155-L7170) · [Before (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12810)

```diff
-         call: ED
+         entry: AU,
+         isOutOfDate: MU = !1,
+         canEdit: KU,
+         onApply: VU,
+         onUndo: bU,
+         onTryIt: CU,
+         isLatest: rU,
+         canUndo: TU,
+         onFixWarnings: fU,
+         onCheck: WU,
+         busy: qU,
+         checkPicked: lU,
+         onPickedChange: RU,
+         request: FU,
+         elsewhere: PU,
+         defaultOpen: IU
```

#### 481. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12812-L12826` → after: `L7172-L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7172-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7172-L7426) · [Before (L12812-L12826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12812-L12826)

```diff
-       return ED
-     }))
-   }
- 
-   function VD(DD, ED) {
-     return jD(DD, ED).sort(((DD, ED) => yD[DD.name] - yD[ED.name]))
-   }
- 
-   function eD(DD, ED) {
-     let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-     const cD = new Map;
-     for (const nD of jD(DD, ED)) {
-       const DD = Object.values(nD.args).some((DD => void 0 !== DD && aD.includes(DD.trim())));
-       var mD, TD, vD;
-       if ("export_game" !== nD.name && "switch_to_world_code" !== nD.name && !(0, kD.f)(nD.name) && !DD) cD.set(`${nD.name} ${null!==(mD=nD.args.path)&&void 0!==mD?mD:""} ${null!==(TD=nD.args.search)&&void 0!==TD?TD:""} ${null!==(vD=nD.args.name)&&void 0!==vD?vD:""}`, nD.source)
+       const ZU = "offered" === AU.status && MU ? "stale" : AU.status,
+         [xU, zU] = (0, EU.useState)(IU),
+         [BU, uU] = (0, EU.useState)(!1),
+         YU = null !== (pU = AU.warnings) && void 0 !== pU ? pU : [],
+         NU = rU && ("offered" === ZU || "applied" === ZU) && KU && YU.length > 0 && !AU.warningsSentBack,
+         LU = "applied" === ZU,
+         GU = null !== (aU = null === (cU = AU.swappedTo) || void 0 === cU ? void 0 : cU[0]) && void 0 !== aU ? aU : NU ? null !== (sU = null === (hU = /"([^"]+)"/.exec(YU[0])) || void 0 === hU ? void 0 : hU[1]) && void 0 !== sU ? sU : null === (DU = /^api\.[\w$]+/.exec(YU[0])) || … [truncated]
+         SU = YU.every((UU => /never true|no block is ever called that/.test(UU))),
+         iU = (0, EU.useMemo)((() => {
+           var UU;
+           const [pU] = AU.changes;
+           return new Map((null !== (UU = AU.warnings) && void 0 !== UU ? UU : []).map((UU => [UU, 1 === AU.changes.length && pU ? (0, RX.D)(UU, pU) : void 0])))
+         }), [AU.warnings, AU.changes]),
+         jU = new Set(YU.map((UU => {
+           var pU, aU;
+           return null !== (pU = null === (aU = iU.get(UU)) || void 0 === aU ? void 0 : aU.line) && void 0 !== pU ? pU : UU
+ ... (239 more added lines; see GitHub link above)
```

#### 482. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L12831-L13493` → after: `L7429-L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7429-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7429-L7432) · [Before (L12831-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L12831-L13493)

```diff
-   function bD(DD) {
-     return function(DD) {
-       const ED = [...DD.matchAll(ID)],
-         aD = [];
-       let cD = 0;
-       for (; cD < ED.length;) {
-         const mD = ED[cD],
-           kD = ED.at(cD + 1);
-         void 0 !== kD && "```" === kD[0] ? (uD.test(DD.slice(mD.index + mD[0].length, kD.index)) && aD.push({
-           from: mD.index,
-           to: kD.index + kD[0].length
-         }), cD += 2) : (aD.push({
-           from: mD.index,
-           to: mD.index + mD[0].length
-         }), cD++)
-       }
- ... (647 more removed lines; see GitHub link above)
+     function Vd(UU) {
+       let {
+         target: pU,
+         isOpen: aU
```

#### 483. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13495-L13497` → after: `L7434-L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7434-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7434-L7442) · [Before (L13495-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13495-L13497)

```diff
-     return {
-       file: aD,
-       hasErrors: (null !== (ED = null === cD || void 0 === cD ? void 0 : cD.length) && void 0 !== ED ? ED : 0) > 0
+       return (0, dU.jsxs)("div", {
+         className: XU()("WorldCodeAiTargetLabel", aU && "WorldCodeAiTargetLabel-open"),
+         children: [(0, dU.jsx)("span", {
+           children: pU.label
+         }), aU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiTargetLabelNote",
+           children: "Open now"
+         })]
+       })
```

#### 484. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13501-L13516` → after: `L7445-L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7445-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7445-L7490) · [Before (L13501-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13501-L13516)

```diff
-   function ID(DD) {
-     return void 0 !== DD && (mD().isFunctionExpression(DD) || mD().isArrowFunction(DD))
-   }
- 
-   function uD(DD) {
-     if (mD().isFunctionDeclaration(DD) && DD.name) return {
-       fn: DD,
-       nameNode: DD.name
-     };
-     if (mD().isVariableStatement(DD) && 1 === DD.declarationList.declarations.length) {
-       const ED = DD.declarationList.declarations[0],
-         aD = ED.initializer && yD(ED.initializer);
-       if (mD().isIdentifier(ED.name) && ID(aD)) return {
-         fn: aD,
-         nameNode: ED.name
-       }
+     function bd(UU) {
+       let {
+         code: pU,
+         onSwitch: aU,
+         defaultOpen: cU,
+         isElsewhere: XU
+       } = UU;
+       const [sU, hU] = (0, EU.useState)(!1), DU = (0, EU.useMemo)((() => ({
+         path: "World Code",
+         before: "",
+         after: pU
+       })), [pU]);
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiToolCard WorldCodeAiWorldCodePart",
+         children: [(0, dU.jsx)(HU, {
+           className: "WorldCodeAiChangeLog",
+ ... (30 more added lines; see GitHub link above)
```

#### 485. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13518-L13686` → after: `L7492-L7493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7492-L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7492-L7493) · [Before (L13518-L13686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13518-L13686)

```diff
-     const ED = SD(DD),
-       aD = ED && yD(ED.value);
-     return ED && ID(aD) ? {
-       fn: aD,
-       nameNode: ED.name
-     } : null
-   }
- 
-   function yD(DD) {
-     return mD().isParenthesizedExpression(DD) ? yD(DD.expression) : DD
-   }
- 
-   function SD(DD) {
-     return mD().isExpressionStatement(DD) && mD().isBinaryExpression(DD.expression) && DD.expression.operatorToken.kind === mD().SyntaxKind.EqualsToken && mD().isIdentifier(DD.expression.left) ? {
-       name: DD.expression.left,
-       value: DD.expression.right
- ... (153 more removed lines; see GitHub link above)
+ 
+     function Cd(UU) {
```

#### 486. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13688-L13698` → after: `L7495-L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7495-L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7495-L7531) · [Before (L13688-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13688-L13698)

```diff
-       const DD = FD[mD];
-       if (void 0 !== DD && null !== (MD = yD.parameters[mD]) && void 0 !== MD && MD.dotDotDotToken) {
-         jD.push(null === DD ? "undefined" : `...${DD}`);
-         break
-       }
-       if (void 0 !== DD) {
-         jD.push(null !== DD && void 0 !== DD ? DD : "undefined");
-         continue
-       }
-       const ED = WD(vD, mD);
-       wD.push(ED), jD.push(ED)
+       let {
+         failed: aU,
+         nothingChanged: EU,
+         onRetry: cU,
+         defaultOpen: XU,
+         isElsewhere: sU
+       } = UU;
+       const hU = null === (pU = aU.find((UU => null !== UU.closest))) || void 0 === pU ? void 0 : pU.closest;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiFailedEdits",
+         children: [(0, dU.jsxs)(HU, {
+           title: EU ? "That change didn't work, so your code is the same." : 1 === aU.length ? "One part didn't work, so it's left out." : `${aU.length} parts didn't work, so they're left out.`,
+           defaultOpen: XU,
+           isElsewhere: sU,
+           children: [hU && (0, dU.jsxs)(dU.Fragment, {
+             children: [(0, dU.jsx)("p", {
+ ... (21 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13700-L13718` → after: `L7533-L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7533-L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7533-L7556) · [Before (L13700-L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13700-L13718)

```diff
-     if (wD.length > 0) {
-       const DD = yD.getChildren(ED).find((DD => DD.kind === mD().SyntaxKind.CloseParenToken)),
-         aD = DD ? DD.getStart(ED) : -1;
-       if (-1 === aD) {
-         const DD = yD.parameters[0];
-         if (!DD) return [];
-         CD.push({
-           from: DD.getStart(ED),
-           to: DD.getEnd(),
-           text: `(${[DD.getText(ED),...wD].join(", ")})`
-         })
-       } else {
-         const DD = yD.parameters.hasTrailingComma ? " " : yD.parameters.length > 0 ? ", " : "";
-         CD.push({
-           from: aD,
-           to: aD,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function rd(UU) {
+       let {
+         lookups: pU,
+         words: aU,
+         defaultOpen: EU,
+         isElsewhere: cU
+       } = UU;
+       return (0, dU.jsxs)(HU, {
+         title: FX,
+         isCalm: !0,
+         isElsewhere: cU,
+         defaultOpen: EU,
+         children: [aU && (0, dU.jsx)("p", {
+           children: aU
+         }), (0, dU.jsx)("p", {
+ ... (8 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13720-L13768` → after: `L7558-L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7558-L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7558-L7565) · [Before (L13720-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13720-L13768)

```diff
-     const PD = `${kD}(${jD.join(", ")})`,
-       GD = WD(`${AD(sD)}Result`, 2),
-       QD = nD[cD],
-       rD = vD.has(cD) ? [PD] : QD ? [`const ${GD} = ${PD}`, `if (${QD.stopsWhen(GD)}) return ${GD}`] : [`const ${GD} = ${PD}`],
-       qD = !vD.has(cD) && (null === (ID = null === QD || void 0 === QD ? void 0 : QD.passedOn) || void 0 === ID || ID);
-     if (qD && mD().isBlock(SD)) {
-       const aD = function(DD, ED) {
-           const aD = new Set;
-           for (const cD of DD.statements) {
-             const DD = mD().isVariableStatement(cD) ? cD.declarationList.declarations[0] : void 0;
-             DD && mD().isIdentifier(DD.name) && DD.initializer && tD(DD.initializer, ED) && aD.add(DD.name.text)
-           }
-           return aD
-         }(SD, cD),
-         kD = DD => {
-           if (!mD().isFunctionLike(DD) && ! function(DD, ED, aD) {
- ... (33 more removed lines; see GitHub link above)
+     const Td = {
+       busy: "Not answered: Super Bot.xd was busy.",
+       tooLong: "Not answered: not enough Super Bot.xd usage left.",
+       tooLarge: "Not answered: too large for Super Bot.xd."
+     };
+ 
+     function fd(UU) {
+       return UU.keyNotice ? da(UU.keyNotice) : UU.isCalm ? UU.text : UU.superBotXdPassed ? Td[UU.superBotXdPassed] : void 0 !== UU.retryAt ? "Not answered: Bot.xd was busy." : UU.isCheckUnavailable ? "Not answered: the safety check wasn't available." : UU.isFreeUnavailable ? "Not … [truncated]
```

#### 489. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13770-L13798` → after: `L7567-L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7567-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7567-L7570) · [Before (L13770-L13798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13770-L13798)

```diff
-     const BD = mD().isBlock(SD) ? [...SD.statements] : [],
-       JD = BD.findIndex((DD => ! function(DD, ED) {
-         return mD().isExpressionStatement(DD) && tD(DD.expression, ED)
-       }(DD, cD))),
-       RD = BD[(-1 === JD ? BD.length : JD) - 1];
-     if (uD && vD.has(cD) && RD) CD.push({
-       from: RD.getEnd(),
-       to: RD.getEnd(),
-       text: `\n${bD(DD,RD.getStart(ED))}${PD}`
-     });
-     else if (mD().isBlock(SD)) {
-       const aD = SD.statements[0],
-         cD = aD ? bD(DD, aD.getStart(ED)) : `${DD.slice(eD(DD,yD.getStart(ED)),yD.getStart(ED)).replace(/\S.*$/,"")}\t`,
-         mD = SD.getStart(ED) + 1,
-         kD = void 0 !== aD && !DD.slice(mD, aD.getStart(ED)).includes("\n");
-       CD.push({
- ... (13 more removed lines; see GitHub link above)
+     const Wd = "Notes can't be saved right now. Try again in a moment.";
+ 
+     function qd(UU) {
+       return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 490. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13803-L13805` → after: `L7573-L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7573-L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7573-L7576) · [Before (L13803-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13803-L13805)

```diff
-   function tD(DD, ED) {
-     return mD().isCallExpression(DD) && mD().isIdentifier(DD.expression) && DD.expression.text.endsWith(MD(ED)) && DD.expression.text !== MD(ED)
-   }
+     function ld(UU) {
+       const pU = Math.ceil(UU / 1e3);
+       return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
+     }
```

#### 491. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13807-L13809` → after: `L7578-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7578-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7578-L7580) · [Before (L13807-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13807-L13809)

```diff
-   function KD(DD, ED) {
-     return mD().isIdentifier(DD) ? ED.has(DD.text) ? DD : null : mD().isConditionalExpression(DD) ? KD(DD.whenFalse, ED) : null
-   }
+     function Rd(UU) {
+       return UU.playingThrough && "writing" !== UU.phase && "screening" !== UU.phase ? "Playing your code through as each player\u2026" : null
+     }
```

#### 492. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13811-L13850` → after: `L7582-L7583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7582-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7582-L7583) · [Before (L13811-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13811-L13850)

```diff
-   function HD(DD) {
-     const ED = [],
-       aD = DD => {
-         mD().isIdentifier(DD) && ED.push(DD.text), mD().forEachChild(DD, aD)
-       };
-     return aD(DD), ED
-   }
- 
-   function QD(DD, ED, aD) {
-     var cD, mD;
-     return (0, kD.g)(null !== (cD = null === (mD = DD.body) || void 0 === mD ? void 0 : mD.getText(ED)) && void 0 !== cD ? cD : "", new RegExp(`${aD}\\s*\\(`), kD.l).length > 0
-   }
- 
-   function rD(DD, ED, aD) {
-     var cD;
-     const {
- ... (24 more removed lines; see GitHub link above)
+     function Fd(UU, pU, aU) {
+       return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${Dp.F} is answering from your usage.` : pU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : UX(aU, UU.model)
```

#### 493. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13852-L13891` → after: `L7585-L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7585-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7585-L7713) · [Before (L13852-L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13852-L13891)

```diff
-     const ID = sD(DD),
-       yD = sD(ED);
-     if (ID.hasErrors || yD.hasErrors) return null;
-     const SD = jD(DD, ID.file),
-       CD = jD(ED, yD.file),
-       bD = new Set(SD.flatMap((DD => DD.names))),
-       tD = new Set(bD),
-       KD = [],
-       HD = [],
-       rD = [],
-       qD = [];
-     let BD = [];
-     const JD = CD.find((DD => "config" === DD.kind)),
-       RD = SD.find((DD => "config" === DD.kind));
-     if (JD) {
-       const aD = FD(JD.node),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Pd(UU) {
+       let {
+         busy: pU
+       } = UU;
+       const aU = "screening" === (EU = pU.phase) ? 2 : "writing" === EU ? 1 : 0;
+       var EU, cU;
+       return (0, dU.jsx)("ol", {
+         className: "WorldCodeAiSteps",
+         children: (cU = !pU.skipsSafetyCheck, cU ? Fc : Fc.filter((UU => "Safety check" !== UU))).map(((UU, pU) => (0, dU.jsx)("li", {
+           className: XU()(pU < aU && "WorldCodeAiStep-done", pU === aU && "WorldCodeAiStep-current"),
+           children: pU < aU ? `\u2713 ${UU}` : UU
+         }, UU)))
+       })
+     }
+     const Id = (0, EU.memo)((function(UU) {
+ ... (113 more added lines; see GitHub link above)
```

#### 494. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13915-L13942` → after: `L7746-L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7746-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7746-L7755) · [Before (L13915-L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13915-L13942)

```diff
-           const FD = void 0 !== CD && !aD.properties.hasTrailingComma,
-             jD = eD(DD, SD),
-             bD = DD.slice(jD, SD);
-           if ("" === bD.trim()) return FD && sD.push({
-             from: CD.getEnd(),
-             to: CD.getEnd(),
-             text: ","
-           }), sD.push({
-             from: jD,
-             to: jD,
-             text: `${uD.join("\n")}\n`
-           }), {
-             edits: sD,
-             settings: ID
-           };
-           const wD = jD + bD.trimEnd().length,
- ... (12 more removed lines; see GitHub link above)
+         }), [OU]), (0, EU.useEffect)((() => {
+           let UU = !0;
+           YX.list(OU).then((pU => {
+             UU && Np(pU)
+           })).catch((UU => {
+             console.error("World Code AI: couldn't read the notes about the game", UU)
+           }));
+           const pU = YX.watch(OU, Np);
+           return () => {
+             UU = !1, pU()
```

#### 495. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13944-L13996` → after: `L7757-L7812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7757-L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7757-L7812) · [Before (L13944-L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13944-L13996)

```diff
-         }(DD, ID.file, cD, ED, yD.file, aD, nD);
-         KD.push(...kD.edits), BD = kD.settings
-       } else if (aD) {
-         if (tD.has("CONFIG")) return null;
-         const cD = function(DD, ED) {
-             const aD = ED.statements[0];
-             return aD ? eD(DD, aD.getStart(ED)) : DD.length
-           }(DD, ID.file),
-           mD = cD > 0 && "\n" !== DD[cD - 1] ? "\n" : "";
-         KD.push({
-           from: cD,
-           to: cD,
-           text: `${mD}${ED.slice(JD.from,JD.to)}\n\n`
-         }), BD = aD.properties.flatMap((DD => {
-           const ED = VD(DD);
-           return null === ED ? [] : [ED]
- ... (37 more removed lines; see GitHub link above)
+         }), [OU]);
+         const xE = null !== (cU = null === (nU = qp.findLast((UU => UU.target.key === gU.key))) || void 0 === nU ? void 0 : nU.retryAt) && void 0 !== cU ? cU : 0,
+           zE = null !== Pp || xE > Sa;
+         (0, EU.useEffect)((() => {
+           if (!zE) return;
+           const UU = setInterval((() => {
+             ia(Date.now())
+           }), 1e3);
+           return () => {
+             clearInterval(UU)
+           }
+         }), [zE]);
+         const BE = QU > xa && GU.length > 0 ? GU[GU.length - 1] : null,
+           uE = (0, EU.useMemo)((() => BE ? xX(BE, xU) : {
+             text: ""
+           }), [BE, xU]),
+ ... (40 more added lines; see GitHub link above)
```

#### 496. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L13998-L16073` → after: `L7814-L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L7814-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L7814-L11005) · [Before (L13998-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L13998-L16073)

```diff
-         QD(TD.fn, ID.file, nD) || (KD.push(...GD(DD, ID.file, TD, ED, nD, FD, kD, !0 === aD.runsLast)), qD.push(ED));
-         continue
-       }
-       const TD = sD.names.filter((DD => !tD.has(DD)));
-       if ("other" === sD.kind || sD.names.length > 0 && TD.length === sD.names.length) {
-         oD(cD, mD), rD.push(...TD);
-         for (const DD of TD) tD.add(DD)
-       }
-     }
-     let LD = wD(DD, KD);
-     if (HD.length > 0) {
-       const DD = LD.replace(/\s*$/, "");
-       LD = `${""===DD?"":`${DD}\n\n`}${TD?`${TD}\n`:""}${HD.join("")}\n`
-     }
-     return sD(LD).hasErrors ? null : {
-       text: LD,
- ... (2060 more removed lines; see GitHub link above)
+         const QE = UU => {
+             !Qp && eE((() => {
+               UU(!1)
+             }), (0, KX.c)({
+               hasKey: null !== Id
+             }) ? () => {
+               UU(!0)
+             } : void 0) || UU(!1)
+           },
+           tE = UU => ({
+             request: UU,
+             files: CE.current,
+             activePath: BU,
+             codeBlock: bp,
+             canChangeWorldCode: Mc(Rc(aa.current))
+           }),
+ ... (3176 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16075-L16078` → after: `L11007-L13201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L11007-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L11007-L13201) · [Before (L16075-L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16075-L16078)

```diff
-       key: "streakBonus",
-       kind: "number",
-       value: "10",
-       about: "extra coins for each day in a row a player comes back (0: none)"
+       method: "api.updateEntityNodeMeshAttachment",
+       typeAt: 2
+     }];
+ 
+     function da(UU) {
+       return Xa.flatMap((pU => {
+         let {
+           method: aU,
+           typeAt: EU
+         } = pU;
+         return (0, cU.g)(UU, aU).flatMap((UU => {
+           const [pU, aU] = UU.arguments.slice(EU);
+           if (!pU || !Pp().isStringLiteralLike(pU) || "BloxdBlock" !== pU.text || !aU || !Pp().isObjectLiteralExpression(aU)) return [];
+           const cU = aU.properties.map(Ip.j);
+           return !cU.includes("blockName") || cU.includes(null) || cU.includes("size") ? [] : [aU]
+         }))
+ ... (2179 more added lines; see GitHub link above)
```

#### 498. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16080-L16083` → after: `L13203-L13218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13203-L13218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13203-L13218) · [Before (L16080-L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16080-L16083)

```diff
-       key: "hoursBetween",
-       kind: "number",
-       value: "24",
-       about: "hours a player waits between daily rewards"
+       group: "countdown",
+       code: '// Ready-made countdown: startCountdown(seconds, onDone) shows the seconds left big in the middle of everyone\'s screen,\n// then "Go!", then runs onDone. cancelCountdown() stops it. Its timers are vars, so it can be called from the top of the\n// file, above this co … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startCountdown",
+         category: "rounds",
+         signature: "startCountdown(seconds, onDone)",
+         about: 'Shows the seconds left big in the middle of everyone\'s screen (3, 2, 1, "Go!"), then runs onDone.',
+         example: "startCountdown(10, () => startRound())"
+       }, {
+         name: "cancelCountdown",
+         category: "rounds",
+         signature: "cancelCountdown()",
+         about: "Stops the countdown before it ends, e.g. when a player leaves and too few are left.",
+         example: "cancelCountdown()"
+       }]
```

#### 499. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16085-L16088` → after: `L13220-L13241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13220-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13220-L13241) · [Before (L16085-L16088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16085-L16088)

```diff
-       key: "giveOnJoin",
-       kind: "boolean",
-       value: "true",
-       about: "true: the reward is given by itself when a player joins, if it is ready"
+       group: "rounds",
+       code: 'const CONFIG = {\n\tminPlayers: 2, // players needed before a round starts\n\tcountdownSeconds: 10, // countdown before each round\n\troundSeconds: 180, // longest a round lasts, in seconds (0: no limit)\n\tbreakSeconds: 5, // pause after a round before the next coun … [truncated]
+       uses: ["startCountdown", "announce", "runLater"],
+       helpers: [{
+         name: "endRound",
+         category: "rounds",
+         signature: "endRound(message)",
+         about: "Ends the round now, announcing message to everyone. Rounds start by themselves: once CONFIG.minPlayers are in, a countdown runs, then your beginRound() is called; endRound (or CONFIG.roundSeconds running out) calls your finishRound(), and the next countdown follow … [truncated]
+         example: 'endRound(api.getEntityName(winner) + " wins!")'
+       }, {
+         name: "isRoundRunning",
+         category: "rounds",
+         signature: "isRoundRunning()",
+         about: "Whether a round is being played (not waiting, counting down or between rounds).",
+         example: "if (!isRoundRunning()) return"
+       }, {
+ ... (6 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16090-L16112` → after: `L13243-L13251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13243-L13251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13243-L13251) · [Before (L16090-L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16090-L16112)

```diff
-       key: "saveCoins",
-       kind: "boolean",
-       value: "true",
-       about: "true: coins are kept after a player leaves"
-     }],
-     code: '// Daily reward: /daily gives coins once a day, and joining gives them too when they are ready. Coming back day after\n// day builds a streak worth more coins. The time of the last reward is saved, so leaving doesn\'t reset it.\nfunction onPlayerJoin(playerId) {\n\tif  … [truncated]
-     changeable: [{
-       name: "giveDailyReward",
-       about: "what the daily reward gives for a streak of days (coins, items, a kit...)"
-     }]
-   }, {
-     name: "luckyBlocks",
-     kind: "feature",
-     title: "Lucky blocks",
-     category: "world",
-     summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
- ... (7 more removed lines; see GitHub link above)
+       group: "announce",
+       code: '// Ready-made announce: announce(text, color) tells everyone in chat and big on their screen for a few seconds.\n// The screen text is queued, so it waits for text the world queued there itself instead of wiping it. Each player\'s\n// queued announcement is in a var  … [truncated]
+       helpers: [{
+         name: "announce",
+         category: "screen",
+         signature: "announce(text, color)",
+         about: 'Tells everyone, in chat and as text in the middle of their screen for 4 seconds (after any text your code queued there first). color is optional, e.g. "lime".',
+         example: 'announce("Round 2 starts now!", "orange")'
+       }]
```

#### 501. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16114-L16118` → after: `L13253-L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13253-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13253-L13267) · [Before (L16114-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16114-L16118)

```diff
-       key: "rewardItems",
-       kind: "list",
-       names: "item",
-       value: '[["Diamond", 3], ["Iron Sword", 1], ["Bread", 5], ["Gold Bar", 4]]',
-       about: "items it may give, each [item, how many] ([] for none)"
+       group: "sidebar",
+       code: '// Ready-made sidebar: setSidebar(playerId, label, value) shows "label: value" on the right of a player\'s screen,\n// one line per label, so coins, kills and time can all show at once. removeSidebar(playerId, label) takes a line away.\nconst sidebarLines = {}\n\nfun … [truncated]
+       helpers: [{
+         name: "setSidebar",
+         category: "screen",
+         signature: "setSidebar(playerId, label, value)",
+         about: 'Shows "label: value" on the right of a player\'s screen, one line per label, so several values show at once.',
+         example: 'setSidebar(playerId, "Kills", kills[playerId])'
+       }, {
+         name: "removeSidebar",
+         category: "screen",
+         signature: "removeSidebar(playerId, label)",
+         about: "Takes a setSidebar line away from a player's screen.",
+         example: 'removeSidebar(playerId, "Kills")'
+       }]
```

#### 502. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16120-L16123` → after: `L13269-L13295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13269-L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13269-L13295) · [Before (L16120-L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16120-L16123)

```diff
-       key: "rewardCoins",
-       kind: "number",
-       value: "25",
-       about: "coins it may give (0: never coins)"
+       group: "coins",
+       code: 'const CONFIG = {\n\tstartCoins: 0, // coins a new player starts with\n\tsaveCoins: false, // true: coins are kept after a player leaves\n}\n\n// Ready-made coins: getCoins(playerId), addCoins(playerId, amount) and spendCoins(playerId, amount), which takes the\n// coi … [truncated]
+       helpers: [{
+         name: "addCoins",
+         category: "economy",
+         signature: "addCoins(playerId, amount)",
+         about: "Gives a player coins, shown at the top of their screen. CONFIG.startCoins and CONFIG.saveCoins set how many they start with and whether coins are kept after leaving. Returns the coins given, setCoinMultiplier's times over.",
+         example: "addCoins(attackingPlayer, 5)"
+       }, {
+         name: "setCoinMultiplier",
+         category: "economy",
+         signature: "setCoinMultiplier(times)",
+         about: "Every coin addCoins gives counts this many times over, for everyone, until it is set back to 1: 2 is double coins.",
+         example: 'randomEvents(300, [["Double coins", () => setCoinMultiplier(2), () => setCoinMultiplier(1)]])'
+       }, {
+         name: "spendCoins",
+ ... (11 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16125-L16129` → after: `L13297-L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13297-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13297-L13323) · [Before (L16125-L16129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16125-L16129)

```diff
-       key: "rewardMobs",
-       kind: "list",
-       names: "mob",
-       value: '["Cow", "Draugr Zombie"]',
-       about: "mobs that may jump out, one at a time ([] for none; mobs must be allowed)"
+       group: "scores",
+       code: 'const CONFIG = {\n\tscoreName: "Score", // what the score is called on the leaderboard\n}\n\n// Ready-made scores: addScore(playerId, amount), getScore(playerId), and resetScores() for a new round. Scores show in\n// a leaderboard column, and bestPlayer() is who has  … [truncated]
+       helpers: [{
+         name: "addScore",
+         category: "players",
+         signature: "addScore(playerId, amount)",
+         about: "Adds to a player's score, shown in a leaderboard column (CONFIG.scoreName). Returns the new score.",
+         example: "addScore(attackingPlayer, 1)"
+       }, {
+         name: "getScore",
+         category: "players",
+         signature: "getScore(playerId)",
+         about: "A player's score.",
+         example: 'if (getScore(playerId) >= 10) announce(api.getEntityName(playerId) + " wins!")'
+       }, {
+         name: "resetScores",
+ ... (11 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16131-L16134` → after: `L13325-L13357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13325-L13357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13325-L13357) · [Before (L16131-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16131-L16134)

```diff
-       key: "rewardEffects",
-       kind: "list",
-       value: '["Speed", "Jump Boost", "Slowness"]',
-       about: 'effects it may give, like "Speed", "Jump Boost", "Invisible", "Slowness" ([] for none)'
+       group: "teams",
+       code: 'const CONFIG = {\n\tteamNames: ["Red", "Blue"], // the teams, in order\n}\n\n// Ready-made teams: joinSmallestTeam(playerId) puts a player in the team with fewest players and returns its name;\n// getTeam(playerId), teamMembers(team) and sameTeam(playerA, playerB). s … [truncated]
+       helpers: [{
+         name: "joinSmallestTeam",
+         category: "teams",
+         signature: "joinSmallestTeam(playerId)",
+         about: "Puts a player in the team with the fewest players (CONFIG.teamNames) and returns the team's name.",
+         example: "const team = joinSmallestTeam(playerId)"
+       }, {
+         name: "setTeam",
+         category: "teams",
+         signature: "setTeam(playerId, team)",
+         about: "Puts a player in the team called team (any name; one in CONFIG.teamNames is matched whatever the capitals), without telling them. null takes them out of their team. Works with getTeam, teamMembers and sameTeam. Returns the team's name.",
+         example: 'setTeam(playerId, "Red")'
+       }, {
+         name: "getTeam",
+ ... (17 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16136-L16159` → after: `L13359-L13367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13359-L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13359-L13367) · [Before (L16136-L16159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16136-L16159)

```diff
-       key: "effectSeconds",
-       kind: "number",
-       value: "15",
-       about: "how long an effect lasts, in seconds"
-     }],
-     code: '// Lucky blocks: breaking a lucky block gives a random reward (items, coins, a mob or an effect) and says what it was.\nfunction luckyRewards() {\n\tconst rewards = []\n\tfor (const entry of CONFIG.rewardItems) {\n\t\trewards.push({ kind: "item", name: entry[0], amount … [truncated]
-     changeable: [{
-       name: "giveLuckyReward",
-       about: "what each kind of reward does and what the player is told"
-     }],
-     setup: "Put lucky blocks in your world; for mob rewards, mobs must be allowed in the world settings."
-   }, {
-     name: "jumpPads",
-     kind: "feature",
-     title: "Jump pads and speed pads",
-     category: "parkour",
- ... (8 more removed lines; see GitHub link above)
+       group: "kit",
+       code: '// Ready-made kit: giveKit(playerId, items) empties the player\'s inventory and gives each [item, amount], e.g.\n// giveKit(playerId, [["Diamond Sword", 1], ["Bread", 5]]).\nfunction giveKit(playerId, items) {\n\tapi.clearInventory(playerId)\n\tfor (const entry of it … [truncated]
+       helpers: [{
+         name: "giveKit",
+         category: "players",
+         signature: "giveKit(playerId, items)",
+         about: "Empties a player's inventory, then gives each [item, amount] in items.",
+         example: 'giveKit(playerId, [["Iron Sword", 1], ["Bread", 5]])'
+       }]
```

#### 506. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16161-L16164` → after: `L13369-L13389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13369-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13369-L13389) · [Before (L16161-L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16161-L16164)

```diff
-       key: "launchPower",
-       kind: "number",
-       value: "20",
-       about: "how hard a pad launches a player upwards (a normal jump is about 9)"
+       group: "random",
+       code: "// Ready-made random picks: randomInt(min, max) (both included), pickRandom(list) and shuffleList(list), which returns\n// a shuffled copy.\nfunction randomInt(min, max) {\n\treturn min + Math.floor(Math.random() * (max - min + 1))\n}\n\nfunction pickRandom(list) {\n … [truncated]
+       helpers: [{
+         name: "randomInt",
+         category: "world",
+         signature: "randomInt(min, max)",
+         about: "A random whole number from min to max, both included.",
+         example: "const reward = randomInt(1, 10)"
+       }, {
+         name: "pickRandom",
+         category: "world",
+         signature: "pickRandom(list)",
+         about: "One random entry of a list.",
+         example: 'api.giveItem(playerId, pickRandom(["Apple", "Bread", "Diamond"]), 1)'
+       }, {
+         name: "shuffleList",
+ ... (5 more added lines; see GitHub link above)
```

#### 507. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16166-L16169` → after: `L13391-L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13391-L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13391-L13405) · [Before (L16166-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16166-L16169)

```diff
-       key: "forwardPower",
-       kind: "number",
-       value: "10",
-       about: "how hard a pad pushes a player forwards, the way they face (0: straight up)"
+       group: "teleport",
+       code: "// Ready-made teleports: teleportEveryone(position) sends every player to [x, y, z], and randomSpot(center, radius)\n// gives a random [x, y, z] up to radius blocks from center, to spread players out.\nfunction teleportEveryone(position) {\n\tfor (const playerId of a … [truncated]
+       helpers: [{
+         name: "teleportEveryone",
+         category: "players",
+         signature: "teleportEveryone(position)",
+         about: "Sends every player to [x, y, z].",
+         example: "teleportEveryone([0, 20, 0])"
+       }, {
+         name: "randomSpot",
+         category: "world",
+         signature: "randomSpot(center, radius)",
+         about: "A random [x, y, z] up to radius blocks from center (same y), to spread players or mobs out.",
+         example: "const spot = randomSpot([0, 10, 0], 15); api.setPosition(playerId, spot[0], spot[1], spot[2])"
+       }]
```

#### 508. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16171-L16174` → after: `L13407-L13427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13407-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13407-L13427) · [Before (L16171-L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16171-L16174)

```diff
-       key: "speedBlock",
-       kind: "block",
-       value: '"Block of Lapis Lazuli"',
-       about: "standing on this block gives a speed boost"
+       group: "eliminations",
+       code: '// Ready-made eliminations: eliminate(playerId) makes a player a spectator who watches the rest, playersLeft() lists\n// those still in, and bringEveryoneBack() makes everyone a player again for a new round.\n// Each knocked-out player\'s game mode before, to give ba … [truncated]
+       helpers: [{
+         name: "eliminate",
+         category: "rounds",
+         signature: "eliminate(playerId)",
+         about: "Takes a player out of the round: they become a spectator who watches the rest.",
+         example: "eliminate(killedPlayer)"
+       }, {
+         name: "playersLeft",
+         category: "rounds",
+         signature: "playersLeft()",
+         about: "The ids of the players not eliminated.",
+         example: 'if (playersLeft().length === 1) announce(api.getEntityName(playersLeft()[0]) + " wins!")'
+       }, {
+         name: "bringEveryoneBack",
+ ... (5 more added lines; see GitHub link above)
```

#### 509. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16176-L16179` → after: `L13429-L13449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13429-L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13429-L13449) · [Before (L16176-L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16176-L16179)

```diff
-       key: "speedSeconds",
-       kind: "number",
-       value: "5",
-       about: "how long a speed boost lasts, in seconds"
+       group: "stopwatch",
+       code: '// Ready-made stopwatch: startStopwatch(playerId) starts timing a player, stopStopwatch(playerId) stops it and returns\n// the seconds it ran (null if it wasn\'t running), and formatTime(seconds) writes it like 1:05.3.\nconst stopwatchStarts = {}\n\nfunction startSto … [truncated]
+       helpers: [{
+         name: "startStopwatch",
+         category: "parkour",
+         signature: "startStopwatch(playerId)",
+         about: "Starts timing a player.",
+         example: "startStopwatch(playerId)"
+       }, {
+         name: "stopStopwatch",
+         category: "parkour",
+         signature: "stopStopwatch(playerId)",
+         about: "Stops timing a player and returns the seconds it ran, or null if it wasn't running.",
+         example: "const seconds = stopStopwatch(playerId)"
+       }, {
+         name: "formatTime",
+ ... (5 more added lines; see GitHub link above)
```

#### 510. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16181-L16184` → after: `L13451-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13451-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13451-L13471) · [Before (L16181-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16181-L16184)

```diff
-       key: "speedLevel",
-       kind: "number",
-       value: "2",
-       about: "how strong a speed boost is (1 to 5)"
+       group: "mobs",
+       code: "// Ready-made mobs: spawnMobs(mobType, count, position, spread) spawns mobs around [x, y, z] and returns their ids,\n// mobsAlive() counts those still alive, and removeAllMobs() takes them all away. Mobs must be allowed in the world.\nconst spawnedMobs = []\n\nfuncti … [truncated]
+       helpers: [{
+         name: "spawnMobs",
+         category: "survival",
+         signature: "spawnMobs(mobType, count, position, spread)",
+         about: "Spawns count mobs around [x, y, z], up to spread blocks away, and returns their ids. Mobs must be allowed in the world.",
+         example: 'spawnMobs("Draugr Zombie", 5, [0, 10, 0], 8)'
+       }, {
+         name: "mobsAlive",
+         category: "survival",
+         signature: "mobsAlive()",
+         about: "How many mobs spawned with spawnMobs are still alive.",
+         example: "if (mobsAlive() === 0) startNextWave()"
+       }, {
+         name: "removeAllMobs",
+ ... (5 more added lines; see GitHub link above)
```

#### 511. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16186-L16194` → after: `L13473-L13487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13473-L13487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13473-L13487) · [Before (L16186-L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16186-L16194)

```diff
-       key: "cooldownSeconds",
-       kind: "number",
-       value: "1",
-       about: "seconds before the same kind of pad works again for a player"
-     }],
-     code: '// Jump pads: standing on a pad block launches you up, and forwards the way you face. Standing on a speed block\n// makes you run faster for a few seconds. Each pad waits a moment before it works again for the same player.\nconst padLastUsed = {}\n\nfunction onBlockSta … [truncated]
-     changeable: [{
-       name: "launchPlayer",
-       about: "what a jump pad does to a player: how high and which way they fly"
+       group: "boxes",
+       code: "// Ready-made boxes: isInBox(playerId, corner1, corner2) says whether a player is inside the box between two corners\n// [x, y, z], and playersInBox(corner1, corner2) lists who is.\nfunction isInBox(playerId, corner1, corner2) {\n\tconst position = api.getPosition(pl … [truncated]
+       helpers: [{
+         name: "isInBox",
+         category: "world",
+         signature: "isInBox(playerId, corner1, corner2)",
+         about: "Whether a player is inside the box between two corners [x, y, z], e.g. a finish area or a safe zone.",
+         example: 'if (isInBox(playerId, [10, 0, 10], [14, 5, 14])) announce("Someone reached the finish!")'
+       }, {
+         name: "playersInBox",
+         category: "world",
+         signature: "playersInBox(corner1, corner2)",
+         about: "The ids of the players inside the box between two corners.",
+         example: "const onHill = playersInBox([-3, 5, -3], [3, 9, 3])"
+       }]
```

#### 512. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16196-L16212` → after: `L13489-L13504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13489-L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13489-L13504) · [Before (L16196-L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16196-L16212)

```diff
-       name: "giveSpeedBoost",
-       about: "what a speed block gives a player: the effect, how long, the message"
-     }],
-     setup: "Put pad blocks and speed blocks where players should be launched or sped up."
-   }, {
-     name: "abilities",
-     kind: "feature",
-     title: "Player abilities",
-     category: "players",
-     summary: "Powers every player has from joining and after respawning: double jump, higher jumps, low gravity, speed, more health, no fall damage, always night and flying",
-     keywords: ["abilities", "ability", "powers", "power", "perks", "perk", "super powers", "superpowers", "double jump", "doublejump", "double jumps", "triple jump", "air jump", "moon jump", "moon gravity", "low gravity", "lowgravity", "less gravity", "jump higher", "high jump",  … [truncated]
-     howItPlays: "Every player gets the same abilities when they join, and again after each respawn. doubleJump is how many extra jumps they get in the air. jumpBoost makes jumps higher and speedBoost makes them run faster (1 is normal for both). lowGravity below 1 makes them fall … [truncated]
-     settings: [{
-       key: "doubleJump",
-       kind: "number",
-       value: "1",
- ... (1 more removed lines; see GitHub link above)
+       group: "building",
+       code: '// Ready-made building: fillBox(corner1, corner2, blockName) fills the box between two corners [x, y, z] (use "Air" to\n// clear it), and buildPlatform(center, radius, blockName) lays a square floor around [x, y, z]. Big boxes are filled in\n// parts of 7 x 7 x 7, as … [truncated]
+       uses: ["whenWorldLoaded"],
+       helpers: [{
+         name: "fillBox",
+         category: "building",
+         signature: "fillBox(corner1, corner2, blockName)",
+         about: 'Fills the box between two corners [x, y, z] with a block ("Air" clears it), however big.',
+         example: 'fillBox([0, 0, 0], [20, 0, 20], "Red Wool")'
+       }, {
+         name: "buildPlatform",
+         category: "building",
+         signature: "buildPlatform(center, radius, blockName)",
+         about: "Lays a square floor of a block around [x, y, z], radius blocks out each way.",
+         example: 'buildPlatform([0, 50, 0], 10, "Glass")'
+       }]
```

#### 513. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16214-L16217` → after: `L13506-L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13506-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13506-L13514) · [Before (L16214-L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16214-L16217)

```diff
-       key: "jumpBoost",
-       kind: "number",
-       value: "1.5",
-       about: "how high players jump: 1 is normal, 1.5 higher, 2 super high"
+       group: "worldReady",
+       code: '// Ready-made world loading: whenWorldLoaded(position, fn) runs fn once the blocks at [x, y, z] have loaded, the first\n// time it can: blocks can\'t be read or built until then (at the start the world may not be loaded yet). The list is\n// a var made on first use,  … [truncated]
+       helpers: [{
+         name: "whenWorldLoaded",
+         category: "building",
+         signature: "whenWorldLoaded(position, fn)",
+         about: "Runs fn once the blocks at [x, y, z] have loaded. Build or read blocks at the start of a game inside it: before then nothing can be built.",
+         example: 'whenWorldLoaded([0, 50, 0], () => buildPlatform([0, 50, 0], 10, "Glass"))'
+       }]
```

#### 514. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16219-L16222` → after: `L13516-L13536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13516-L13536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13516-L13536) · [Before (L16219-L16222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16219-L16222)

```diff
-       key: "speedBoost",
-       kind: "number",
-       value: "1.3",
-       about: "how fast players run: 1 is normal, 2 twice as fast"
+       group: "saved",
+       code: "// Ready-made saved values: getSaved(playerId, key, fallback) reads a number or text kept after the player leaves\n// (fallback if never saved), setSaved(playerId, key, value) keeps one, and addSaved(playerId, key, amount) adds to a\n// saved number and returns the n … [truncated]
+       helpers: [{
+         name: "getSaved",
+         category: "economy",
+         signature: "getSaved(playerId, key, fallback)",
+         about: "A number or text saved for a player, kept after they leave; fallback if nothing was saved.",
+         example: 'const wins = getSaved(playerId, "wins", 0)'
+       }, {
+         name: "setSaved",
+         category: "economy",
+         signature: "setSaved(playerId, key, value)",
+         about: "Saves a number or text for a player, kept after they leave.",
+         example: 'setSaved(playerId, "level", 3)'
+       }, {
+         name: "addSaved",
+ ... (5 more added lines; see GitHub link above)
```

#### 515. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16224-L16227` → after: `L13538-L13546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13538-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13538-L13546) · [Before (L16224-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16224-L16227)

```diff
-       key: "lowGravity",
-       kind: "number",
-       value: "1",
-       about: "how hard gravity pulls: 1 is normal, 0.4 is like the moon (floaty jumps and slow falls)"
+       group: "health",
+       code: '// Ready-made health: healFully(playerId) gives a player full health.\nfunction healFully(playerId) {\n\tapi.setHealth(playerId, api.getClientOption(playerId, "maxHealth"))\n}',
+       helpers: [{
+         name: "healFully",
+         category: "players",
+         signature: "healFully(playerId)",
+         about: "Gives a player full health.",
+         example: "healFully(playerId)"
+       }]
```

#### 516. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16229-L16232` → after: `L13548-L13556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13548-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13548-L13556) · [Before (L16229-L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16229-L16232)

```diff
-       key: "maxHealth",
-       kind: "number",
-       value: "100",
-       about: "how much health each player has (100 is normal, 200 is double)"
+       group: "commands",
+       code: '// Ready-made commands: addCommand(name, fn) makes /name a chat command; fn(playerId, args) gets the words typed after\n// it as a list. Commands it doesn\'t know are left to your own playerCommand, then the game\'s own (/spawn), so it\n// returns nothing for them: a … [truncated]
+       helpers: [{
+         name: "addCommand",
+         category: "players",
+         signature: "addCommand(name, fn)",
+         about: "Makes /name a chat command: when a player types it, fn(playerId, args) runs, args being the words typed after it as a list. Several commands can be added, from anywhere, even the top of the file; ones it doesn't know go to your own playerCommand, then the game's o … [truncated]
+         example: 'addCommand("spawn", (playerId, args) => api.setPosition(playerId, 0, 10, 0))'
+       }]
```

#### 517. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16234-L16237` → after: `L13558-L13573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13558-L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13558-L13573) · [Before (L16234-L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16234-L16237)

```diff
-       key: "noFallDamage",
-       kind: "boolean",
-       value: "false",
-       about: "true: players never take damage from falling"
+       group: "areas",
+       code: '// Ready-made areas: protectArea(corner1, corner2) stops everyone breaking or placing blocks in the box between two\n// corners [x, y, z], and noPvpZone(corner1, corner2) stops players hurting each other in one.\nvar protectedAreas\nvar noPvpAreas\n\nfunction protect … [truncated]
+       uses: ["isInBox"],
+       helpers: [{
+         name: "protectArea",
+         category: "building",
+         signature: "protectArea(corner1, corner2)",
+         about: "Stops every player, those who join later too, breaking or placing blocks in the box between two corners [x, y, z]. Can be called at the top of the file. Returns nothing.",
+         example: "protectArea([-10, 0, -10], [10, 20, 10])"
+       }, {
+         name: "noPvpZone",
+         category: "pvp",
+         signature: "noPvpZone(corner1, corner2)",
+         about: "Makes the box between two corners [x, y, z] a safe zone: a player inside it can't hurt or be hurt by other players. Can be called at the top of the file. Returns nothing.",
+         example: "noPvpZone([-5, 0, -5], [5, 10, 5])"
+       }]
```

#### 518. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16239-L16242` → after: `L13575-L13584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13575-L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13575-L13584) · [Before (L16239-L16242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16239-L16242)

```diff
-       key: "alwaysNight",
-       kind: "boolean",
-       value: "false",
-       about: "true: the world is dark and blue like night for every player"
+       group: "decay",
+       code: '// Ready-made disappearing blocks: removeBlockLater(position, seconds, restoreAfterSeconds) turns the block at\n// [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds later (0: never).\nvar blocksToRemove\n\nfunction removeBlockLater(position, … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "removeBlockLater",
+         category: "building",
+         signature: "removeBlockLater(position, seconds, restoreAfterSeconds)",
+         about: "Turns the block at [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds after that (0: never), e.g. floors that fall away under players. Does nothing if that block is already waiting to go, so calling it from onBlockStand every tick is fine. … [truncated]
+         example: "removeBlockLater([x, y, z], 0.5, 5)"
+       }]
```

#### 519. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16244-L16247` → after: `L13586-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13586-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13586-L13600) · [Before (L16244-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16244-L16247)

```diff
-       key: "canFly",
-       kind: "boolean",
-       value: "false",
-       about: "true: every player can fly from the moment they join"
+       group: "abilities",
+       code: '// Ready-made abilities: setAbility(playerId, ability, value) changes how a player moves or how much health they have\n// (doubleJump, maxHealth, speed, jump, fallDamage), and applyBoost(playerId, effect, seconds, level) gives an effect\n// like "Speed" or "Jump Boos … [truncated]
+       helpers: [{
+         name: "setAbility",
+         category: "players",
+         signature: "setAbility(playerId, ability, value)",
+         about: 'Changes a player until they leave. ability is "doubleJump" (true, or how many jumps in the air), "maxHealth" (a number; their health is filled to it), "speed" (1 normal, 2 twice as fast), "jump" (1 normal, 1.5 higher), "fallDamage" (true or false), "gravity" (1 no … [truncated]
+         example: 'setAbility(playerId, "doubleJump", true)'
+       }, {
+         name: "applyBoost",
+         category: "players",
+         signature: "applyBoost(playerId, effect, seconds, level)",
+         about: 'Gives a player an effect for some seconds, shown as an icon: "Speed", "Jump Boost", "Damage", "Damage Reduction", "Health Regen", "Invisible", "Slowness", "Double Jump" and more. level is optional (1 is normal, higher is stronger). Returns nothing.',
+         example: 'applyBoost(playerId, "Speed", 10, 2)'
+       }]
```

#### 520. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16249-L16272` → after: `L13602-L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13602-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13602-L13617) · [Before (L16249-L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16249-L16272)

```diff
-       key: "flyCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: a player can type /fly to switch their own flying on or off"
-     }],
-     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
-     changeable: [{
-       name: "giveAbilities",
-       about: "which abilities a player gets and how strong: the setAbility and client option lines"
-     }],
-     setup: "Nothing to build."
-   }, {
-     name: "serverBasics",
-     kind: "feature",
-     title: "Server basics",
-     category: "players",
- ... (8 more removed lines; see GitHub link above)
+       group: "loot",
+       code: '// Ready-made loot chests: fillChest(position, lootTable) empties the chest at [x, y, z] and puts in each [item, min,\n// max] of the table, a random amount from min to max; refillChestsEvery(seconds, positions, lootTable) fills chests\n// now and again every few sec … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "fillChest",
+         category: "survival",
+         signature: "fillChest(position, lootTable)",
+         about: "Empties the chest at [x, y, z] (placing a Chest there if there is none), then puts in each [item, min, max] of lootTable, a random amount from min to max. Returns true, or false when that part of the world isn't loaded yet: it is then filled once it is.",
+         example: 'fillChest([10, 5, 10], [["Bread", 2, 5], ["Iron Sword", 0, 1], ["Arrow", 5, 15]])'
+       }, {
+         name: "refillChestsEvery",
+         category: "survival",
+         signature: "refillChestsEvery(seconds, positions, lootTable)",
+         about: "Fills every chest in positions (a list of [x, y, z]) with fillChest now, then again every few seconds. Can be called at the top of the file. Returns an id for cancelTimer.",
+         example: 'refillChestsEvery(60, [[10, 5, 10], [-10, 5, -10]], [["Bread", 2, 5], ["Iron Sword", 0, 1]])'
+       }]
```

#### 521. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16274-L16277` → after: `L13619-L13628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13619-L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13619-L13628) · [Before (L16274-L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16274-L16277)

```diff
-       key: "welcomeMessage",
-       kind: "string",
-       value: '"Welcome to the server! Have fun!"',
-       about: "the message a player gets when they join"
+       group: "votes",
+       code: '// Ready-made votes: startVote(options, seconds, onDone) asks everyone to vote with /vote and a number or name, then\n// tells everyone the winner and runs onDone(winner). A tie is picked at random from the tied options.\nvar currentVote\n\nfunction startVote(options … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startVote",
+         category: "rounds",
+         signature: "startVote(options, seconds, onDone)",
+         about: "Tells everyone the options and lets them vote for some seconds with /vote and a number or name (a new vote replaces one still running). Then it tells everyone the winner (a tie or no votes picks at random) and runs onDone(winner), winner being the option's text. R … [truncated]
+         example: 'startVote(["Desert", "Snow", "Jungle"], 20, (winner) => announce(winner + " map next!"))'
+       }]
```

#### 522. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16279-L16282` → after: `L13630-L13650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13630-L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13630-L13650) · [Before (L16279-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16279-L16282)

```diff
-       key: "rules",
-       kind: "list",
-       value: '["Be kind to everyone", "No griefing other people\'s builds", "No spamming the chat"]',
-       about: "the rules, one text each, shown when a player joins and with /rules ([] for none)"
+       group: "items",
+       code: '// Ready-made items: whenItemUsed(itemName, fn, cooldownSeconds) runs fn(playerId, x, y, z, targetId) when a player\n// clicks or taps holding that item; x, y, z is the block they aim at (undefined if none) and targetId the player or\n// mob they clicked (null if non … [truncated]
+       helpers: [{
+         name: "whenItemUsed",
+         category: "players",
+         signature: "whenItemUsed(itemName, fn, cooldownSeconds)",
+         about: "Runs fn(playerId, x, y, z, targetId) each time a player clicks or taps while holding that item: x, y, z is the block they aim at (undefined if none), targetId the player or mob they clicked (null if none). cooldownSeconds is optional (0.25 if left out): how long b … [truncated]
+         example: 'whenItemUsed("Gold Bar", (playerId) => api.applyEffect(playerId, "Speed", 5000, { inbuiltLevel: 1 }))'
+       }, {
+         name: "dropItem",
+         category: "world",
+         signature: "dropItem(position, itemName, amount)",
+         about: "Drops amount of an item at [x, y, z] (or at a player, given their id) for players to pick up. Returns the drop's id, or null when the world has too many drops.",
+         example: 'dropItem(api.getPosition(playerId), "Diamond", 3)'
+       }, {
+         name: "itemRain",
+ ... (5 more added lines; see GitHub link above)
```

#### 523. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16284-L16287` → after: `L13652-L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13652-L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13652-L13672) · [Before (L16284-L16287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16284-L16287)

```diff
-       key: "spawnPosition",
-       kind: "position",
-       value: "[0, 10, 0]",
-       about: "where /spawn sends players, and the middle of spawn protection"
+       group: "projectiles",
+       code: '// Ready-made projectiles: shootProjectile(playerId, options) shoots a real projectile from a player\'s eyes the way they\n// look; options (each optional) are item (any throwable: "Arrow", "Snowball", "Fireball"...), speed and gravity (1 is\n// normal), damage (what … [truncated]
+       helpers: [{
+         name: "shootProjectile",
+         category: "pvp",
+         signature: "shootProjectile(playerId, options)",
+         about: 'Shoots a real projectile from the player\'s eyes where they look. options (all optional): item (a throwable: "Arrow" (default), "Snowball", "Fireball", "Iceball"...), speed and gravity (1 normal, 2 twice as much, 0 gravity flies straight), damage (what a hit does  … [truncated]
+         example: 'shootProjectile(playerId, { item: "Fireball", speed: 2, damage: 20 })'
+       }, {
+         name: "pullTowards",
+         category: "players",
+         signature: "pullTowards(playerId, position, strength)",
+         about: "Flings a player towards [x, y, z] (or towards another player or mob, given their id), strength being the speed (20 if left out), with no fall damage when they land, e.g. for a grappling hook or a launch pad. Returns nothing.",
+         example: "pullTowards(playerId, [10, 20, 10], 25)"
+       }, {
+         name: "aimedBlock",
+ ... (5 more added lines; see GitHub link above)
```

#### 524. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16289-L16292` → after: `L13674-L13683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13674-L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13674-L13683) · [Before (L16289-L16292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16289-L16292)

```diff
-       key: "allowTpa",
-       kind: "boolean",
-       value: "true",
-       about: "true: /tpa <name> asks to teleport to a player, who says yes with /tpaccept"
+       group: "fall",
+       code: "// Ready-made falling: whenFallBelow(y, onFall) calls onFall(playerId) when a player's height drops below y, once: again\n// only after they have been back above y. One timer checks everyone a few times a second, however many whenFallBelow\n// there are. The list is  … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "whenFallBelow",
+         category: "players",
+         signature: "whenFallBelow(y, onFall)",
+         about: "Runs onFall(playerId) when a player's height drops below y (they fell off the map or into the void): once, and again only after they were back above y, e.g. after you teleported them. Players who join below y count too. It checks a few times a second, so it is che … [truncated]
+         example: "whenFallBelow(0, (playerId) => api.setPosition(playerId, 0, 10, 0))"
+       }]
```

#### 525. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16294-L16297` → after: `L13685-L13694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13685-L13694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13685-L13694) · [Before (L16294-L16297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16294-L16297)

```diff
-       key: "adminCommands",
-       kind: "boolean",
-       value: "true",
-       about: "true: admins get /kick, /tp, /tphere and /announce"
+       group: "enterBox",
+       code: "// Ready-made zones: whenEnterBox(corner1, corner2, onEnter, onLeave) calls onEnter(playerId) when a player comes into\n// the box between two corners, and onLeave(playerId) (if given) when they go out of it. One timer checks everyone a few\n// times a second, howeve … [truncated]
+       uses: ["repeatEvery", "isInBox"],
+       helpers: [{
+         name: "whenEnterBox",
+         category: "world",
+         signature: "whenEnterBox(corner1, corner2, onEnter, onLeave)",
+         about: "Runs onEnter(playerId) when a player comes into the box between two corners, and onLeave(playerId) (optional) when they go out of it: for zones, teleporter pads, AFK zones, shop or safe areas, a finish line. Not called for a player leaving the game. It checks a fe … [truncated]
+         example: "whenEnterBox([10, 0, 10], [12, 3, 12], (playerId) => api.setPosition(playerId, 100, 20, 100))"
+       }]
```

#### 526. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16299-L16302` → after: `L13696-L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13696-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13696-L13704) · [Before (L16299-L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16299-L16302)

```diff
-       key: "friendsOnly",
-       kind: "list",
-       value: "[]",
-       about: "names allowed in; anyone else is kicked when they join ([]: everyone can join)"
+       group: "findPlayer",
+       code: '// Ready-made findPlayer(nameStart): the id of the player whose name is, or else starts with, the text (capitals don\'t\n// matter, a leading @ is ignored), or null if nobody\'s does. For commands like /tp name.\nfunction findPlayer(nameStart) {\n\tlet wanted = Strin … [truncated]
+       helpers: [{
+         name: "findPlayer",
+         category: "players",
+         signature: "findPlayer(nameStart)",
+         about: "The id of the player whose name is, or else starts with, the text (capitals don't matter, a leading @ is ignored), or null if there is none, so always check for null. For commands like /tp name and /give name.",
+         example: 'addCommand("tp", (playerId, args) => { const friend = findPlayer(args[0]); if (friend) api.setPosition(playerId, ...api.getPosition(friend)) })'
+       }]
```

#### 527. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16304-L16307` → after: `L13706-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13706-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13706-L13721) · [Before (L16304-L16307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16304-L16307)

```diff
-       key: "spawnProtectRadius",
-       kind: "number",
-       value: "10",
-       about: "blocks around spawnPosition that only admins can break or place (0: none)"
+       group: "randomEvents",
+       code: '// Ready-made random events: randomEvents(everySeconds, events) picks one of the events every few seconds (never the one\n// just before) and announces it. An event is { name, start, end, seconds }: start() runs when it begins, end() (if any)\n// when it is over, sec … [truncated]
+       uses: ["repeatEvery", "runLater", "announce"],
+       helpers: [{
+         name: "randomEvents",
+         category: "world",
+         signature: "randomEvents(everySeconds, events)",
+         about: 'Every few seconds picks one of the events (not the one just before), announces "Event: name!" and runs it. events is a list of { name, start, end, seconds }: start() runs when it begins; end() (optional) when it is over; seconds (optional) is how long it lasts, 30 … [truncated]
+         example: 'randomEvents(120, [{ name: "Double coins", seconds: 60, start: () => setCoinMultiplier(2), end: () => setCoinMultiplier(1) }, { name: "Meteor shower", start: () => itemRain(["Diamond"], 20, [0, 10, 0], 10) }, { name: "Low gravity", seconds: 30, start: () => { fo … [truncated]
+       }, {
+         name: "isEventOn",
+         category: "world",
+         signature: "isEventOn(name)",
+         about: "Whether the random event with that name (capitals don't matter) is on now; isEventOn() with no name says whether any is. Use it in your own code, e.g. in onPlayerJoin to give a player who joins during \"Low gravity\" its low gravity. An event that calls setCoinMul … [truncated]
+         example: 'if (isEventOn("Low gravity")) setAbility(playerId, "gravity", true)'
+       }]
```

#### 528. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16309-L16312` → after: `L13723-L13738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13723-L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13723-L13738) · [Before (L16309-L16312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16309-L16312)

```diff
-       key: "killFeed",
-       kind: "boolean",
-       value: "false",
-       about: 'true: everyone is told who killed who, e.g. "Alice killed Bob", and when a player dies'
+       group: "leaderboard",
+       code: '// Ready-made leaderboard: showLeaderboard(title, getValue, count) shows the top players on everyone\'s sidebar, best\n// first, and a line for the player themselves if they are further down; getValue(playerId) gives a number. It updates\n// by itself every second, b … [truncated]
+       uses: ["setSidebar", "repeatEvery", "runLater"],
+       helpers: [{
+         name: "showLeaderboard",
+         category: "screen",
+         signature: "showLeaderboard(title, getValue, count)",
+         about: 'Shows the top count players (5 if left out, at most 10) for getValue(playerId), a number, best first, on everyone\'s sidebar under title, with a line "You: #7 ..." for a player further down. It keeps itself up to date every second and sits beside your other setSid … [truncated]
+         example: 'showLeaderboard("Top coins", (playerId) => getCoins(playerId), 5)'
+       }, {
+         name: "hideLeaderboard",
+         category: "screen",
+         signature: "hideLeaderboard(title)",
+         about: "Takes a leaderboard made with showLeaderboard off everyone's sidebar and stops updating it.",
+         example: 'hideLeaderboard("Top coins")'
+       }]
```

#### 529. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16314-L16317` → after: `L13740-L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13740-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13740-L13749) · [Before (L16314-L16317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16314-L16317)

```diff
-       key: "pvp",
-       kind: "string",
-       value: '"on"',
-       about: '"on": players can hurt each other; "off": they can\'t, anywhere'
+       group: "selling",
+       code: '// Ready-made selling: sellItems(playerId, prices) takes every one of each item in prices from the player\'s inventory and\n// gives coins for it, returning the coins earned (0 if they had none to sell). prices is { "Wheat": 5 } or [["Wheat", 5]],\n// coins for each  … [truncated]
+       uses: ["addCoins"],
+       helpers: [{
+         name: "sellItems",
+         category: "economy",
+         signature: "sellItems(playerId, prices)",
+         about: 'Takes every one of each item in prices from the player\'s inventory and gives coins (addCoins) for them: prices is { "Wheat": 5, "Carrot": 3 } or [["Wheat", 5]], the coins for each item. Returns the coins earned, 0 if they had nothing to sell, so tell the player.' … [truncated]
+         example: 'const earned = sellItems(playerId, { Wheat: 5, Carrot: 3 }); api.sendMessage(playerId, "Sold for " + earned + " coins")'
+       }]
```

#### 530. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16319-L16322` → after: `L13751-L16046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L13751-L16046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L13751-L16046) · [Before (L16319-L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16319-L16322)

```diff
-       key: "respawnProtectSeconds",
-       kind: "number",
-       value: "0",
-       about: "seconds after respawning that other players can't hurt a player; Bloxd already gives 5, so use more (0: just those 5)"
+       group: "lava",
+       code: '// Ready-made rising lava: risingLava(corner1, corner2, everySeconds, block) fills the box between two corners [x, y, z]\n// one layer at a time from its lowest y, a new layer every few seconds (the first after the first few seconds), with\n// Lava unless another blo … [truncated]
+       uses: ["repeatEvery", "cancelTimer", "fillBox", "whenWorldLoaded"],
+       helpers: [{
+         name: "risingLava",
+         category: "world",
+         signature: "risingLava(corner1, corner2, everySeconds, block)",
+         about: 'Fills the box between two corners [x, y, z] one layer at a time from its lowest y, a new layer every everySeconds (the first one after the first everySeconds), with block ("Lava" if left out): rising lava, a flood. It only fills empty spots, so a parkour or buildi … [truncated]
+         example: "const lava = risingLava([0, 10, 0], [30, 40, 30], 8)"
+       }, {
+         name: "stopLava",
+         category: "world",
+         signature: "stopLava(handle, clear)",
+         about: "Stops a risingLava (the handle it returned). With clear true it also takes away the blocks it placed, and only those, e.g. for the next round. Returns nothing.",
+         example: "stopLava(lava, true)"
+       }]
+ ... (2280 more added lines; see GitHub link above)
```

#### 531. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16324-L16327` → after: `L16048-L16305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16048-L16305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16048-L16305) · [Before (L16324-L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16324-L16327)

```diff
-       key: "noHostileMobs",
-       kind: "boolean",
-       value: "false",
-       about: "true: mobs that attack on sight don't spawn by themselves (mobs the code spawns still do)"
+       name: "progression",
+       kind: "feature",
+       title: "XP and levels",
+       category: "players",
+       summary: "Players earn XP (and coins for mobs) for kills, mobs, mining and time played, level up (each level needs more XP) and get a rank like [Pro] before their name in chat; /stats shows level, XP, kills and deaths",
+       keywords: ["xp", "exp", "experience", "level up", "levelup", "leveling", "levelling", "lvl", "progression", "rank", "ranks", "ranked", "rank up", "rankup", "chat tag", "chat tags", "tag in chat", "rank tag", "prefix", "bronze silver gold", "stats", "statistics", "kills and  … [truncated]
+       howItPlays: "Players get XP: xpPerKill for beating a player, xpPerMobKill for a mob (and coinsPerMobKill coins on top), xpPerBlockBroken for each block they break and xpPerMinutePlayed each minute. Level 1 needs levelXpBase XP to level up, and each level after needs levelXp … [truncated]
+       settings: [{
+         key: "xpPerKill",
+         kind: "number",
+         value: "20",
+         about: "XP for beating another player (0: none)"
+       }, {
+         key: "xpPerMobKill",
+         kind: "number",
+         value: "10",
+ ... (242 more added lines; see GitHub link above)
```

#### 532. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16329-L16337` → after: `L16307-L16438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16307-L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16307-L16438) · [Before (L16329-L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16329-L16337)

```diff
-       key: "payCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: /pay <name> <amount> gives some of a player's coins to another player (coins another prefab or addCoins gives; a world without coins says so)"
-     }],
-     code: '// Server basics: a welcome message and the rules when a player joins, /rules, /spawn, /tpa to visit a friend, admin\n// commands (/kick, /tp, /tphere, /announce) for the names in admins, a friends-only list, and spawn protection.\nconst tpaRequests = {}\n// When each  … [truncated]
-     changeable: [{
-       name: "isAdmin",
-       about: "who counts as an admin, e.g. also players with a saved VIP value"
+       name: "kitSelector",
+       kind: "feature",
+       title: "Kit selector",
+       category: "players",
+       summary: "Players pick a kit (Archer, Tank, Mage...) with /kit <name>, /kits lists them, and they get it when they join and each time they respawn, armour put on. Kits can cost coins or need a level to unlock, and a wait between picks can be set",
+       keywords: ["battlegrounds", "kit selector", "kitselector", "kit select", "select kit", "choose kit", "choose a kit", "pick kit", "pick a kit", "kits", "kit", "classes", "class", "clases", "roles", "loadout", "loadouts", "archer", "tank", "mage", "wizard", "warrior", "kit pv … [truncated]
+       howItPlays: "Each kit in kits is a name and its items. /kits lists them; /kit Tank picks one (by name or number). Every player starts with defaultKit and gets their kit when they join and each time they respawn, armour in it put on them, replacing what they had. With change … [truncated]
+       settings: [{
+         key: "kits",
+         kind: "list",
+         names: "item",
+         value: '[["Archer", [["Iron Bow", 1], ["Arrow", 32], ["Stone Sword", 1], ["Bread", 5]]], ["Tank", [["Iron Sword", 1], ["Diamond Chestplate", 1], ["Diamond Leggings", 1], ["Iron Helmet", 1], ["Bread", 5]]], ["Mage", [["Stone Sword", 1], ["Splash Instant Damage Potion", 4], … [truncated]
+         about: 'the kits, each [kit name, [[item, amount], ...]]; armour in a kit is put on. A kit can end with what unlocks it: { cost: 100 } coins to buy it once, { level: 5 } a level to reach (from the XP and levels prefab), or both: ["Tank", [["Iron Sword", 1]], { cost: 100,  … [truncated]
+       }, {
+         key: "defaultKit",
+         kind: "string",
+ ... (116 more added lines; see GitHub link above)
```

#### 533. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16339-L16382` → after: `L16440-L16714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16440-L16714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16440-L16714) · [Before (L16339-L16382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16339-L16382)

```diff
-       name: "adminCommand",
-       about: "the admin commands and what each does: add /heal, /give or /fly"
-     }],
-     setup: "Put your own Bloxd name in admins to get the admin commands, and set spawnPosition to where players should start."
-   }];
-   var mD = aD(55793),
-     kD = aD(55714),
-     TD = aD(55606),
-     vD = aD.n(TD);
- 
-   function nD(DD) {
-     const {
-       file: ED,
-       hasErrors: aD
-     } = (0, kD.l)(`(${DD})`), cD = ED.statements[0];
-     if (aD || 1 !== ED.statements.length || !cD || !vD().isExpressionStatement(cD)) return null;
- ... (28 more removed lines; see GitHub link above)
+       name: "luckyBlocks",
+       kind: "feature",
+       title: "Lucky blocks",
+       category: "world",
+       summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
+       keywords: ["mystery box", "lucky", "lucky block", "lucky blocks", "luckyblock", "luck", "luky", "surprise", "mystery block", "loot", "chance", "gamble", "prize"],
+       howItPlays: "Breaking a luckyBlock gives one random reward, every one equally likely: one of rewardItems, rewardCoins coins, one of rewardMobs appearing on the spot, or one of rewardEffects for effectSeconds. The player is told what they got. The block drops nothing else.",
+       settings: [{
+         key: "luckyBlock",
+         kind: "block",
+         value: '"Lucky Block"',
+         about: "breaking this block gives a random reward"
+       }, {
+         key: "rewardItems",
+         kind: "list",
+         names: "item",
+ ... (259 more added lines; see GitHub link above)
```

#### 534. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16391-L16406` → after: `L16723-L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16723-L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16723-L16754) · [Before (L16391-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16391-L16406)

```diff
-     }(ED.startsWith("{") ? ED : `{${ED}}`);
-     if (aD) return aD;
-     const cD = [];
-     let mD = null,
-       kD = 0;
-     const TD = ED.startsWith("{") ? ED.replace(/^\{/, "").replace(/\}\s*$/, "") : ED;
-     for (const vD of TD.split("\n")) {
-       var sD, ID, uD, SD;
-       const DD = /\/\//.exec(vD.replace(yD, (DD => " ".repeat(DD.length)))),
-         ED = (DD ? vD.slice(0, DD.index) : vD).trim();
-       if ("" === ED) continue;
-       if (mD && kD > 0) mD[1] += `\n${ED}`;
-       else {
-         const DD = /^["']?([A-Za-z_$][\w$]*)["']?\s*[:=]\s*(.*)$/.exec(ED.replace(/^[-*\u2022]\s*/, ""));
-         if (!DD) continue;
-         mD = [DD[1], DD[2]], cD.push(mD)
+     }
+     const MU = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
+ 
+     function KU(UU) {
+       const pU = UU.trim();
+       if ("" === pU) return [];
+       if (pU.startsWith("{")) try {
+         const UU = JSON.parse(pU);
+         if (UU && "object" === typeof UU && !Array.isArray(UU)) return Object.entries(UU).map((UU => {
+           let [pU, aU] = UU;
+           return [pU, JSON.stringify(aU)]
+         }))
+       } catch {}
+       const aU = nU(pU.startsWith("{") ? pU : `{${pU}}`);
+       if (aU) return aU;
+       const EU = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 535. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16408-L16409` → after: `L16756-L16759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16756-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16756-L16759) · [Before (L16408-L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16408-L16409)

```diff
-       const aD = ED.replace(yD, "");
-       kD = Math.max(0, kD + (null !== (sD = null === (ID = aD.match(/[[{(]/g)) || void 0 === ID ? void 0 : ID.length) && void 0 !== sD ? sD : 0) - (null !== (uD = null === (SD = aD.match(/[\]})]/g)) || void 0 === SD ? void 0 : SD.length) && void 0 !== uD ? uD : 0))
+       return EU.map((UU => {
+         let [pU, aU] = UU;
+         return [pU, aU.trim().replace(/[,;]\s*$/, "")]
+       }))
```

#### 536. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16411-L16439` → after: `L16761-L16804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16761-L16804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16761-L16804) · [Before (L16411-L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16411-L16439)

```diff
-     return cD.map((DD => {
-       let [ED, aD] = DD;
-       return [ED, aD.trim().replace(/[,;]\s*$/, "")]
-     }))
-   }
- 
-   function CD(DD, ED, aD) {
-     const cD = "string" === DD.kind || "block" === DD.kind || "item" === DD.kind || "mob" === DD.kind;
-     let mD = nD(ED),
-       kD = ED;
-     var TD;
-     if (mD && sD(mD) || !cD || (TD = ED, kD = JSON.stringify(TD.replace(/^["'`]|["'`]$/g, "")), mD = nD(kD)), !mD || !sD(mD)) return {
-       problem: `${DD.key} must be a plain value like ${DD.value}, not ${ED}`
-     };
-     if ("number" === DD.kind && !ID(mD)) return {
-       problem: `${DD.key} must be a number, like ${DD.value}`
- ... (13 more removed lines; see GitHub link above)
+ 
+     function VU(UU, pU, aU) {
+       const EU = "string" === UU.kind || "block" === UU.kind || "item" === UU.kind || "mob" === UU.kind;
+       let cU = sU(pU),
+         XU = pU;
+       var dU;
+       if (cU && hU(cU) || !EU || (dU = pU, XU = JSON.stringify(dU.replace(/^["'`]|["'`]$/g, "")), cU = sU(XU)), !cU || !hU(cU)) return {
+         problem: `${UU.key} must be a plain value like ${UU.value}, not ${pU}`
+       };
+       if ("number" === UU.kind && !DU(cU)) return {
+         problem: `${UU.key} must be a number, like ${UU.value}`
+       };
+       if ("boolean" === UU.kind && cU.kind !== HU().SyntaxKind.TrueKeyword && cU.kind !== HU().SyntaxKind.FalseKeyword) return {
+         problem: `${UU.key} must be true or false`
+       };
+       if ("position" === UU.kind && !vU(cU) && (cU.kind !== HU().SyntaxKind.NullKeyword || "null" !== UU.value)) return {
+ ... (28 more added lines; see GitHub link above)
```

#### 537. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16465` → after: `L16830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16830) · [Before (L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16465)

```diff
-             TD = kD ? SD.get(null !== (ED = uD(kD.initializer)) && void 0 !== ED ? ED : "") : void 0;
+             dU = XU ? nU.get(null !== (pU = AU(XU.initializer)) && void 0 !== pU ? pU : "") : void 0;
```

#### 538. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16474` → after: `L16839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16839) · [Before (L16474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16474)

```diff
-         const DD = null !== (FD = uD(vD)) && void 0 !== FD ? FD : "",
+         const UU = null !== (KU = AU(HU)) && void 0 !== KU ? KU : "",
```

#### 539. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16478-L16480` → after: `L16843-L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16843-L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16843-L16845) · [Before (L16478-L16480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16478-L16480)

```diff
-           const ED = mD.named ? `item: ${JSON.stringify(mD.item)}` : `item: ${JSON.stringify(mD.item)}, name: ${JSON.stringify(DD)}`;
-           ID.unshift(`"${DD}" isn't an item, so it is a ${mD.item}${mD.named?"":` named "${DD}"`}`), sD = `${sD.slice(0,mD.property.getStart()-nD)}${ED}${sD.slice(mD.property.getEnd()-nD)}`
-         } else null === ED ? yD.unshift(`"${DD}"`) : ED !== DD && (ID.unshift(`"${DD}" is "${ED}"`), sD = `${sD.slice(0,vD.getStart()-nD)}${JSON.stringify(ED)}${sD.slice(vD.getEnd()-nD)}`)
+           const pU = cU.named ? `item: ${JSON.stringify(cU.item)}` : `item: ${JSON.stringify(cU.item)}, name: ${JSON.stringify(UU)}`;
+           DU.unshift(`"${UU}" isn't an item, so it is a ${cU.item}${cU.named?"":` named "${UU}"`}`), hU = `${hU.slice(0,cU.property.getStart()-sU)}${pU}${hU.slice(cU.property.getEnd()-sU)}`
+         } else null === pU ? vU.unshift(`"${UU}"`) : pU !== UU && (DU.unshift(`"${UU}" is "${pU}"`), hU = `${hU.slice(0,HU.getStart()-sU)}${JSON.stringify(pU)}${hU.slice(HU.getEnd()-sU)}`)
```

#### 540. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16482-L16485` → after: `L16847-L16849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16847-L16849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16847-L16849) · [Before (L16482-L16485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16482-L16485)

```diff
-       if (yD.length > 0) return {
-         problem: `${yD.join(", ")} ${1===yD.length?"item"===aD?"isn't an":"isn't a":"aren't"} ${aD} name${1===yD.length?"":"s"}, so ${DD.key} kept ${DD.value}`
-       };
-       return {
+       return vU.length > 0 ? {
+         problem: `${vU.join(", ")} ${1===vU.length?"item"===aU?"isn't an":"isn't a":"aren't"} ${aU} name${1===vU.length?"":"s"}, so ${UU.key} kept ${UU.value}`
+       } : {
```

#### 541. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16491-L16505` → after: `L16855-L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L16855-L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L16855-L17358) · [Before (L16491-L16505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16491-L16505)

```diff
-     }(DD, mD, DD.names, aD);
-     if (cD) {
-       const ED = uD(mD);
-       if (null === ED) return {
-         problem: `${DD.key} must be text in quotes, like ${DD.value}`
-       };
-       if (("block" === DD.kind || "item" === DD.kind || "mob" === DD.kind) && aD) {
-         const cD = aD(DD.kind, ED);
-         if (null === cD) return {
-           problem: `"${ED}" isn't ${"item"===DD.kind?"an":"a"} ${DD.kind} name, so ${DD.key} kept ${DD.value}`
-         };
-         if (cD !== ED) return {
-           value: JSON.stringify(cD),
-           fixed: `"${ED}" is "${cD}"`
-         }
+     }
+ 
+     function CU(UU, pU, aU) {
+       const EU = new Map,
+         cU = [],
+         XU = [],
+         dU = new Map(UU.settings.map((UU => [UU.key.toLowerCase(), UU])));
+       for (const [HU, sU] of KU(pU)) {
+         const pU = dU.get(HU.toLowerCase());
+         if (!pU) {
+           cU.push(`${UU.name} has no setting ${HU}`);
+           continue
+         }
+         if (/^CONFIG\.\w+$/.test(sU.trim())) continue;
+         const hU = VU(pU, sU, aU);
+         "problem" in hU ? cU.push(hU.problem) : (EU.set(pU.key, hU.value), hU.fixed && XU.push(hU.fixed))
+ ... (488 more added lines; see GitHub link above)
```

#### 542. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16508-L16529` → after: `L17361-L17371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17361-L17371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17361-L17371) · [Before (L16508-L16529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16508-L16529)

```diff
-     return {
-       value: mD.getText()
-     }
-   }
-   const FD = cD,
-     jD = new Map([
-       ["parkour", "parkour, obbies and races to a finish"],
-       ["pvp", "fighting other players: arenas, kills, last one standing"],
-       ["teams", "teams against each other"],
-       ["survival", "surviving mobs, zombies and waves"],
-       ["tag", "tag, infection, hide and seek: one side chases the other"],
-       ["economy", "coins, shops, upgrades and saved progress"],
-       ["rounds", "lobbies, countdowns and rounds that start and end"],
-       ["building", "building and changing blocks"],
-       ["world", "places, areas and random picks in the world"],
-       ["players", "players' items, health, scores and teleports"],
- ... (6 more removed lines; see GitHub link above)
+   },
+   55962: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU,
+       f: () => sU,
+       h: () => hU
+     });
+     const EU = 5,
+       cU = 90,
+       XU = /\b(?:game|minigame|tycoon|rpg|simulator|obby|shop|store|upgrades?|levels?|rounds?|teams?|quests?|leaderboards?|lobby|economy|inventory|bosse?s?|waves?|missions?)\b/gi,
+       dU = /,|\band\b|\bthen\b|\bplus\b|\bwith\b|\balso\b/gi;
```

#### 543. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16531-L16535` → after: `L17373-L17379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17373-L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17373-L17379) · [Before (L16531-L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16531-L16535)

```diff
-   function eD(DD) {
-     var ED;
-     const aD = VD(DD);
-     return null !== (ED = FD.find((DD => VD(DD.name) === aD || VD(DD.title) === aD))) && void 0 !== ED ? ED : null
-   }
+     function HU(UU) {
+       var pU, aU;
+       const EU = UU.trim().split(/\s+/).length,
+         cU = new Set((null !== (pU = UU.match(XU)) && void 0 !== pU ? pU : []).map((UU => UU.toLowerCase().replace(/s$/, "")))).size,
+         HU = (null !== (aU = UU.match(dU)) && void 0 !== aU ? aU : []).length;
+       return cU >= 2 && HU >= 2 || EU >= 30 && HU >= 3
+     }
```

#### 544. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16537-L16540` → after: `L17381-L17384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17381-L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17381-L17384) · [Before (L16537-L16540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16537-L16540)

```diff
-   function bD(DD) {
-     var ED;
-     return null !== (ED = mD.d.find((ED => ED.name === DD))) && void 0 !== ED ? ED : null
-   }
+     function sU(UU) {
+       const pU = UU.split(/\n|\|/).map((UU => UU.replace(/^\s*(?:[-*\u2022]|\d+[.)]|step\s*\d+[:.)]?)\s*/i, "").replace(/\s+/g, " ").trim())).filter((UU => "" !== UU)).slice(0, EU).map((UU => UU.length > cU ? `${UU.slice(0,cU-1).trimEnd()}\u2026` : UU));
+       return pU.length >= 2 ? pU : []
+     }
```

#### 545. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16542-L16549` → after: `L17386-L17429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17386-L17429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17386-L17429) · [Before (L16542-L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16542-L16549)

```diff
-   function WD(DD) {
-     let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-     const aD = function(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-       return 0 === DD.length ? "" : `const CONFIG = {\n${DD.map((DD=>{var aD;return`\t${DD.key}: ${null!==(aD=ED.get(DD.key))&&void 0!==aD?aD:DD.value}, // ${DD.about}`})).join("\n")}\n}`
-     }(DD.settings, ED);
-     return `${""===aD?"":`${aD}\n\n`}${DD.code.trim()}\n`
-   }
+     function hU(UU, pU) {
+       const aU = UU.map(((UU, aU) => `${aU+1}. ${UU}${aU<pU?" (built)":""}`)).join("\n");
+       return `Build step ${pU+1} of our plan now: ${UU[pU]}\nThe whole plan:\n${aU}\nBuild only step ${pU+1}, keeping what earlier steps built, so I can try it before the next.`
+     }
+   },
+   55904: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => lU,
+       d: () => BU,
+       h: () => PU,
+       j: () => xU,
+       m: () => WU,
+       q: () => VU,
+       t: () => FU,
+       u: () => RU,
+       w: () => rU
+ ... (28 more added lines; see GitHub link above)
```

#### 546. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16551-L16590` → after: `L17431-L17447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17431-L17447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17431-L17447) · [Before (L16551-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16551-L16590)

```diff
-   function wD(DD) {
-     const ED = [],
-       aD = new Set,
-       cD = DD => {
-         const mD = bD(DD);
-         if (mD && !aD.has(mD.group)) {
-           aD.add(mD.group);
-           for (const DD of null !== (kD = mD.uses) && void 0 !== kD ? kD : []) {
-             var kD;
-             cD(DD)
-           }
-           ED.push(mD)
-         }
-       };
-     for (const mD of DD) cD(mD);
-     return ED
- ... (24 more removed lines; see GitHub link above)
+     function TU(UU, pU, aU) {
+       const XU = UU.some((UU => "fetch_url" === UU.name)),
+         dU = {
+           view_file: `To see another of their files from the list, before you change it:\n${pU("view_file",{path:"shop.js"})}`,
+           view_world_code: `To see World Code, so you can change it yourself:\n${pU("view_world_code",{})}`,
+           view_chunk: `To see the blocks around the player (or give a position "x y z" for another chunk near them):\n${pU("view_chunk",{})}`,
+           view_game_state: `To see where the player is, their health, what they hold and carry, and the players and mobs near them:\n${pU("view_game_state",{})}`,
+           fetch_url: `To read the docs: ${EU.l} lists every docs page with its link. Read it, then the page you need (for a long page, the part that has it):\n${pU("fetch_url",{url:EU.l})}`,
+           get_docs: XU ? `Or, for a name you already know, read its docs in full, or list every api method, callback or client option by name (${sU.h}):\n${pU("get_docs",{name:"setClientOption"})}\n${pU("get_docs",{list:"callbacks"})}` : `To read the full docs of an api method, c … [truncated]
+           find_names: `To find the exact names of blocks, items or mobs:\n${pU("find_names",{words:"gold sword"})}`,
+           view_errors: `To see all the errors their world showed, not only the newest:\n${pU("view_errors",{})}`,
+           list_prefabs: `To see the prefabs for one kind of game, and the ready-made functions for it:\n${pU("list_prefabs",{category:"pvp"})}`,
+           view_prefab: `To see one prefab in full, every setting and the functions to replace to change it, before you use it:\n${pU("view_prefab",{name:"parkour"})}`
+         },
+         HU = UU.flatMap((UU => {
+           const pU = dU[UU.name];
+ ... (1 more added lines; see GitHub link above)
```

#### 547. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16592-L16600` → after: `L17449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17449) · [Before (L16592-L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16592-L16600)

```diff
-       let vD = !1;
-       for (const ED of wD(TD)) {
-         const nD = (0, kD.i)(aD, ED.code, {
-           owner: ED.group,
-           chainCallbacks: !0
-         });
-         nD && nD.text !== aD && (aD = nD.text, vD = !0, DD.has(ED.name) || cD.push(...mD.d.filter((DD => DD.group === ED.group && TD.includes(DD.name))).map((DD => DD.name))))
-       }
-       if (!vD) break
+       return 0 === HU.length ? aU ? "\nYou have looked things up as many times as you can: answer now with what you found." : "" : `\nIf you need to see something before you can answer well, look it up first: answer with only look-up calls, no other words and no code, and you are … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16602-L16604` → after: `L17451-L17537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17451-L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17451-L17537) · [Before (L16602-L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16602-L16604)

```diff
-     return {
-       text: aD,
-       added: [...new Set(cD)]
+     const fU = `You looked at World Code: its files are below, their paths starting ${XU.i}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${X … [truncated]
+ 
+     function WU(UU, pU, aU, EU) {
+       var cU, dU, sU, hU;
+       let {
+         hasWorldCodeFiles: vU,
+         hasLookedUp: AU,
+         movesToWorldCode: nU,
+         listedPrefabs: KU,
+         guidesToPrefabs: VU,
+         callStyle: bU = (0, HU.t)(aU),
+         fencesCalls: rU = !1,
+         entryPath: WU = "index.js"
+       } = EU;
+       const qU = pU ? XU.d : WU,
+         lU = pU ? `${XU.i}index.js` : qU,
+ ... (71 more added lines; see GitHub link above)
```

#### 549. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16608-L16611` → after: `L17540-L17542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17540-L17542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17540-L17542) · [Before (L16608-L16611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16608-L16611)

```diff
-   function tD(DD, ED, aD, cD) {
-     const mD = eD(ED);
-     return mD ? rD(DD, mD, aD, cD) : {
-       error: `There is no prefab called ${ED}. The prefabs are: ${FD.map((DD=>DD.name)).join(", ")}.`
+     function ZU(UU) {
+       var pU;
+       return null !== (pU = UU.prefabs) && void 0 !== pU ? pU : hU.c
```

#### 550. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16615-L16620` → after: `L17545-L17547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17545-L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17545-L17547) · [Before (L16615-L16620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16615-L16620)

```diff
-   function KD(DD, ED) {
-     const aD = [...(0, kD.z)(ED.code)].filter((DD => "CONFIG" !== DD && !(0, kD.h)(DD)));
-     if (0 === aD.length) return DD.includes(ED.code.trim().slice(0, 80));
-     const cD = (0, kD.x)(DD) ? (0, kD.z)(DD) : new Set;
-     return 2 * aD.filter((DD => cD.has(DD))).length >= aD.length
-   }
+     function xU(UU, pU) {
+       return "deepseek" === pU ? (0, HU.d)(!0 === UU.codeBlock) : (0, HU.p)(IU(UU))
+     }
```

#### 551. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16622-L16635` → after: `L17549-L17557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17549-L17557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17549-L17557) · [Before (L16622-L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16622-L16635)

```diff
-   function HD(DD) {
-     const ED = /^const CONFIG = \{\n([\s\S]*?)\n\}/m.exec(DD.code);
-     return ED ? ED[1].split("\n").flatMap((DD => {
-       const ED = /^\t(\w+): (.+?), \/\/ (.*)$/.exec(DD);
-       if (!ED) return [];
-       const [, aD, cD, mD] = ED;
-       return [{
-         key: aD,
-         kind: /^-?\d/.test(cD) ? "number" : "true" === cD || "false" === cD ? "boolean" : cD.startsWith("[") ? "list" : "string",
-         value: cD,
-         about: mD
-       }]
-     })) : []
-   }
+     function zU(UU, pU) {
+       var aU, EU;
+       const cU = IU(UU),
+         XU = !0 === cU.canLookUp,
+         dU = (null !== (aU = null === (EU = UU.lookups) || void 0 === EU ? void 0 : EU.length) && void 0 !== aU ? aU : 0) > 0,
+         HU = !0 === cU.hasWorldCodeFiles,
+         sU = [cU.hasCode ? "" : "No open file has code, so don't call edit_code_in_place.", cU.hasBigFile ? "" : "Every file is short, so change them with write_file or replace_function, not edit_file.", XU ? "" : dU ? "You have looked things up as many times as you can: answer n … [truncated]
+       return sU.length > 0 ? `\n\nFor this request: ${sU.join(" ")}` : ""
+     }
```

#### 552. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16637-L16681` → after: `L17559-L17673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17559-L17673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17559-L17673) · [Before (L16637-L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16637-L16681)

```diff
-   function QD(DD) {
-     const ED = new Set(DD.settings.map((DD => DD.key))),
-       aD = new Map;
-     for (const cD of wD((0, kD.t)(DD.code)))
-       for (const DD of HD(cD)) ED.has(DD.key) || aD.set(DD.key, DD);
-     return [...aD.values()]
-   }
- 
-   function rD(DD, ED, aD, cD) {
-     const mD = QD(ED),
-       TD = function(DD, ED, aD) {
-         const cD = new Map,
-           mD = [],
-           kD = [],
-           TD = new Map(DD.settings.map((DD => [DD.key.toLowerCase(), DD])));
-         for (const [vD, nD] of SD(ED)) {
- ... (29 more removed lines; see GitHub link above)
+     function BU(UU, pU) {
+       var aU, EU, cU, XU, dU, sU;
+       let MU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vU,
+         {
+           docsInTurn: VU = !1,
+           jM: CU = !1
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const rU = "deepseek" === MU.format,
+         TU = Object.values(pU.files).join("\n"),
+         fU = pU.history.slice(-2).map((UU => UU.text)).join("\n"),
+         qU = `${pU.request}\n${fU}\n${pU.errors.join("\n")}`,
+         lU = !0 === pU.looksUpDocs,
+         RU = lU && !0 === pU.canLookUp ? [] : UU.find(qU, TU, AU),
+         FU = UU.matchItemAndBlockNames(qU, nU),
+         BU = !0 === pU.codeBlock,
+         uU = BU ? "myId" : "playerId",
+ ... (99 more added lines; see GitHub link above)
```

#### 553. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16683-L16972` → after: `L17675-L17678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17675-L17678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17675-L17678) · [Before (L16683-L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16683-L16972)

```diff
-     const sD = GD(nD.text);
-     return {
-       prefab: ED,
-       text: sD.text,
-       problems: TD.problems,
-       fixed: TD.fixed,
-       chained: nD.chained,
-       helpers: sD.added
-     }
-   }
- 
-   function qD(DD) {
-     return `- ${DD.name}: ${DD.summary}. Settings: ${DD.settings.map((DD=>DD.key)).join(", ")}`
-   }
- 
-   function BD(DD) {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function vU(UU) {
+       const pU = DU[UU ? "codeBlock" : "worldCode"];
+       return XU.k.filter((UU => pU.has(UU.name)))
```

#### 554. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16974-L16975` → after: `L17680-L17682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17680-L17682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17680-L17682) · [Before (L16974-L16975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16974-L16975)

```diff
-     list(DD) {
-       return this.load(DD)
+ 
+     function AU(UU, pU, aU) {
+       return EU.e[UU].formatCall(pU, aU)
```

#### 555. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L16977-L16978` → after: `L17684-L17686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17684-L17686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/130.js#L17684-L17686) · [Before (L16977-L16978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/130.js#L16977-L16978)

```diff
-     add(DD, ED) {
-       return this.update(DD, (DD => DD.includes(ED) || DD.length >= mD ? DD : [...DD, ED]))
+ 
+     function nU(UU, pU, aU, cU) {
+       return EU.e[aU].declareTools(UU, pU, cU)
```
