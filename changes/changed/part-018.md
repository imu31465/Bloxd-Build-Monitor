# Changed — Bundle Modifications Report (Part 018 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `18 / 77` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 9. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L176-L204` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L150-L158) · [Before (L176-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L176-L204)

```diff
-       try {
-         const Ne = ee.rules || ee.cssRules;
-         if (!Ne) return null;
-         let Me = ee.href;
-         !Me && ee.ownerNode && (Me = ee.ownerNode.baseURI);
-         const qe = Array.from(Ne, (ee => je(ee, Me))).join("");
-         return (Pe = qe).includes(" background-clip: text;") && !Pe.includes(" -webkit-background-clip: text;") && (Pe = Pe.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Pe
-       } catch (Ne) {
-         return null
-       }
-       var Pe
-     }
- 
-     function je(ee, Pe) {
-       if (function(ee) {
-           return "styleSheet" in ee
- ... (13 more removed lines; see GitHub link above)
+       return {
+         isError: !1,
+         name: EE.achName,
+         urlId: EE.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: JE.e,
+         location: {
+           status: "offline"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L217-L221` → after: `L162-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L162-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L162-L186) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L217-L221)

```diff
-     class Ke {
-       constructor() {
-         te(this, "idNodeMap", new Map), te(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(ee) {
+     var fE = XE(41536),
+       KE = XE(44017),
+       gE = XE(44059),
+       WE = XE(44002),
+       xE = XE(44034),
+       NE = XE(41565),
+       FE = XE(1607);
+ 
+     function wE(EE) {
+       let {
+         badge: mE,
+         snapshot: XE,
+         context: OE,
+         shownKey: pE,
+         onShowTier: UE,
+         onClose: DE,
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L223-L259` → after: `L188-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L188-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L188-L284) · [Before (L223-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L223-L259)

```diff
-         if (!ee) return -1;
-         return (null == (Pe = this.getMeta(ee)) ? void 0 : Pe.id) ?? -1
-       }
-       WU(ee) {
-         return this.idNodeMap.get(ee) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
-       }
-       getMeta(ee) {
-         return this.nodeMetaMap.get(ee) || null
-       }
-       removeNodeFromMap(ee) {
-         const Pe = this.getId(ee);
-         this.idNodeMap.delete(Pe), ee.childNodes && ee.childNodes.forEach((ee => this.removeNodeFromMap(ee)))
-       }
- ... (21 more removed lines; see GitHub link above)
+         null === pE || gE.current || (null === (EE = RE.current) || void 0 === EE || EE.focus());
+         gE.current = !1
+       }), [pE]), (0, SE.jsxs)(FE.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: sE,
+         className: lE()("AchievementCabinetDetail", (0, oE.g)(JE.difficulty), {
+           MoreBelow: BE
+         }),
+         children: [(0, SE.jsx)(ME.P, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: cE("notifications:close"),
+           onClick: DE,
+           children: (0, SE.jsx)(AE.d, {
+             name: "xmark"
+ ... (81 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L262-L263` → after: `L287-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L287-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L287-L306) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L262-L263)

```diff
-     function ze() {
-       return new Ke
+     function GE(EE) {
+       let {
+         view: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)();
+       return null !== mE.unlockedAt ? (0, SE.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: mE.undated ? XE("achievements:earned") : XE("achievements:unlockedOn", {
+           date: (0, NE.c)(uE.code, mE.unlockedAt)
+         })
+       }) : mE.hidden ? (0, SE.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: XE("achievements:secretProgress")
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L268-L276` → after: `L311-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L311-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L311-L358) · [Before (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L268-L276)

```diff
-         element: Pe,
-         maskInputOptions: Ne,
-         tagName: Me,
-         type: qe,
-         value: ye,
-         maskInputFn: Ye
-       } = ee, te = ye || "";
-       const le = qe && ke(qe);
-       return (Ne[Me.toLowerCase()] || le && Ne[le]) && (te = Ye ? Ye(te, Pe) : "*".repeat(te.length)), te
+         view: mE,
+         next: XE,
+         onPick: uE
+       } = EE;
+       const {
+         t: OE,
+         selectedLanguage: pE
+       } = (0, qE.F)(), UE = null === mE.unlockedAt, DE = UE ? (0, NE.S)(OE, pE.code, mE.xp) : mE.undated ? OE("achievements:earned") : (0, NE.c)(pE.code, mE.unlockedAt);
+       return (0, SE.jsxs)("button", {
+         type: "button",
+         className: lE()("AchievementCabinetTier", (0, oE.g)(mE.difficulty), {
+           Locked: UE,
+           Next: XE
+         }),
+         onClick: uE,
+         children: [(0, SE.jsx)(fE.d, {
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L280` → after: `L362-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L362-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L362-L381) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L280)

```diff
-       return ee.toLowerCase()
+       let {
+         text: mE
+       } = EE;
+       return (0, SE.jsx)(eE.g, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, SE.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: mE
+         }),
+         children: (0, SE.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": mE,
+           children: (0, SE.jsx)(AE.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L285-L286` → after: `L385-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L385-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L385-L417) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L285-L286)

```diff
-       const Pe = ee.type;
-       return ee.hasAttribute("data-rr-is-password") ? "password" : Pe ? ke(Pe) : null
+       let {
+         badge: mE,
+         snapshot: XE,
+         save: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(!1), CE = (0, gE.g)(), [IE, cE] = (0, uE.useState)(null), PE = EE => (0, LE.d)(mE, EE), oE = XE.showcase.some(PE), JE = !oE && XE.showcase.length >= DE.c;
+       return (0, SE.jsxs)(SE.Fragment, {
+         children: [(0, SE.jsx)(eE.g, {
+           tooltipInner: pE("achievements:showcaseFull"),
+           hideTooltip: !JE,
+           children: (0, SE.jsxs)(ME.V, {
+             className: "AchievementCabinetDetailAction",
+             active: oE,
+             disabled: JE || lE || CE,
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L290-L297` → after: `L480-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L480-L487) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L290-L297)

```diff
-       let Ne;
-       try {
-         Ne = new URL(ee, Pe ?? window.location.href)
-       } catch (qe) {
-         return null
-       }
-       const Me = Ne.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == Me ? void 0 : Me[1]) ?? null
+       let {
+         endsIn: XE = null,
+         ...uE
+       } = EE, {
+         endsIn: OE = null,
+         ...pE
+       } = mE;
+       return (0, YE.ad)(uE, pE) && (0, YE.ad)(XE, OE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L299-L302` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L489) · [Before (L299-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L299-L302)

```diff
-     const pe = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       Ae = /^(?:[a-z+]+:)?\/\//i,
-       ne = /^www\..*/i,
-       Ue = /^(data:)([^,]*),(.*)/i;
+     var ZE = XE(44028);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L304-L319` → after: `L491-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L491-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L491-L558) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L304-L319)

```diff
-     function we(ee, Pe) {
-       return (ee || "").replace(pe, ((ee, Ne, Me, qe, ye, Ye) => {
-         const te = Me || ye || Ye,
-           le = Ne || qe || "";
-         if (!te) return ee;
-         if (Ae.test(te) || ne.test(te)) return `url(${le}${te}${le})`;
-         if (Ue.test(te)) return `url(${le}${te}${le})`;
-         if ("/" === te[0]) return `url(${le}${function(ee){let Pe="";return Pe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Pe=Pe.split("?")[0],Pe}(Pe)+te}${le})`;
-         const se = te.split("#")[0],
-           Qe = te.substring(se.length),
-           xe = Pe.split("#")[0].split("/"),
-           Re = se.split("/");
-         xe.pop();
-         for (const Pe of Re) "." !== Pe && (".." === Pe ? xe.pop() : xe.push(Pe));
-         return `url(${le}${xe.join("/")}${Qe}${le})`
-       }))
+     function dE(EE) {
+       let {
+         snapshot: mE,
+         set: XE,
+         badges: uE,
+         summary: OE,
+         retiresAtMs: pE,
+         nowMs: UE,
+         rarities: DE,
+         picked: CE,
+         onPick: IE,
+         dragProps: cE,
+         sectionRef: LE
+       } = EE;
+       const {
+         t: ME,
+ ... (52 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L326` → after: `L562-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L562-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L562-L609) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ee.replace(oe, "") : ee.replace(Te, "$1")
+       let {
+         groups: mE,
+         rarities: XE,
+         picked: uE,
+         onPick: OE,
+         dragProps: pE
+       } = EE;
+       const {
+         t: lE,
+         selectedLanguage: UE
+       } = (0, qE.F)();
+       return (0, SE.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, SE.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, SE.jsx)("span", {
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L329-L378` → after: `L614-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L614-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L614-L663) · [Before (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L329-L378)

```diff
-     function Ge(ee, Pe) {
-       return function(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Me = Array.from(Pe.childNodes),
-           qe = [];
-         let ye = 0;
-         if (Me.length > 1 && ee && "string" === typeof ee) {
-           let Pe = ge(ee, Ne);
-           const Ye = Pe.length / ee.length;
-           for (let te = 1; te < Me.length; te++)
-             if (Me[te].textContent && "string" === typeof Me[te].textContent) {
-               const le = ge(Me[te].textContent, Ne),
-                 se = 100;
-               let Qe = 3;
-               for (; Qe < le.length && (le[Qe].match(/[a-zA-Z0-9]/) || -1 !== le.indexOf(le.substring(0, Qe), 1)); Qe++);
-               for (; Qe < le.length; Qe++) {
- ... (34 more removed lines; see GitHub link above)
+     function mm(EE) {
+       let {
+         tabs: mE,
+         onPick: XE
+       } = EE;
+       const OE = (0, uE.useRef)(null),
+         pE = mE.map((EE => EE.value)).join(),
+         {
+           before: UE,
+           after: DE
+         } = (0, IE.g)(OE, "x", pE),
+         qE = (EE, mE) => {
+           const XE = OE.current,
+             uE = EE * XE.clientWidth * .75,
+             pE = (0, IE.d)(XE, "x", XE.scrollLeft + uE),
+             lE = EE < 0 ? XE.firstElementChild : XE.lastElementChild;
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L383-L384` → after: `L666-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L666-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L666-L685) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L383-L384)

```diff
-     function Ce() {
-       return re++
+     function Xm(EE) {
+       let {
+         direction: mE,
+         onClick: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)();
+       return (0, SE.jsx)("button", {
+         type: "button",
+         className: lE()("AchievementSetPickerArrow", mE < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": uE(mE < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: EE => {
+           XE(mE, EE.currentTarget)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L386-L389` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L687-L688) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L386-L389)

```diff
-     let fe, Ie;
-     const ie = /^[^ \t\n\r\u000c]+/,
-       Oe = /^[, \t\n\r\u000c]+/;
-     const ce = new WeakMap;
+     var um = XE(44088);
+     const Om = "Held";
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L391-L392` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L690-L691) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L391-L392)

```diff
-     function ae(ee, Pe) {
-       return Pe && "" !== Pe.trim() ? eP(ee, Pe) : Pe
+     function pm(EE) {
+       return EE.classList.contains(Om)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L396` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L695) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L396)

```diff
-       return Boolean("svg" === ee.tagName || ee.ownerSVGElement)
+       EE.classList.remove(Om), EE.style.flexBasis = ""
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L399-L404` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L698-L703) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L399-L404)

```diff
-     function eP(ee, Pe) {
-       let Ne = ce.get(ee);
-       if (Ne || (Ne = ee.createElement("a"), ce.set(ee, Ne)), Pe) {
-         if (Pe.startsWith("blob:") || Pe.startsWith("data:")) return Pe
-       } else Pe = "";
-       return Ne.setAttribute("href", Pe), Ne.href
+     function Um(EE, mE, XE) {
+       const uE = function(EE, mE, XE) {
+         const uE = EE.scrollHeight - mE.offsetHeight - XE;
+         return EE.scrollTop + EE.clientHeight - uE
+       }(EE, mE, XE);
+       return uE <= 0 ? null : Math.max(0, Math.ceil(uE - XE))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L407-L444` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L706-L707) · [Before (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L407-L444)

```diff
-     function PP(ee, Pe, Ne, Me) {
-       return Me ? "src" === Ne || "href" === Ne && ("use" !== Pe || "#" !== Me[0]) || "xlink:href" === Ne && "#" !== Me[0] || "background" === Ne && ["table", "td", "th"].includes(Pe) ? ae(ee, Me) : "srcset" === Ne ? function(ee, Pe) {
-         if ("" === Pe.trim()) return Pe;
-         let Ne = 0;
- 
-         function Me(ee) {
-           let Me;
-           const qe = ee.exec(Pe.substring(Ne));
-           return qe ? (Me = qe[0], Ne += Me.length, Me) : ""
-         }
-         const qe = [];
-         for (; Me(Oe), !(Ne >= Pe.length);) {
-           let ye = Me(ie);
-           if ("," === ye.slice(-1)) ye = ae(ee, ye.substring(0, ye.length - 1)), qe.push(ye);
-           else {
-             let Me = "";
- ... (22 more removed lines; see GitHub link above)
+     function Dm(EE, mE) {
+       null !== mE ? (EE.classList.add(Om), EE.style.flexBasis = `${mE}px`) : lm(EE)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L448` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L711-L713) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L448)

```diff
-       return ["video", "audio"].includes(ee) && "autoplay" === ke(Pe)
+       if (!pm(mE)) return;
+       const uE = Um(EE, mE, XE);
+       (null === uE || uE < mE.offsetHeight) && Dm(mE, uE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L452-L456` → after: `L717-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L717-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L717-L747) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L452-L456)

```diff
-       if (!ee) return !1;
-       if (ee.nodeType !== ee.ELEMENT_NODE) return !!Ne && MP(de.parentNode(ee), Pe, Ne);
-       for (let Me = ee.classList.length; Me--;) {
-         const Ne = ee.classList[Me];
-         if (Pe.test(Ne)) return !0
+       const OE = (0, uE.useRef)(null),
+         pE = (0, uE.useCallback)((() => parseFloat(getComputedStyle(mE.current).rowGap) || 0), [mE]),
+         lE = (0, uE.useCallback)((() => {
+           var mE, XE, uE;
+           mE = EE.current, XE = OE.current, uE = pE(), XE.offsetHeight > 0 && Dm(XE, Um(mE, XE, uE))
+         }), [EE, pE]),
+         UE = (0, uE.useCallback)((() => {
+           lm(OE.current)
+         }), []),
+         DE = (0, uE.useCallback)((() => {
+           pm(OE.current) && qm(EE.current, OE.current, pE())
+         }), [EE, pE]);
+       return (0, uE.useEffect)((() => {
+         const uE = EE.current,
+           lE = mE.current;
+         if (null === uE || null === lE) return;
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L461` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L751-L756) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L461)

```diff
-     function qP(ee, Pe, Ne, Me) {
+     function Im(EE, mE, XE) {
+       const uE = [...EE];
+       return XE < uE.length ? [uE[mE], uE[XE]] = [uE[XE], uE[mE]] : uE.push(...uE.splice(mE, 1)), uE
+     }
+ 
+     function cm(EE, mE, XE) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L463-L464` → after: `L758-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L758-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L758-L764) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L463-L464)

```diff
-       if (Ve(ee)) {
-         if (qe = ee, !de.childNodes(qe).length) return !1
+       if ("shelf" === mE.from) {
+         if (null === mE.badge.face.unlockedAt || "off" === XE) return null;
+         uE = function(EE, mE, XE) {
+           const uE = EE.findIndex((EE => (0, LE.d)(mE, EE))),
+             OE = [...EE];
+           return -1 !== uE ? (OE[uE] = mE.face.key, Im(OE, uE, XE)) : (XE < OE.length ? OE[XE] = mE.face.key : OE.push(mE.face.key), OE)
+         }(EE, mE.badge, XE)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L466-L467` → after: `L766-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L766-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L766-L770) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L466-L467)

```diff
-         if (null === de.parentElement(ee)) return !1;
-         qe = de.parentElement(ee)
+         if (mE.index < 0 || mE.index >= EE.length) return null;
+         const {
+           index: OE
+         } = mE;
+         uE = "off" === XE ? EE.filter(((EE, mE) => mE !== OE)) : Im(EE, OE, XE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L469-L480` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L772) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L469-L480)

```diff
-       try {
-         if ("string" === typeof Pe) {
-           if (Me) {
-             if (qe.closest(`.${Pe}`)) return !0
-           } else if (qe.classList.contains(Pe)) return !0
-         } else if (MP(qe, Pe, Me)) return !0;
-         if (Ne)
-           if (Me) {
-             if (qe.closest(Ne)) return !0
-           } else if (qe.matches(Ne)) return !0
-       } catch (ye) {}
-       return !1
+       return uE.length === EE.length && uE.every(((mE, XE) => mE === EE[XE])) || uE.length > DE.c ? null : uE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L484-L694` → after: `L789-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L789-L791) · [Before (L484-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L484-L694)

```diff
-       const {
-         doc: Ne,
-         mirror: Me,
-         blockClass: qe,
-         blockSelector: ye,
-         needsMask: Ye,
-         inlineStylesheet: te,
-         maskInputOptions: se = {},
-         maskTextFn: Qe,
-         maskInputFn: xe,
-         dataURLOptions: Re = {},
-         inlineImages: Le,
-         recordCanvas: me,
-         keepIframeSrcFn: he,
-         newlyAddedElement: ue = !1,
-         cssCaptured: He = !1
- ... (195 more removed lines; see GitHub link above)
+       return {
+         state: EE,
+         effect: mE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L699` → after: `L796-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L796-L804) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L699)

```diff
-       return void 0 === ee || null === ee ? "" : ee.toLowerCase()
+       return bm(Tm, "dragging" === EE.phase ? {
+         type: "cancel"
+       } : "pending" === EE.phase ? {
+         type: "release"
+       } : ym)
+     }
+ 
+     function hm(EE, mE, XE) {
+       return Math.hypot(mE - EE.startX, XE - EE.startY) > Mm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L703-L715` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L808) · [Before (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L703-L715)

```diff
-       return !0 === ee || "all" === ee ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === ee,
-         headMetaDescKeywords: "all" === ee,
-         headTitleMutations: "all" === ee
-       } : ee || {}
+       return String(EE)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L719-L935` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L815-L816) · [Before (L719-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L719-L935)

```diff
-       const {
-         doc: Ne,
-         mirror: Me,
-         blockClass: qe,
-         blockSelector: ye,
-         maskTextClass: Ye,
-         maskTextSelector: te,
-         skipChild: se = !1,
-         inlineStylesheet: Qe = !0,
-         maskInputOptions: xe = {},
-         maskTextFn: Re,
-         maskInputFn: Le,
-         slimDOMOptions: me,
-         dataURLOptions: he = {},
-         inlineImages: ue = !1,
-         recordCanvas: He = !1,
- ... (201 more removed lines; see GitHub link above)
+       var XE, uE, OE;
+       return "off" === (OE = null === (XE = document.elementFromPoint(EE, mE)) || void 0 === XE || null === (uE = XE.closest(`[${Jm}]`)) || void 0 === uE ? void 0 : uE.getAttribute(Jm)) || "row" === OE ? OE : null !== OE && void 0 !== OE && /^\d+$/.test(OE) ? Number(OE) : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L962` → after: `L820-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L820-L828) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L962)

```diff
-       return ee && ee.__esModule && Object.prototype.hasOwnProperty.call(ee, "default") ? ee.default : ee
+       const mE = new AbortController;
+       window.addEventListener("click", (XE => {
+         XE.target instanceof Node && EE.contains(XE.target) && (XE.preventDefault(), XE.stopPropagation()), mE.abort()
+       }), {
+         capture: !0,
+         signal: mE.signal
+       }), setTimeout((() => {
+         mE.abort()
+       }), Qm)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L965-L981` → after: `L831-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L831-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L831-L927) · [Before (L965-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L965-L981)

```diff
-     function LP(ee) {
-       if (ee.__esModule) return ee;
-       var Pe = ee.default;
-       if ("function" == typeof Pe) {
-         var Ne = function ee() {
-           return this instanceof ee ? Reflect.construct(Pe, arguments, this.constructor) : Pe.apply(this, arguments)
-         };
-         Ne.prototype = Pe.prototype
-       } else Ne = {};
-       return Object.defineProperty(Ne, "__esModule", {
-         value: !0
-       }), Object.keys(ee).forEach((function(Pe) {
-         var Me = Object.getOwnPropertyDescriptor(ee, Pe);
-         Object.defineProperty(Ne, Pe, Me.get ? Me : {
-           enumerable: !0,
-           get: function() {
- ... (1 more removed lines; see GitHub link above)
+     function Rm(EE, mE, XE, uE, OE, pE, lE) {
+       let UE, DE = Tm,
+         qE = 0,
+         CE = 0,
+         IE = null,
+         cE = {
+           x: EE.clientX,
+           y: EE.clientY
+         },
+         LE = !1,
+         ME = !1;
+       const eE = new AbortController,
+         AE = EE.target instanceof Node && EE.target !== mE ? EE.target : null;
+       null === AE || void 0 === AE || AE.addEventListener("touchmove", OE, {
+         passive: !1,
+         signal: eE.signal
+ ... (81 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L984` → after: `L1030-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1030-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1030-L1064) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L984)

```diff
-       })), Ne
+       }), {
+         signal: HE
+       }), window.addEventListener("pointercancel", (EE => {
+         bE({
+           type: "cancel",
+           pointerId: EE.pointerId
+         })
+       }), {
+         signal: HE
+       }), window.addEventListener("contextmenu", (EE => {
+         EE.preventDefault()
+       }), {
+         capture: !0,
+         signal: HE
+       }), window.addEventListener("visibilitychange", (() => {
+         document.hidden && bE({
+ ... (19 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L990-L1021` → after: `L1067-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1067-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1067-L1106) · [Before (L990-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L990-L1021)

```diff
-     function uP() {
-       if (mP) return hP.exports;
-       mP = 1;
-       var ee = String,
-         Pe = function() {
-           return {
-             isColorSupported: !1,
-             reset: ee,
-             bold: ee,
-             dim: ee,
-             italic: ee,
-             underline: ee,
-             inverse: ee,
-             hidden: ee,
-             strikethrough: ee,
-             black: ee,
- ... (16 more removed lines; see GitHub link above)
+     function Bm(EE, mE, XE) {
+       const [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(null), [DE, qE] = (0, uE.useState)((() => window.matchMedia("(pointer: fine)").matches)), CE = (0, uE.useRef)(void 0), IE = (0, uE.useCallback)((() => {
+         clearTimeout(CE.current), pE(null), UE(null)
+       }), []), cE = function(EE, mE) {
+         const XE = (0, uE.useRef)(mE);
+         XE.current = mE;
+         const OE = (0, uE.useRef)(null),
+           pE = (0, uE.useCallback)((() => {
+             var EE;
+             null === (EE = OE.current) || void 0 === EE || EE.dispatch({
+               type: "cancel"
+             })
+           }), []);
+         (0, uE.useEffect)((() => pE), [pE]);
+         const lE = (0, uE.useRef)({
+           swiped: !1,
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1023-L1074` → after: `L1108-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1108-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1108-L1128) · [Before (L1023-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1023-L1074)

```diff
-         };
-       return hP.exports = Pe(), hP.exports.createColors = Pe, hP.exports
-     }
-     const HP = LP(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var XP, dP;
- 
-     function VP() {
-       if (dP) return XP;
-       dP = 1;
-       let ee = uP(),
-         Pe = HP;
- ... (36 more removed lines; see GitHub link above)
+         }), [EE]);
+         const UE = (0, uE.useCallback)((EE => {
+             var mE;
+             null !== (mE = OE.current) && void 0 !== mE && mE.dragging() && EE.cancelable && EE.preventDefault()
+           }), []),
+           DE = (0, uE.useCallback)((EE => {
+             null === EE || void 0 === EE || EE.addEventListener("touchmove", UE, {
+               passive: !1
+             })
+           }), [UE]);
+         return {
+           press: (0, uE.useCallback)(((mE, uE, pE) => {
+             if (!mE.isPrimary || null !== OE.current) return;
+             if (lE.current.swiped && performance.now() - lE.current.lastScrollAt < Sm) return;
+             const DE = Rm(mE, uE, pE, EE.current, UE, (() => XE.current), (() => {
+               OE.current === DE && (OE.current = null)
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1079` → after: `L1226-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1226-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1226-L1229) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1079)

```diff
-     var FP, SP, ZP, jP, KP, zP, WP, kP, DP, JP, vP, pP, AP, nP, UP, wP, EP, TP, oP, gP, GP, rP, BP, CP, fP, IP, iP, OP, cP, aP, bP, eN, PN, NN, MN, qN, yN, YN, tN, lN, sN, QN, xN, RN, LN, mN, hN, uN, HN, XN, dN, VN, FN, SN = {};
+     const fm = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
+       Km = .6,
+       gm = 120,
+       Wm = "creatorGames";
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1081-L1082` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1231-L1232) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1081-L1082)

```diff
-     function ZN() {
-       return FP || (FP = 1, SN.isClean = Symbol("isClean"), SN.my = Symbol("my")), SN
+     function xm(EE, mE) {
+       return mE.offsetHeight + (parseFloat(getComputedStyle(EE).rowGap) || 0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1085-L1161` → after: `L1235-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1235-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1235-L1345) · [Before (L1085-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1085-L1161)

```diff
-     function jN() {
-       if (ZP) return SP;
-       ZP = 1;
-       const ee = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (61 more removed lines; see GitHub link above)
+     function Nm(EE) {
+       let {
+         snapshot: mE,
+         context: XE,
+         openOnKey: pE = null,
+         tabsInMenuBar: ME
+       } = EE;
+       const {
+         t: eE
+       } = (0, qE.F)(), [AE, PE] = (0, uE.useState)(null), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)(null), TE = (0, uE.useRef)(null), yE = (0, uE.useRef)(null), bE = (0, uE.useRef)(null), HE = (0, uE.useRef)(null), hE = (0, KE.o)(mE.shown.sets), jE = (0, uE.useMemo)((() => ( … [truncated]
+         const [XE, OE] = (0, uE.useState)(null), pE = mE && !1 !== XE, {
+           cabinet: lE,
+           column: UE,
+           showcase: DE,
+           shelves: qE
+         } = EE;
+ ... (95 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1163-L1171` → after: `L1347-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1347-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1347-L1366) · [Before (L1163-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1163-L1171)

```diff
-           if (!ye) return ee[Me];
-           let Ye = Pe.root();
-           if (Ye.rawCache || (Ye.rawCache = {}), "undefined" !== typeof Ye.rawCache[Me]) return Ye.rawCache[Me];
-           if ("before" === Me || "after" === Me) return this.beforeAfter(Pe, Me);
-           {
-             let ee = "raw" + ((te = Me)[0].toUpperCase() + te.slice(1));
-             this[ee] ? qe = this[ee](Ye, Pe) : Ye.walk((ee => {
-               if (qe = ee.raws[Ne], "undefined" !== typeof qe) return !1
-             }))
+         }));
+       (0, um.h)(mE).length > 0 && Dm.push({
+         value: Wm,
+         icon: "hammer",
+         label: eE("achievements:creatorGames")
+       });
+       const qm = (0, cE.e)({
+           pages: Dm.map((EE => EE.value)),
+           bodyRef: oE,
+           innerRef: JE,
+           tabsRef: HE,
+           mountedCount: Dm.length,
+           lastMounted: null
+         }),
+         Im = EE => {
+           if (EE !== Wm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1173-L1248` → after: `L1368-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1368-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1368-L1521) · [Before (L1173-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1173-L1248)

```diff
-           var te;
-           return "undefined" === typeof qe && (qe = ee[Me]), Ye.rawCache[Me] = qe, qe
-         }
-         rawBeforeClose(ee) {
-           let Pe;
-           return ee.walk((ee => {
-             if (ee.nodes && ee.nodes.length > 0 && "undefined" !== typeof ee.raws.after) return Pe = ee.raws.after, Pe.includes("\n") && (Pe = Pe.replace(/[^\n]+$/, "")), !1
-           })), Pe && (Pe = Pe.replace(/\S/g, "")), Pe
-         }
-         rawBeforeComment(ee, Pe) {
-           let Ne;
-           return ee.walkComments((ee => {
-             if ("undefined" !== typeof ee.raws.before) return Ne = ee.raws.before, Ne.includes("\n") && (Ne = Ne.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Ne ? Ne = this.raw(Pe, null, "beforeDecl") : Ne && (Ne = Ne.replace(/\S/g, "")), Ne
-         }
-         rawBeforeDecl(ee, Pe) {
- ... (60 more removed lines; see GitHub link above)
+           Om(), (0, OE.flushSync)((() => {
+             kE(!1)
+           })), qm.jumpTo(EE)
+         },
+         cm = QE && (0, SE.jsxs)("div", {
+           ...xE.row(),
+           ref: yE,
+           className: "AchievementCabinetShowcase",
+           children: [Array.from({
+             length: DE.c
+           }, ((EE, XE) => {
+             const uE = XE < mE.showcase.length ? (0, ZE.h)(mE, mE.showcase[XE]) : null,
+               OE = xE.slot(XE, null !== uE),
+               pE = {
+                 ...OE.props,
+                 className: lE()("AchievementCabinetShowcaseSlot", {
+ ... (138 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1254-L1257` → after: `L1526-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1526-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1526-L1556) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1254-L1257)

```diff
-     function KN() {
-       if (KP) return jP;
-       KP = 1;
-       let ee = jN();
+     function CE(EE) {
+       let {
+         badge: mE,
+         claims: XE,
+         className: uE,
+         failedClassName: CE
+       } = EE;
+       const {
+         t: IE,
+         selectedLanguage: cE
+       } = (0, OE.F)(), LE = qE(mE.key), ME = (0, lE.h)(mE);
+       return ME ? ME.here ? (0, DE.jsxs)(DE.Fragment, {
+         children: [(0, DE.jsx)(pE.o, {
+           className: uE,
+           disabled: LE.claiming,
+           onClick: () => {
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1259-L1262` → after: `L1558-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1558-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1558-L1587) · [Before (L1259-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1259-L1262)

```diff
-       function Pe(Pe, Ne) {
-         new ee(Ne).stringify(Pe)
-       }
-       return jP = Pe, Pe.default = Pe, jP
+     function IE(EE) {
+       let {
+         snapshot: mE,
+         claims: XE,
+         className: uE,
+         failedClassName: lE
+       } = EE;
+       const {
+         t: UE,
+         selectedLanguage: CE
+       } = (0, OE.F)(), IE = qE("all"), cE = mE.claimable.length;
+       return 0 === cE ? null : (0, DE.jsxs)(DE.Fragment, {
+         children: [(0, DE.jsx)(pE.o, {
+           className: uE,
+           disabled: IE.claiming,
+           analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1266-L1271` → after: `L1608-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1608-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1608-L1616) · [Before (L1266-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1266-L1271)

```diff
-       if (WP) return zP;
-       WP = 1;
-       let {
-         isClean: ee,
-         my: Pe
-       } = ZN(), Ne = VP(), Me = jN(), qe = KN();
+       const {
+         t: EE
+       } = (0, lE.F)();
+       return (0, cE.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: EE("achievements:unverifiedHint"),
+         children: EE("achievements:unverified")
+       })
+     }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1273-L1456` → after: `L1618-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1618-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1618-L1765) · [Before (L1273-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1273-L1456)

```diff
-       function ye(ee, Pe) {
-         let Ne = new ee.constructor;
-         for (let Me in ee) {
-           if (!Object.prototype.hasOwnProperty.call(ee, Me)) continue;
-           if ("proxyCache" === Me) continue;
-           let qe = ee[Me],
-             Ye = typeof qe;
-           "parent" === Me && "object" === Ye ? Pe && (Ne[Me] = Pe) : "source" === Me ? Ne[Me] = qe : Array.isArray(qe) ? Ne[Me] = qe.map((ee => ye(ee, Ne))) : ("object" === Ye && null !== qe && (qe = ye(qe)), Ne[Me] = qe)
-         }
-         return Ne
-       }
-       class Ye {
-         constructor() {
-           let Ne = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[ee] = !1, this[Pe] = !0;
-           for (let ee in Ne)
- ... (168 more removed lines; see GitHub link above)
+     function ME(EE) {
+       let {
+         snapshot: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, lE.F)(), OE = uE.code, UE = (0, IE.h)(mE);
+       return (0, cE.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, cE.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === UE.length ? XE("achievements:creatorGamesEmpty") : XE((0, CE.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
+         }), UE.map((EE => (0, cE.jsxs)("section", {
+           className: pE()("AchievementCreatorGame", {
+             Current: EE.current
+ ... (132 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1458` → after: `L1767-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1767-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1767-L1802) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1458)

```diff
-             } else Ne[ye] = ee
+             })
+           }), void 0 !== ME && (0, qE.jsx)("span", {
+             className: "AchievementLevelChipText",
+             children: ME
+           })]
+         })]
+       })
+     }
+   },
+   44047: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => DE
+     });
+     const uE = 64;
+     var OE = XE(2032),
+       pE = XE(1448),
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1484` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1808) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1484)

```diff
-       return zP = Ye, Ye.default = Ye, zP
+       return XE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1487-L1502` → after: `L1823-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1823-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1823-L1825) · [Before (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1487-L1502)

```diff
-     function WN() {
-       if (DP) return kP;
-       DP = 1;
-       let ee = zN();
-       class Pe extends ee {
-         constructor(ee) {
-           ee && "undefined" !== typeof ee.value && "string" !== typeof ee.value && (ee = {
-             ...ee,
-             value: String(ee.value)
-           }), super(ee), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
-       }
-       return kP = Pe, Pe.default = Pe, kP
+     function qE(EE) {
+       UE = EE;
+       for (const mE of DE) mE()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1506-L1522` → after: `L1829-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1829-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1829-L1835) · [Before (L1506-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1506-L1522)

```diff
-       if (vP) return JP;
-       vP = 1;
-       return JP = {
-         nanoid: function() {
-           let ee = "",
-             Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Pe--;) ee += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return ee
-         },
-         customAlphabet: function(ee) {
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Ne = "",
-               Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pe;
-             for (; Me--;) Ne += ee[Math.random() * ee.length | 0];
-             return Ne
- ... (1 more removed lines; see GitHub link above)
+       const [EE, mE] = (0, uE.useState)(UE > 0);
+       return (0, uE.useEffect)((() => {
+         const EE = () => {
+           mE(UE > 0)
+         };
+         return EE(), DE.add(EE), () => {
+           DE.delete(EE)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1524` → after: `L1837-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1837-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1837-L1851) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1524)

```diff
-       }, JP
+       }), []), EE
+     }
+     async function IE(EE) {
+       qE(UE + 1);
+       try {
+         const mE = {
+             achKeys: [...EE]
+           },
+           XE = await OE.b.makeSocialApiRequest("/social/set-achievement-showcase", await pE.userContextManager.getCurrentUserContext(), mE, {
+             retries: 0
+           });
+         return (0, lE.invalidatePlayerAchievements)(), XE.achShowcase
+       } finally {
+         qE(UE - 1)
+       }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1527-L1604` → after: `L1861-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1861-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1861-L1865) · [Before (L1527-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1527-L1604)

```diff
-     function DN() {
-       if (AP) return pP;
-       AP = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Pe
-       } = HP, {
-         existsSync: Ne,
-         readFileSync: Me
-       } = HP, {
-         dirname: qe,
-         join: ye
-       } = HP;
-       class Ye {
-         constructor(ee, Pe) {
-           if (!1 === Pe.map) return;
- ... (62 more removed lines; see GitHub link above)
+     function OE(EE, mE) {
+       let XE = 0;
+       for (const pE in EE.unlocks) {
+         var OE;
+         (null === (OE = (0, uE.f)(pE)) || void 0 === OE ? void 0 : OE.scope) === mE && XE++
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1606` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1867) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1606)

```diff
-       return pP = Ye, Ye.default = Ye, pP
+       return XE
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1609-L1700` → after: `L1870-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1870-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1870-L1881) · [Before (L1609-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1609-L1700)

```diff
-     function JN() {
-       if (UP) return nP;
-       UP = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Pe
-       } = HP, {
-         fileURLToPath: Ne,
-         pathToFileURL: Me
-       } = HP, {
-         isAbsolute: qe,
-         resolve: ye
-       } = HP, {
-         nanoid: Ye
-       } = kN(), te = HP, le = VP(), se = DN(), Qe = Symbol("fromOffsetCache"), xe = Boolean(ee && Pe), Re = Boolean(ye && qe);
-       class Le {
- ... (76 more removed lines; see GitHub link above)
+     function pE(EE) {
+       const {
+         creatorSet: mE
+       } = EE, XE = [];
+       if (mE) {
+         const {
+           scope: pE,
+           name: lE
+         } = mE.game, UE = mE.achievements.map((mE => {
+           const XE = (0, uE.c)(pE, mE.id),
+             OE = Object.hasOwn(EE.unlocks, XE) ? EE.unlocks[XE] : null,
+             lE = Object.hasOwn(EE.counters, XE) ? EE.counters[XE] : 0;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1702-L1730` → after: `L1883-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1883-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1883-L1892) · [Before (L1702-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1702-L1730)

```diff
-             col: ee - Ne[Me] + 1,
-             line: Me + 1
-           }
-         }
-         mapResolve(ee) {
-           return /^\w+:\/\//.test(ee) ? ee : ye(this.map.consumer().sourceRoot || this.map.root || ".", ee)
-         }
-         origin(ee, Pe, ye, Ye) {
-           if (!this.map) return !1;
-           let te, le, se = this.map.consumer(),
-             Qe = se.originalPositionFor({
-               column: Pe,
-               line: ee
-             });
-           if (!Qe.source) return !1;
-           "number" === typeof ye && (te = se.originalPositionFor({
- ... (13 more removed lines; see GitHub link above)
+             key: XE,
+             scope: pE,
+             id: mE.id,
+             title: mE.title,
+             description: mE.description,
+             unlockedAt: OE,
+             progress: null === OE && void 0 !== mE.target ? {
+               value: Math.min(lE, mE.target),
+               target: mE.target
+             } : null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1732-L1744` → after: `L1894-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1894-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1894-L1902) · [Before (L1732-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1732-L1744)

```diff
-           let Re = se.sourceContentFor(Qe.source);
-           return Re && (xe.source = Re), xe
-         }
-         toJSON() {
-           let ee = {};
-           for (let Pe of ["hasBOM", "css", "file", "id"]) null != this[Pe] && (ee[Pe] = this[Pe]);
-           return this.map && (ee.map = {
-             ...this.map
-           }, ee.map.consumerCache && (ee.map.consumerCache = void 0)), ee
-         }
-         get from() {
-           return this.file || this.id
-         }
+         }));
+         XE.push({
+           scope: pE,
+           name: lE,
+           current: !0,
+           unlocked: OE(EE, pE),
+           total: UE.length,
+           achievements: [...UE.filter((EE => null !== EE.unlockedAt)), ...UE.filter((EE => null === EE.unlockedAt))]
+         })
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1746` → after: `L1904-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1904-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1904-L1912) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1746)

```diff
-       return nP = Le, Le.default = Le, te && te.registerInput && te.registerInput(Le), nP
+       for (const uE of EE.creatorGames) uE.scope !== (null === mE || void 0 === mE ? void 0 : mE.game.scope) && XE.push({
+         scope: uE.scope,
+         name: uE.name,
+         current: !1,
+         unlocked: OE(EE, uE.scope),
+         total: null,
+         achievements: []
+       });
+       return XE
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1750-L1793` → after: `L1937-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1937-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1937-L1962) · [Before (L1750-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1750-L1793)

```diff
-       if (EP) return wP;
-       EP = 1;
-       let {
-         SourceMapConsumer: ee,
-         SourceMapGenerator: Pe
-       } = HP, {
-         dirname: Ne,
-         relative: Me,
-         resolve: qe,
-         sep: ye
-       } = HP, {
-         pathToFileURL: Ye
-       } = HP, te = JN(), le = Boolean(ee && Pe), se = Boolean(Ne && qe && Me && ye);
-       return wP = class {
-         constructor(ee, Pe, Ne, Me) {
-           this.stringify = ee, this.mapOpts = Ne.map || {}, this.root = Pe, this.opts = Ne, this.css = Me, this.originalCSS = Me, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
- ... (28 more removed lines; see GitHub link above)
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, pE.d)(), [XE, DE] = (0, uE.useState)(null);
+       return (0, uE.useEffect)((() => {
+         if (mE) return;
+         let XE = !0;
+         return DE(null),
+           function(EE, mE) {
+             var XE;
+             if ((null === (XE = UE) || void 0 === XE ? void 0 : XE.userContext) === EE && mE - UE.requestedAtMs < lE) return UE.response;
+             const uE = OE.b.makeSocialApiRequest("/social/get-friends-achievements", EE, {}),
+               pE = {
+                 userContext: EE,
+                 response: uE,
+                 requestedAtMs: mE
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1795-L1836` → after: `L1964-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1964-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L1964-L2012) · [Before (L1795-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1795-L1836)

```diff
-         }
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let ee = this.previous()[0].consumer();
-             ee.file = this.outputFile(), this.map = Pe.fromSourceMap(ee, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new Pe({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
- ... (26 more removed lines; see GitHub link above)
+       }), [mE, EE]), XE
+     }
+     let qE = null;
+ 
+     function CE(EE, mE) {
+       if (qE) return qE(mE);
+       const XE = {
+         achKey: mE
+       };
+       return OE.b.makeSocialApiRequest("/social/get-achievement-friends", EE, XE).then((EE => EE.achFriends))
+     }
+   },
+   44052: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       e: () => IE,
+ ... (33 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1838-L1841` → after: `L2014-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2014-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2014-L2033) · [Before (L1838-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1838-L1841)

```diff
-           this.stringify(this.root, ((Pe, te, le) => {
-             if (this.css += Pe, te && "end" !== le && (Ye.generated.line = Me, Ye.generated.column = qe - 1, te.source && te.source.start ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.start.line, Ye.original.column = te.source.start.column - 1, this.map.addMapp … [truncated]
-               let ee = te.parent || {
-                 raws: {}
+             for (const OE of Object.keys(mE.achUnlocks)) Object.hasOwn(UE, OE) || XE.includes(OE) || (UE[OE] = 0);
+             return (0, pE.c)({
+               hasRecord: (null !== (lE = EE.achView.achXp) && void 0 !== lE ? lE : 0) > 0 || Object.keys(mE.achUnlocks).length > 0,
+               releasedScopes: EE.achReleasedScopes,
+               scopes: [],
+               rewardScopes: [],
+               unlocks: mE.achUnlocks,
+               claims: UE,
+               counters: mE.achCounters,
+               showcase: EE.achView.achShowcase,
+               creatorGames: [],
+               creatorSet: null,
+               companions: {}
+             }, OE.h, uE)
+           }(EE, EE.achOwnAll, lE, CE);
+           else {
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1843-L1896` → after: `L2035-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2035-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2035-L2043) · [Before (L1843-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1843-L1896)

```diff
-               ("decl" === te.type || "atrule" === te.type && !te.nodes) && te === ee.last && !ee.raws.semicolon || (te.source && te.source.end ? (Ye.source = this.sourcePath(te), Ye.original.line = te.source.end.line, Ye.original.column = te.source.end.column - 1, Ye.generated.li … [truncated]
-             }
-           }))
-         }
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ee => ee.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let ee = this.mapOpts.annotation;
-           return ("undefined" === typeof ee || !0 === ee) && (!this.previous().length || this.previous().some((ee => ee.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
- ... (38 more removed lines; see GitHub link above)
+               for (const OE of mE) delete uE[OE];
+               const pE = mE.filter((EE => OE.h.givesClaimAt(EE, XE))),
+                 lE = pE.filter((EE => OE.h.isClaimableIn(EE, [])));
+               return {
+                 ...EE,
+                 hasRecord: EE.xp > 0 || Object.keys(EE.unlocks).length > 0,
+                 claims: uE,
+                 unclaimed: pE,
+                 claimable: lE
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1898-L1902` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2045) · [Before (L1898-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1898-L1902)

```diff
-             }
-           }));
-           else if (this.css) {
-             let ee = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(ee, this.css)
+             }(mE, lE, CE) : mE
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1904-L1916` → after: `L2047-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2047-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2047-L2087) · [Before (L1904-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1904-L1916)

```diff
-         }
-         sourcePath(ee) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ee.source.input.from) : this.toUrl(this.path(ee.source.input.from))
-         }
-         toBase64(ee) {
-           return Buffer ? Buffer.from(ee).toString("base64") : window.btoa(unescape(encodeURIComponent(ee)))
-         }
-         toFileUrl(ee) {
-           let Pe = this.memoizedFileURLs.get(ee);
-           if (Pe) return Pe;
-           if (Ye) {
-             let Pe = Ye(ee).toString();
-             return this.memoizedFileURLs.set(ee, Pe), Pe
+           return null !== uE && void 0 !== uE && uE.showcase ? {
+             ...UE,
+             showcase: uE.showcase
+           } : UE
+         }), [EE, XE, CE]);
+       if (!mE) return {
+         snapshot: IE,
+         saveShowcase: null,
+         claims: null
+       };
+       const cE = EE => {
+           const mE = UE.current;
+           mE && lE((XE => EE((null === XE || void 0 === XE ? void 0 : XE.over) === mE ? XE : {
+             over: mE,
+             showcase: null,
+             claimed: []
+ ... (25 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1931-L1939` → after: `L2102-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2102-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2102-L2105) · [Before (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1931-L1939)

```diff
-       if (oP) return TP;
-       oP = 1;
-       let ee = zN();
-       class Pe extends ee {
-         constructor(ee) {
-           super(ee), this.type = "comment"
-         }
-       }
-       return TP = Pe, Pe.default = Pe, TP
+       const [EE, mE] = (0, uE.useState)(pE.C);
+       return (0, uE.useEffect)((() => (0, OE.c)((() => {
+         mE((0, pE.C)())
+       }))), []), EE
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1941-L10153` → after: `L2107-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2107-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2107-L2112) · [Before (L1941-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L1941-L10153)

```diff
- 
-     function AN() {
-       if (GP) return gP;
-       GP = 1;
-       let ee, Pe, Ne, Me, {
-           isClean: qe,
-           my: ye
-         } = ZN(),
-         Ye = WN(),
-         te = pN(),
-         le = zN();
- 
-       function se(ee) {
-         return ee.map((ee => (ee.nodes && (ee.nodes = se(ee.nodes)), delete ee.source, ee)))
-       }
- 
- ... (8197 more removed lines; see GitHub link above)
+   },
+   44073: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(86);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10156-L10262` → after: `L2115-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2115-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2115-L2161) · [Before (L10156-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L10156-L10262)

```diff
-       return ee.type == WY.IncrementalSnapshot && (ee.data.source == kY.TouchMove || ee.data.source == kY.MouseInteraction && ee.data.type == DY.TouchStart)
-     }
-     class ll {
-       constructor(ee, Pe) {
-         var Ne = this;
-         if (ye(this, "wrapper"), ye(this, "iframe"), ye(this, "UNSAFE_replayCanvas", !1), ye(this, "service"), ye(this, "speedService"), ye(this, "config"), ye(this, "usingVirtualDom", !1), ye(this, "virtualDom", new Sy), ye(this, "mouse"), ye(this, "mouseTail", null), ye(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const Pe of [this.mouseTail, this.iframe]) Pe && (Pe.setAttribute("width", String(ee.width)), Pe.setAttribute("height", String(ee.height)))
-           })), ye(this, "applyEventsSynchronously", (ee => {
-             for (const Pe of ee) {
-               switch (Pe.type) {
-                 case WY.DomContentLoaded:
-                 case WY.Load:
-                   continue;
-                 case WY.FullSnapshot:
-                 case WY.Meta:
- ... (91 more removed lines; see GitHub link above)
+       let {
+         pages: mE,
+         bodyRef: XE,
+         innerRef: OE,
+         tabsRef: pE,
+         mountedCount: lE,
+         lastMounted: UE,
+         placeFocused: DE
+       } = EE;
+       const qE = (0, uE.useRef)(new Map),
+         [CE, IE] = (0, uE.useState)(null),
+         cE = (0, uE.useRef)(CE),
+         LE = (0, uE.useRef)(0),
+         [ME, eE] = (0, uE.useState)(mE[0]),
+         AE = null !== CE && void 0 !== CE ? CE : mE.includes(ME) ? ME : mE[0],
+         PE = (0, uE.useRef)(DE);
+ ... (31 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10264-L10342` → after: `L2163-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2163-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2163-L2190) · [Before (L10264-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L10264-L10342)

```diff
-         this.config = Object.assign({}, Me, Pe), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(AY.Resize, this.handleResize), this.setupDom();
-         for (const ye of this.config.plugins || []) ye.getMirror && ye.getMirror({
-           nodeMirror: this.mirror
-         });
-         this.emitter.on(AY.Flush, (() => {
-           if (this.usingVirtualDom) {
-             const Ne = {
-               mirror: this.mirror,
-               applyCanvas: (ee, Pe, Ne) => {
-                 el({
-                   event: ee,
-                   mutation: Pe,
-                   target: Ne,
-                   imageMap: this.imageMap,
-                   canvasEventMap: this.canvasEventMap,
-                   errorHandler: this.warnCanvasMutationFailed.bind(this)
- ... (63 more removed lines; see GitHub link above)
+       (0, uE.useLayoutEffect)((() => {
+         null === cE.current || mE.includes(cE.current) || bE()
+       })), (0, uE.useLayoutEffect)((() => {
+         const EE = cE.current;
+         null !== EE && (null === UE || mE.indexOf(UE) < mE.indexOf(EE)) && JE(EE)
+       }), [lE]), (0, uE.useEffect)((() => {
+         const EE = new ResizeObserver(TE);
+         return EE.observe(XE.current), EE.observe(OE.current), () => {
+           EE.disconnect()
+         }
+       }), []);
+       const HE = (0, uE.useRef)(new Map);
+       return {
+         lit: AE,
+         held: CE,
+         jumpTo: EE => {
+ ... (12 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10344-L10876` → after: `L2192-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2192-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2192-L2194) · [Before (L10344-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L10344-L10876)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (517 more removed lines; see GitHub link above)
+           onClick: EE => {
+             var mE;
+             null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L10878-L11074` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2196) · [Before (L10878-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L10878-L11074)

```diff
-           qe = [],
-           ye = ee => {
-             var Pe, ye;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let Ye = Ne.WU(ee.parentId);
-             if (!Ye) return ee.node.type === nY.Document ? this.newDocumentQueue.push(ee) : qe.push(ee);
-             ee.node.isShadow && (XY(Ye) || Ye.attachShadow({
-               mode: "open"
-             }), Ye = Ye.shadowRoot);
-             let te = null,
-               le = null;
-             if (ee.previousId && (te = Ne.WU(ee.previousId)), ee.nextId && (le = Ne.WU(ee.nextId)), (ee => {
-                 let Pe = null;
-                 return ee.nextId && (Pe = Ne.WU(ee.nextId)), null !== ee.nextId && void 0 !== ee.nextId && -1 !== ee.nextId && !Pe
-               })(ee)) return qe.push(ee);
-             if (ee.node.rootId && !Ne.WU(ee.node.rootId)) return;
- ... (181 more removed lines; see GitHub link above)
+           onFocus: EE => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L11076-L11239` → after: `L2198-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L2198-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/344.js#L2198-L2200) · [Before (L11076-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/344.js#L11076-L11239)

```diff
-             return ee && (null == (Pe = ee.selection) ? void 0 : Pe.addRange(ee.range))
-           }))
-         } catch (Pe) {}
-       }
-       applyStyleSheetMutation(ee) {
-         var Pe;
-         let Ne = null;
-         ee.styleId ? Ne = this.styleMirror.getStyle(ee.styleId) : ee.id && (Ne = (null == (Pe = this.mirror.WU(ee.id)) ? void 0 : Pe.sheet) || null), Ne && (ee.source === kY.StyleSheetRule ? this.applyStyleSheetRule(ee, Ne) : ee.source === kY.StyleDeclaration && this.applyStyleDe … [truncated]
-       }
-       applyStyleSheetRule(ee, Pe) {
-         var Ne, Me, qe, ye;
-         if (null == (Ne = ee.adds) || Ne.forEach((ee => {
-             let {
-               rule: Ne,
-               index: Me
-             } = ee;
- ... (148 more removed lines; see GitHub link above)
+             const XE = null === cE.current ? null : qE.current.get(cE.current);
+             !XE || XE.contains(EE.target) || null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L4)

```diff
-   43598: (ee, Pe, Ne) => {
+   44092: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L45` → after: `L11-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L11-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L11-L65) · [Before (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L8-L45)

```diff
-     Ne(7968), Ne(9676), Ne(9653);
-     var Me = Ne(64),
-       qe = Ne(1535),
-       ye = Ne(7868),
-       Ye = Ne(1874),
-       te = Ne(1982),
-       le = Ne(2028),
-       se = Ne(1974),
-       Qe = Ne(2058),
-       xe = Ne(9672),
-       Re = Ne(7958),
-       Le = Ne(9692),
-       me = Ne(1623),
-       he = Ne(1838),
-       ue = Ne(1458),
-       He = Ne(1373),
- ... (22 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(1394),
+       lE = XE(1530),
+       UE = XE(2018),
+       DE = XE(43983),
+       qE = XE(43976),
+       CE = XE(44070),
+       IE = XE(44075),
+       cE = XE(44045),
+       LE = XE(44082),
+       ME = XE(44052),
+       eE = XE(41578),
+       AE = XE(44094),
+       PE = XE(38592),
+ ... (39 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L47-L72` → after: `L67-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L67-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L67-L113) · [Before (L47-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L47-L72)

```diff
-       return Ne
-     }
-     var ke = Ne(1411);
-     const De = 40,
-       Je = (0, Me.memo)((function(ee) {
-         let {
-           name: Pe,
-           assets: Ne,
-           picked: Me,
-           onPick: qe
-         } = ee;
-         const ye = (0, de.m)(Pe) ? ze(Pe) : Pe;
-         return (0, ke.jsx)("button", {
-           type: "button",
-           className: Xe()("CreatorProductIconTile", {
-             CreatorProductIconTilePicked: Me
- ... (10 more removed lines; see GitHub link above)
+     };
+ 
+     function bE() {
+       const EE = (0, qE.g)(),
+         mE = !0 === EE.hidden;
+       (0, uE.useEffect)((() => {
+         mE && pE.f.openPage(OE.o.SETTINGS)
+       }), [mE]);
+       const XE = (0, qE.h)(),
+         lE = (0, LE.d)(),
+         [DE] = (0, uE.useState)(AE.f);
+       (0, uE.useEffect)((() => {
+         (0, UE.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, AE.b)()
+       }), []);
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L75-L100` → after: `L116-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L116-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L116-L142) · [Before (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L75-L100)

```diff
-       }));
- 
-     function ve(ee) {
-       let {
-         names: Pe,
-         assets: Ne,
-         picked: Me,
-         onPick: qe
-       } = ee;
-       const ye = (0, Se.b)();
-       return (0, ke.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (ye ? Pe : Pe.slice(0, De)).map((ee => (0, ke.jsx)(Je, {
-           name: ee,
-           assets: Ne,
-           picked: ee === Me,
- ... (10 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function hE(EE) {
+       let {
+         children: mE
+       } = EE;
+       const {
+         hidden: XE
+       } = (0, qE.g)();
+       return !0 === XE ? null : (0, oE.jsx)(oE.Fragment, {
+         children: mE
+       })
+     }
+     async function jE(EE) {
+       if (!DE.achievementClientState.setShowcase(EE)) throw new Error("The showcase request wasn't sent")
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L104-L295` → after: `L146-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L146-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L146-L171) · [Before (L104-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L104-L295)

```diff
-       } = (0, qe.D)(), [te, le] = (0, Me.useState)((() => (0, de.m)(Pe) ? "symbols" : "items")), [se, Qe] = (0, Me.useState)(""), xe = function(ee) {
-         return ze(ee.toLowerCase()).replace(/\s+/g, " ").trim()
-       }(se), Re = "" !== xe, {
-         shown: Le,
-         total: me
-       } = (0, Me.useMemo)((() => function(ee, Pe) {
-         if ("" === Pe) {
-           const Pe = "items" === ee ? (0, de.e)() : je.h;
-           return {
-             shown: "items" === ee ? Pe.slice(0, Ke) : Pe,
-             total: Pe.length
-           }
-         }
-         const Ne = We((0, de.e)(), Pe),
-           Me = We(je.h, Pe),
-           qe = [];
- ... (176 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), ME = {
+         claims: OE,
+         saveShowcase: uE,
+         rarities: (0, qE.d)(),
+         friends: pE
+       };
+       return (0, oE.jsx)(PE.b, {
+         className: "AchievementsMenu",
+         children: (0, oE.jsxs)("div", {
+           className: "AchievementsMenuInner",
+           children: [(0, oE.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, oE.jsx)(cE.b, {
+               level: mE.level,
+               wide: !0
+             }), OE && (0, oE.jsx)(IE.c, {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L297-L418` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L173-L177) · [Before (L297-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L297-L418)

```diff
-           }), (0, ke.jsx)(ne.f, {
-             label: He("creatorMonetise:nameLabel"),
-             problem: xe("name"),
-             children: (0, ke.jsx)(Fe.b, {
-               className: "CreatorProductEditorInput",
-               defaultValue: ye.name,
-               maxLength: Le.o,
-               placeholderText: He(`creatorMonetise:namePlaceholder_${Pe}`),
-               onValueChange: ee => {
-                 if (!le) return void Re({
-                   name: ee
-                 });
-                 const Pe = (0, Ae.m)(ee);
-                 Xe.current && (Xe.current.value = Pe), Re({
-                   name: ee,
-                   sku: Pe
- ... (106 more removed lines; see GitHub link above)
+           }), (0, oE.jsx)(CE.b, {
+             snapshot: mE,
+             context: ME,
+             openOnKey: UE,
+             tabsInMenuBar: DE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L423-L743` → after: `L182-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L182-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L182-L197) · [Before (L423-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L423-L743)

```diff
-     var Oe = Ne(9956),
-       ce = Ne(9679);
- 
-     function ae(ee) {
-       let {
-         kind: Pe,
-         game: Ne,
-         product: ye,
-         assets: Ye,
-         onSaved: te,
-         close: le
-       } = ee;
-       const {
-         t: se
-       } = (0, qe.D)(), {
-         userContext: Qe
- ... (305 more removed lines; see GitHub link above)
+   },
+   44094: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       f: () => lE,
+       g: () => pE
+     });
+     const uE = 5e3;
+     let OE = null;
+ 
+     function pE(EE) {
+       OE = {
+         key: EE,
+         atMs: performance.now()
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L746-L888` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L200-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/345.js#L200-L204) · [Before (L746-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/345.js#L746-L888)

```diff
-       const {
-         t: ee
-       } = (0, qe.D)();
-       return (0, ke.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, ke.jsx)("p", {
-           children: ee("creatorMonetise:enableLine")
-         }), (0, ke.jsxs)(se.m, {
-           to: Qe.w.monetise,
-           children: [(0, ke.jsx)(Ye.b, {
-             name: "sparkle"
-           }), ee("creatorMonetise:enableButton")]
-         })]
-       })
-     }
- 
- ... (127 more removed lines; see GitHub link above)
+       return OE && performance.now() - OE.atMs < uE ? OE.key : null
+     }
+ 
+     function UE() {
+       OE = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/346.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/346.js#L5)

```diff
-   43615: (ee, Pe, Ne) => {
+   44098: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/346.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/346.js#L7-L24)

```diff
-       FirebaseError: () => Me.b,
-       SDK_VERSION: () => Me.e,
-       _DEFAULT_ENTRY_NAME: () => Me.i,
-       eT: () => Me.k,
-       _addOrOverwriteComponent: () => Me.l,
-       _apps: () => Me.p,
-       _clearComponents: () => Me.q,
-       _components: () => Me.t,
-       _getProvider: () => Me.u,
-       _registerComponent: () => Me.v,
-       _removeServiceInstance: () => Me.w,
-       deleteApp: () => Me.x,
-       getApp: () => Me.A,
-       getApps: () => Me.z,
-       initializeApp: () => Me.C,
-       onLog: () => Me.D,
- ... (2 more removed lines; see GitHub link above)
+       BloxdInformation: () => LE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L26-L27` → after: `L8-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L8-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/346.js#L8-L152) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/346.js#L26-L27)

```diff
-     var Me = Ne(43619);
-     (0, Me.F)("firebase", "9.23.0", "app")
+     var uE = XE(1530),
+       OE = XE(86),
+       pE = XE(129),
+       lE = XE(1991),
+       UE = XE(848),
+       DE = XE(1897),
+       qE = XE(1412);
+     const CE = (0, OE.lazy)((() => Promise.all([XE.e(178), XE.e(700)]).then((() => XE(10019))))),
+       IE = (0, OE.lazy)((() => XE.e(181).then((() => XE(10036)))));
+ 
+     function cE() {
+       return (0, qE.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, qE.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L30)

```diff
-   43632: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       B: () => Re,
-       D: () => oe,
-       G: () => me,
-       I: () => ue,
-       L: () => Ke,
-       M: () => Xe,
-       Q: () => de,
-       T: () => he,
-       U: () => He,
-       Y: () => De,
-       ab: () => ke,
-       bb: () => Ve,
-       c: () => Le,
-       e: () => Ze,
- ... (10 more removed lines; see GitHub link above)
+   44107: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       blankPhotoCode: () => DE,
+       reportBlankPhoto: () => qE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L32-L195` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/347.js#L9-L16) · [Before (L32-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/347.js#L32-L195)

```diff
-     const Me = function(ee) {
-         const Pe = [];
-         let Ne = 0;
-         for (let Me = 0; Me < ee.length; Me++) {
-           let qe = ee.charCodeAt(Me);
-           qe < 128 ? Pe[Ne++] = qe : qe < 2048 ? (Pe[Ne++] = qe >> 6 | 192, Pe[Ne++] = 63 & qe | 128) : 55296 === (64512 & qe) && Me + 1 < ee.length && 56320 === (64512 & ee.charCodeAt(Me + 1)) ? (qe = 65536 + ((1023 & qe) << 10) + (1023 & ee.charCodeAt(++Me)), Pe[Ne++] = qe >> 1 … [truncated]
-         }
-         return Pe
-       },
-       qe = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (148 more removed lines; see GitHub link above)
+     var uE = XE(2433),
+       OE = XE(1661),
+       pE = XE(129),
+       lE = XE(992),
+       UE = XE(6894);
+ 
+     function DE(EE, mE, XE, uE, OE) {
+       return `${EE}-${mE}-${null===XE?"noloss":XE>=uE?"loss_photo":`loss_${(0,UE.h)(uE-XE)}`}-${OE}`
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L198-L1232` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/347.js#L19-L24) · [Before (L198-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/347.js#L198-L1232)

```diff
-     function me() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function he() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(me())
-     }
- 
-     function ue() {
-       const ee = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof ee && void 0 !== ee.id
-     }
- 
-     function He() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
-     }
- ... (1019 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE, UE) {
+       var qE, CE;
+       const IE = (0, pE.getOperatingSystem)(),
+         cE = "ios" === IE ? `ios_${(0,lE.c)()}` : IE,
+         LE = DE(null !== (qE = null === (CE = (0, OE.fb)().gameRender()) || void 0 === CE ? void 0 : CE.renderer) && void 0 !== qE ? qE : "unknown", cE, UE, XE, mE);
+       (0, uE.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${EE} times on ${(0,pE.getBrowserName)()}, then ${mE}`), LE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L5)

```diff
-   43646: (ee, Pe, Ne) => {
+   44749: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L7-L18` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L6-L12) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L7-L18)

```diff
-       getAnalytics: () => fP,
-       getGoogleAnalyticsClientId: () => cP,
-       initializeAnalytics: () => IP,
-       isSupported: () => iP,
-       logEvent: () => NN,
-       setAnalyticsCollectionEnabled: () => eN,
-       setConsent: () => MN,
-       setCurrentScreen: () => OP,
-       setDefaultEventParameters: () => PN,
-       setUserId: () => aP,
-       setUserProperties: () => bP,
-       settings: () => BP
+       RESET_AFTER_PICK_MS: () => bE,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => eE,
+       chromiumMajorOf: () => oE,
+       pageGpuClass: () => JE,
+       resetStaleWebGpuOff: () => yE,
+       scheduleWebGpuOffReset: () => hE,
+       webGpuOffResetSkip: () => PE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L20-L37` → after: `L14-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L14-L39) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L20-L37)

```diff
-     var Me = Ne(43619),
-       qe = Ne(43641),
-       ye = Ne(43632),
-       Ye = Ne(43626);
-     let te, le;
-     const se = new WeakMap,
-       Qe = new WeakMap,
-       xe = new WeakMap,
-       Re = new WeakMap,
-       Le = new WeakMap;
-     let me = {
-       get(ee, Pe, Ne) {
-         if (ee instanceof IDBTransaction) {
-           if ("done" === Pe) return Qe.get(ee);
-           if ("objectStoreNames" === Pe) return ee.objectStoreNames || xe.get(ee);
-           if ("store" === Pe) return Ne.objectStoreNames[1] ? void 0 : Ne.objectStore(Ne.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(452),
+       OE = XE(2280),
+       pE = XE(974),
+       lE = XE(129),
+       UE = XE(848),
+       DE = XE(817),
+       qE = XE(826),
+       CE = XE(51),
+       IE = XE(803),
+       cE = XE(1081),
+       LE = XE(1074),
+       ME = XE(41268);
+     const eE = {
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L39-L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L41) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L39-L41)

```diff
-       set: (ee, Pe, Ne) => (ee[Pe] = Ne, !0),
-       has: (ee, Pe) => ee instanceof IDBTransaction && ("done" === Pe || "store" === Pe) || Pe in ee
-     };
+       AE = 134;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L44-L53` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L44-L50) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L44-L53)

```diff
-       return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (le || (le = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
-         for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
-         return ee.apply(Xe(this), Ne), He(se.get(this))
-       } : function() {
-         for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
-         return He(ee.apply(Xe(this), Ne))
-       } : function(Pe) {
-         for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
-         const ye = ee.call(Xe(this), Pe, ...Me);
-         return xe.set(ye, Pe.sort ? Pe.sort() : [Pe]), He(ye)
+       if (EE.override()) return "override";
+       if (EE.heldBack()) return "webgl_holdback";
+       const mE = EE.os();
+       if ("ios" === mE) return "ios";
+       if ("windows" === mE) {
+         const mE = EE.chromiumMajor();
+         if (null !== mE && mE <= AE) return "win_old_chromium"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L55-L178` → after: `L52-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L52-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L52-L69) · [Before (L55-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L55-L178)

```diff
-     }
- 
-     function ue(ee) {
-       return "function" === typeof ee ? he(ee) : (ee instanceof IDBTransaction && function(ee) {
-         if (Qe.has(ee)) return;
-         const Pe = new Promise(((Pe, Ne) => {
-           const Me = () => {
-               ee.removeEventListener("complete", qe), ee.removeEventListener("error", ye), ee.removeEventListener("abort", ye)
-             },
-             qe = () => {
-               Pe(), Me()
-             },
-             ye = () => {
-               Ne(ee.error || new DOMException("AbortError", "AbortError")), Me()
-             };
-           ee.addEventListener("complete", qe), ee.addEventListener("error", ye), ee.addEventListener("abort", ye)
- ... (108 more removed lines; see GitHub link above)
+       if (!0 === EE.stored(IE.J)) return "intel_gen9";
+       const XE = EE.stored(IE.K);
+       if (!0 === XE || EE.oldIntelSeen()) return "old_intel";
+       const uE = EE.stored(IE.F);
+       if ("string" === typeof uE || !0 === uE) return "gpu_class_verdict";
+       if (!0 === EE.stored(IE.Q)) return "webgl_family";
+       const OE = EE.gpuClass();
+       if (null === OE) return "unknown";
+       if (ME.i.has(OE) || "android_qualcomm" === OE && EE.androidApp()) return "xU";
+       if ("windows_intel_unknown" === OE && !1 !== XE) return "windows_intel_unprobed";
+       if ("windows" === mE && ("other" === OE || "windows_amd" === OE)) {
+         const mE = EE.gpuNames();
+         if (null === mE) return "unknown";
+         if ("other" === OE && "qualcomm" === (0, lE.normaliseGpuVendor)(mE.vendor)) return "windows_qualcomm";
+         const XE = (0, pE.o)(mE.renderer);
+         if ("windows_amd" === OE && void 0 !== XE && ME.f.has(XE)) return "vega_igpu"
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L182-L213` → after: `L73-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L73-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L73-L81) · [Before (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L182-L213)

```diff
-       let {
-         refreshToken: Ne
-       } = Pe;
-       const Me = Ue(ee);
-       return Me.append("Authorization", function(ee) {
-         return `${We} ${ee}`
-       }(Ne)), Me
-     }
-     async function Ee(ee) {
-       const Pe = await ee();
-       return Pe.status >= 500 && Pe.status < 600 ? ee() : Pe
-     }
- 
-     function Te(ee) {
-       return new Promise((Pe => {
-         setTimeout(Pe, ee)
- ... (16 more removed lines; see GitHub link above)
+       const XE = null === mE || void 0 === mE ? void 0 : mE.find((EE => {
+         let {
+           brand: mE
+         } = EE;
+         return "Chromium" === mE
+       }));
+       if (void 0 !== XE) {
+         const EE = Number.parseInt(XE.version, 10);
+         return Number.isFinite(EE) ? EE : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L215-L245` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L83-L85) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L215-L245)

```diff
-     }
- 
-     function Ge(ee) {
-       return `${ee.appName}!${ee.appId}`
-     }
-     const re = new Map;
- 
-     function Be(ee, Pe) {
-       const Ne = Ge(ee);
-       Ce(Ne, Pe),
-         function(ee, Pe) {
-           const Ne = Ie();
-           Ne && Ne.postMessage({
-             key: ee,
-             fid: Pe
-           });
- ... (15 more removed lines; see GitHub link above)
+       if (/\b(Firefox|FxiOS|Edge)\//.test(EE)) return null;
+       const uE = /\bChrome\/(\d+)/.exec(EE);
+       return null === uE ? null : Number.parseInt(uE[1], 10)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L249` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L89-L91) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L249)

```diff
-       0 === re.size && fe && (fe.close(), fe = null)
+       var EE;
+       const mE = (0, DE.j)();
+       return "windows" === (0, lE.getOperatingSystem)() ? null === mE ? null : (0, pE.s)(mE) : (0, pE.p)(null !== (EE = null === mE || void 0 === mE ? void 0 : mE.vendor) && void 0 !== EE ? EE : "")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L251-L252` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L93) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L251-L252)

```diff
-     const Oe = "firebase-installations-store";
-     let ce = null;
+     const TE = 2592e6;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L255-L271` → after: `L96-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L96-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L96-L128) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L255-L271)

```diff
-       return ce || (ce = function(ee, Pe) {
-         let {
-           blocked: Ne,
-           upgrade: Me,
-           blocking: qe,
-           terminated: ye
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Ye = indexedDB.open(ee, Pe),
-           te = He(Ye);
-         return Me && Ye.addEventListener("upgradeneeded", (ee => {
-           Me(He(Ye.result), ee.oldVersion, ee.newVersion, He(Ye.transaction))
-         })), Ne && Ye.addEventListener("blocked", (() => Ne())), te.then((ee => {
-           ye && ee.addEventListener("close", (() => ye())), qe && ee.addEventListener("versionchange", (() => qe()))
-         })).catch((() => {})), te
-       }("firebase-installations-database", 1, {
-         upgrade: (ee, Pe) => {
- ... (1 more removed lines; see GitHub link above)
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, ME.Q)(),
+           heldBack: () => cE.f,
+           os: lE.getOperatingSystem,
+           chromiumMajor: () => {
+             var EE;
+             const mE = null === (EE = navigator.userAgentData) || void 0 === EE ? void 0 : EE.brands;
+             return oE(navigator.userAgent, mE)
+           },
+           stored: EE => CE.f.getItem(EE),
+           oldIntelSeen: qE.q,
+           gpuClass: JE,
+           androidApp: () => "mobileAndroid" === UE.siteUsed,
+           gpuNames: DE.j
+         },
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L273-L432` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L130-L132) · [Before (L273-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L273-L432)

```diff
-       })), ce
-     }
-     async function be(ee, Pe) {
-       const Ne = Ge(ee),
-         Me = (await ae()).transaction(Oe, "readwrite"),
-         qe = Me.objectStore(Oe),
-         ye = await qe.get(Ne);
-       return await qe.put(Pe, Ne), await Me.done, ye && ye.fid === Pe.fid || Be(ee, Pe.fid), Pe
-     }
-     async function eP(ee) {
-       const Pe = Ge(ee),
-         Ne = (await ae()).transaction(Oe, "readwrite");
-       await Ne.objectStore(Oe).delete(Pe), await Ne.done
-     }
-     async function PP(ee, Pe) {
-       const Ne = Ge(ee),
- ... (144 more removed lines; see GitHub link above)
+         if ("unknown" === mE) return mE;
+         if (null !== mE) return eE[mE];
+         CE.f.removeItem(uE.Sc), (0, LE.c)()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L435-L449` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L135-L138) · [Before (L435-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L435-L449)

```diff
-           installation: {
-             sdkVersion: ze,
-             appId: Ne.appId
-           }
-         },
-         le = {
-           method: "POST",
-           headers: ye,
-           body: JSON.stringify(te)
-         },
-         se = await Ee((() => fetch(qe, le)));
-       if (se.ok) {
-         return Ae(await se.json())
-       }
-       throw await ne("Generate Auth Token", se)
+         at: mE,
+         reset: OE
+       };
+       return CE.f.setItem(uE.Wc, pE), OE ? "reset" : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L451-L915` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L140-L141) · [Before (L451-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L451-L915)

```diff
-     async function tP(ee) {
-       let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Me = await PP(ee.appConfig, (Me => {
-         if (!sP(Me)) throw Je.create("not-registered");
-         const qe = Me.authToken;
-         if (!Ne && function(ee) {
-             return 2 === ee.requestStatus && ! function(ee) {
-               const Pe = Date.now();
-               return Pe < ee.creationTime || ee.creationTime + ee.expiresIn < Pe + ke
-             }(ee)
-           }(qe)) return Me;
-         if (1 === qe.requestStatus) return Pe = async function(ee, Pe) {
-           let Ne = await lP(ee.appConfig);
-           for (; 1 === Ne.authToken.requestStatus;) await Te(100), Ne = await lP(ee.appConfig);
-           const Me = Ne.authToken;
-           return 0 === Me.requestStatus ? tP(ee, Pe) : Me
- ... (449 more removed lines; see GitHub link above)
+     const bE = 2e4;
+     let HE = !1;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L918-L921` → after: `L144-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/348.js#L144-L154) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/348.js#L918-L921)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.A)();
-       ee = (0, ye.D)(ee);
-       const Pe = (0, Me.u)(ee, hP);
-       return Pe.isInitialized() ? Pe.getImmediate() : IP(ee)
+       HE || (HE = !0, setTimeout((() => {
+         try {
+           const EE = yE();
+           null !== EE && (0, OE.g)({
+             id: "device.webgpu_off_reset",
+             value: EE
+           })
+         } catch (EE) {
+           console.error("The WebGPU setting's off reset failed", EE)
+         }
+       }), bE))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L5-L4026` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L68) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/349.js#L5-L4026)

```diff
-     43649: (ee, Pe, Ne) => {
-         Ne.r(Pe), Ne.d(Pe, {
-           ActionCodeOperation: () => Re,
-           ActionCodeURL: () => cP,
-           AuthCredential: () => EP,
-           AuthErrorCodes: () => He,
-           EmailAuthCredential: () => CP,
-           EmailAuthProvider: () => bP,
-           FacebookAuthProvider: () => MN,
-           FactorId: () => le,
-           GithubAuthProvider: () => yN,
-           GoogleAuthProvider: () => qN,
-           OAuthCredential: () => IP,
-           OAuthProvider: () => NN,
-           OperationType: () => xe,
-           PhoneAuthCredential: () => OP,
- ... (4006 more removed lines; see GitHub link above)
+   53621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => uE
+     });
+     const uE = {
+       welcome: XE.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: XE.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: XE.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: XE.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: XE.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: XE.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: XE.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: XE.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: XE.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: XE.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: XE.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   43654: (ee, Pe, Ne) => {
+   53982: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => xe,
-       hashEmailForVenatus: () => Qe,
-       normaliseEmailForVenatus: () => se,
-       startVenatusHashedEmailId: () => Re
+       default: () => Ou
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L16` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L8-L72) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L11-L16)

```diff
-     var Me = Ne(1084),
-       qe = Ne(1199),
-       ye = Ne(1802),
-       Ye = Ne(6260),
-       te = Ne(29),
-       le = Ne(1464);
+     var uE = XE(53986),
+       OE = XE(54032),
+       pE = XE(54034),
+       lE = XE(86),
+       UE = XE(105),
+       DE = XE(54054),
+       qE = XE(54063),
+       CE = XE(7807),
+       IE = XE(54067),
+       cE = XE(2599),
+       LE = XE(54076),
+       ME = XE(54087),
+       eE = XE.n(ME),
+       AE = XE(54040),
+       PE = XE(54045),
+       oE = XE(2001),
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L18-L21` → after: `L74-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L74-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L74-L116) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L18-L21)

```diff
-     function se(ee) {
-       const Pe = ee.trim().toLowerCase(),
-         Ne = Pe.lastIndexOf("@");
-       return "gmail.com" !== Pe.slice(Ne + 1) ? Pe : `${Pe.slice(0,Ne).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     function YE(EE, mE) {
+       const XE = [],
+         uE = [];
+       for (const [, lE] of EE) {
+         const EE = mE - lE.lastMoved < wE;
+         if (XE.push({
+             pos: lE.head,
+             decoration: SE.b.widget({
+               widget: new VE(lE.colour, lE.playerName, EE),
+               side: 1
+             })
+           }), lE.anchor !== lE.head) {
+           const EE = Math.min(lE.anchor, lE.head),
+             mE = Math.max(lE.anchor, lE.head);
+           uE.push({
+             from: EE,
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L23-L25` → after: `L118-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L118-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L118-L176) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L23-L25)

```diff
-     async function Qe(ee) {
-       const Pe = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(se(ee)));
-       return (0, Ye.h)(new Uint8Array(Pe))
+     const kE = QE.I.define({
+       create: () => ({
+         cursors: new Map,
+         DX: SE.b.none
+       }),
+       update(EE, mE) {
+         let XE = EE.cursors,
+           uE = !1;
+         if (mE.docChanged) {
+           const EE = new Map;
+           for (const [uE, OE] of XE) EE.set(uE, {
+             ...OE,
+             anchor: mE.changes.mapPos(OE.anchor, 1),
+             head: mE.changes.mapPos(OE.head, 1)
+           });
+           XE = EE, uE = !0
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L27-L29` → after: `L178-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L178-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L178-L284) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L27-L29)

```diff
-     class xe {
-       constructor(ee, Pe, Ne) {
-         this.firebaseSdk = ee, this.setHashedEmail = Pe, this.clearHashedEmail = Ne, this.sentHash = null, this.latestUpdate = 0
+     const mm = QE.H.define(),
+       Xm = ["CodeLineFlash", "CodeLineFlashAgain"].map((EE => SE.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${EE} 1500ms ease-out`
+         }
+       }))),
+       um = [QE.I.define({
+         create: () => SE.b.none,
+         update(EE, mE) {
+           let XE = EE.map(mE.changes);
+           for (const uE of mE.effects)
+             if (uE.is(mm)) {
+               const EE = Xm[XE.iter().value === Xm[0] ? 1 : 0];
+               XE = null === uE.value ? SE.b.none : SE.b.set(EE.range(uE.value))
+             } return XE
+ ... (91 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L31-L35` → after: `L286-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L286-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L286-L352) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L31-L35)

```diff
-       async onLogin(ee) {
-         const Pe = ++this.latestUpdate,
-           Ne = (0, Me.k)(qe.p, ee) ? await this.emailOf(ee) : null,
-           ye = null === Ne ? null : await Qe(Ne);
-         Pe === this.latestUpdate && ye !== this.sentHash && (this.sentHash = ye, null === ye ? this.clearHashedEmail() : this.setHashedEmail(ye))
+     }
+     var lm = XE(5388),
+       Um = XE(1530);
+ 
+     function Dm(EE, mE) {
+       const {
+         t: XE
+       } = (0, Um.F)();
+       (0, HE.c)("CodeEditorInsertText", (uE => {
+         let {
+           text: OE,
+           focus: pE
+         } = uE;
+         const lE = EE.current,
+           UE = null !== lE && void 0 !== lE && lE.dom.isConnected ? function(EE, mE) {
+             if (!Em(EE)) return null;
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L37-L40` → after: `L354-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L354-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L354-L376) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L37-L40)

```diff
-       async emailOf(ee) {
-         var Pe, Ne;
-         const Me = null !== (Pe = await (null === (Ne = await this.firebaseSdk()) || void 0 === Ne ? void 0 : Ne.getCurrentUserEmail(ee))) && void 0 !== Pe ? Pe : null;
-         return null === Me && console.warn(`AD: The ${ee} login has no email to hash for Venatus`), Me
+       if ("FunctionDeclaration" === EE.name || "VariableDeclaration" === EE.name) return EE.getChildren("VariableDefinition");
+       const OE = "ExpressionStatement" === EE.name ? null === (XE = EE.getChild("AssignmentExpression")) || void 0 === XE ? void 0 : XE.firstChild : null;
+       return "VariableName" === (null === OE || void 0 === OE ? void 0 : OE.name) ? [OE] : "MemberExpression" === (null === OE || void 0 === OE ? void 0 : OE.name) && "globalThis." === mE(OE.from, OE.from + 11) && OE.lastChild ? [OE.lastChild] : []
+     }
+     var Im = XE(42089);
+     const cm = 3e3;
+ 
+     function Lm(EE) {
+       return EE >= 10 ? 5 * Math.round(EE / 5) : Math.max(1, Math.round(EE))
+     }
+ 
+     function Mm(EE) {
+       return EE < 10 ? Math.round(10 * EE) / 10 : EE < 1e3 ? Math.round(EE) : 100 * Math.round(EE / 100)
+     }
+ 
+     function em(EE) {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L45-L51` → after: `L387-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L387-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L387-L535) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L45-L51)

```diff
-       const ee = new xe((() => ye.bloxdSdkManager.firebase()), (ee => {
-           window.__VM.push(((Pe, Ne) => {
-             Ne.Instances.userIdentityManager.setUserHashedUserEmail(ee), console.log("AD: Gave Venatus the hashed email ID", ee)
-           }))
-         }), (() => {
-           window.__VM.push(((ee, Pe) => {
-             Pe.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+       return Pm.c.get().getCurrentLanguageCode() === Pm.b.ENGLISH ? Am.m : new Map
+     }
+ 
+     function Tm(EE, mE) {
+       let {
+         agoMs: XE
+       } = EE;
+       if (null === XE || XE < 1e3) return mE("codeEditorWhatRan:justNow");
+       const {
+         unit: uE,
+         count: OE
+       } = em(XE);
+       return mE("s" === uE ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(OE)
+       })
+     }
+ ... (133 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L53` → after: `L537-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L537-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L537-L1012) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L53)

```diff
-         })),
+         }
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class Bm extends SE.o {
+       constructor(EE, mE) {
+         super(), this.text = EE, this.className = mE
+       }
+       eq(EE) {
+         return EE.text === this.text && EE.className === this.className
+       }
+       toDOM() {
+         const EE = document.createElement("span");
+         return EE.className = this.className, EE.textContent = this.text, EE
+ ... (460 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L55-L56` → after: `L1014-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1014-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L1014-L1271) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L55-L56)

```diff
-           ee.onLogin(Pe.type).catch((ee => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", ee)
+           const mE = UE.get(EE.line);
+           UE.set(EE.line, mE ? function(EE, mE) {
+             const [XE, uE] = AX(mE) > AX(EE) || AX(mE) === AX(EE) && mE.lastAt >= EE.lastAt ? [mE, EE] : [EE, mE];
+             return {
+               ...XE,
+               count: XE.kind === uE.kind ? XE.count + uE.count : XE.count,
+               lastAt: Math.max(XE.lastAt, uE.lastAt),
+               entryIds: [...XE.entryIds, ...uE.entryIds]
+             }
+           }(mE, EE) : EE)
+         };
+       let qE;
+       for (const CE of function(EE) {
+           const mE = LX(EE);
+           return EE.entries.filter((EE => EE.runId === mE))
+         }(EE)) {
+ ... (242 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L59-L60` → after: `L1332-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1332-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/350.js#L1332-L2088) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/350.js#L59-L60)

```diff
-         Ne = le.userContextManager.peekCurrentUserContext();
-       null !== Ne && Pe(Ne), te.l.subscribe("userContextUpdated", Pe)
+         initialSpacer: () => new iX(null),
+         domEventHandlers: {
+           mousedown: (EE, mE, XE) => {
+             const uE = ((EE, mE) => {
+               const {
+                 placed: XE,
+                 openLine: uE
+               } = EE.state.field(pE), OE = XE.find((EE => EE.lineNow === mE));
+               return !!OE && (EE.dispatch({
+                 effects: jX.of(uE === OE.line ? null : OE.line)
+               }), !0)
+             })(EE, EE.state.doc.lineAt(mE.from).number);
+             return uE && XE.preventDefault(), uE
+           }
+         }
+       })]
+ ... (741 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L4)

```diff
-   43666: (ee, Pe, Ne) => {
+   53986: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L76-L104` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L7-L8) · [Before (L76-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L76-L104)

```diff
-       cf: () => tM,
-       cg: () => BN,
-       db: () => ie,
-       dd: () => YP,
-       de: () => Fe,
-       e: () => Ye,
-       ed: () => ue,
-       fb: () => cP,
-       fc: () => PP,
-       ff: () => jN,
-       fg: () => hN,
-       g: () => Ze,
-       gb: () => aP,
-       gd: () => he,
-       ge: () => xe,
-       gg: () => UN,
- ... (13 more removed lines; see GitHub link above)
+       f: () => hm,
+       j: () => om,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L116-L144` → after: `L11-L12228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L11-L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L11-L12228) · [Before (L116-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L116-L144)

```diff
-       qb: () => MN,
-       qd: () => Se,
-       qg: () => XN,
-       rb: () => qN,
-       rc: () => Xe,
-       rd: () => Ae,
-       re: () => FN,
-       rg: () => CN,
-       sc: () => de,
-       sf: () => zN,
-       t: () => te,
-       te: () => rN,
-       tg: () => RN,
-       u: () => gP,
-       uf: () => YM,
-       v: () => rP,
- ... (13 more removed lines; see GitHub link above)
+       r: () => qE,
+       s: () => cm
+     });
+     var uE = XE(53995),
+       OE = XE(54004),
+       pE = XE(54020);
+     class lE {
+       constructor(EE, mE, XE, uE) {
+         this.state = EE, this.pos = mE, this.explicit = XE, this.view = uE, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(EE) {
+         let mE = (0, pE.db)(this.state).resolveInner(this.pos, -1);
+         for (; mE && EE.indexOf(mE.name) < 0;) mE = mE.parent;
+         return mE ? {
+           from: mE.from,
+           to: this.pos,
+ ... (12202 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L146-L684` → after: `L12230-L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR12230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L12230-L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L12230-L12253) · [Before (L146-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L146-L684)

```diff
-     const Me = -2147483648,
-       qe = 12,
-       ye = 12,
-       Ye = 4095,
-       te = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       le = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (523 more removed lines; see GitHub link above)
+ 
+     function dO() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [ZO.of(EE), tO, mp, Xp, Fm.of(!0)]
+     }
+ 
+     function aO(EE) {
+       return EE.startState.facet(ZO) != EE.state.facet(ZO)
+     }
+     const tO = rO({
+       above: !0,
+       markers(EE) {
+         let {
+           state: mE
+         } = EE, XE = mE.facet(ZO), OE = [];
+         for (let pE of mE.selection.Dc) {
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L686-L691` → after: `L12255-L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR12255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L12255-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L12255-L12258) · [Before (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L686-L691)

```diff
-       OP = {
-         BYTES: 16,
-         recipes: (ee, Pe) => ee.getUint32(Pe + 0, !0),
-         ingredients: (ee, Pe) => ee.getUint32(Pe + 4, !0),
-         craftAllTimes: (ee, Pe) => ee.getUint32(Pe + 8, !0),
-         flags: (ee, Pe) => ee.getUint32(Pe + 12, !0)
+       update(EE, mE) {
+         EE.transactions.some((EE => EE.selection)) && (mE.style.animationName = "cm-blink" == mE.style.animationName ? "cm-blink2" : "cm-blink");
+         let XE = aO(EE);
+         return XE && Ep(EE.state, mE), EE.docChanged || EE.selectionSet || XE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L693-L699` → after: `L12260-L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L12260-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L12260-L12261) · [Before (L693-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L693-L699)

```diff
-       cP = {
-         BYTES: 10,
-         item: (ee, Pe) => ee.getUint16(Pe + 0, !0),
-         recipe: (ee, Pe) => ee.getUint16(Pe + 2, !0),
-         produces: (ee, Pe) => ee.getUint16(Pe + 4, !0),
-         requires: (ee, Pe) => ee.getUint16(Pe + 6, !0),
-         flags: (ee, Pe) => ee.getUint8(Pe + 8)
+       mount(EE, mE) {
+         Ep(mE.state, EE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L702-L704` → after: `L12476-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR12476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L12476-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L12476-L12737) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L702-L704)

```diff
-         BYTES: 4,
-         amount: (ee, Pe) => ee.getUint16(Pe + 0, !0),
-         items: (ee, Pe) => ee.getUint16(Pe + 2, !0)
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+         8232: "line separator",
+         8237: "left-to-right override",
+         8238: "right-to-left override",
+         8294: "left-to-right isolate",
+ ... (246 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L707-L711` → after: `L12740-L13071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR12740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L12740-L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L12740-L13071) · [Before (L707-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L707-L711)

```diff
-         BYTES: 8,
-         amount: (ee, Pe) => ee.getUint32(Pe + 0, !0),
-         item: (ee, Pe) => ee.getUint16(Pe + 4, !0),
-         from: (ee, Pe) => ee.getUint16(Pe + 6, !0)
-       },
+         style: "cursor: crosshair"
+       };
+ 
+     function sp() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [mE, XE] = Sp[EE.key || "Alt"],
+         uE = dm.fromClass(class {
+           constructor(EE) {
+             this.view = EE, this.isDown = !1
+           }
+           set(EE) {
+             this.isDown != EE && (this.isDown = EE, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(EE) {
+ ... (316 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L713-L721` → after: `L13073-L13074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13073-L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13073-L13074) · [Before (L713-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L713-L721)

```diff
-         BYTES: 16,
-         serverId: (ee, Pe) => ee.getInt32(Pe + 0, !0),
-         len: (ee, Pe) => ee.getUint32(Pe + 4, !0),
-         kind: (ee, Pe) => ee.getUint16(Pe + 8, !0),
-         variation: (ee, Pe) => ee.getUint16(Pe + 10, !0),
-         pose: (ee, Pe) => ee.getUint8(Pe + 12),
-         meta: (ee, Pe) => ee.getUint8(Pe + 13),
-         mesh: (ee, Pe) => ee.getUint8(Pe + 14),
-         flags: (ee, Pe) => ee.getUint8(Pe + 15)
+         x: 0,
+         y: 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L724-L750` → after: `L13483-L13493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13483-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13483-L13493) · [Before (L724-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L724-L750)

```diff
-         BYTES: 104,
-         terrainOpaque: (ee, Pe) => ee.getUint32(Pe + 0, !0),
-         terrainTransparent: (ee, Pe) => ee.getUint32(Pe + 4, !0),
-         terrainPack: (ee, Pe) => ee.getUint32(Pe + 8, !0),
-         earthSky: (ee, Pe) => ee.getUint32(Pe + 12, !0),
-         skyMeshes: (ee, Pe) => ee.getUint32(Pe + 16, !0),
-         regular: (ee, Pe) => ee.getUint32(Pe + 20, !0),
-         thin: (ee, Pe) => ee.getUint32(Pe + 24, !0),
-         line: (ee, Pe) => ee.getUint32(Pe + 28, !0),
-         text: (ee, Pe) => ee.getUint32(Pe + 32, !0),
-         particles: (ee, Pe) => ee.getUint32(Pe + 36, !0),
-         terrainParts: (ee, Pe) => ee.getUint32(Pe + 40, !0),
-         terrainCompiling: (ee, Pe) => ee.getUint32(Pe + 44, !0),
-         ringCopiesMax: (ee, Pe) => ee.getUint32(Pe + 48, !0),
-         ringBusyWrites: (ee, Pe) => ee.getUint32(Pe + 52, !0),
-         glCalls: (ee, Pe) => ee.getUint32(Pe + 56, !0),
- ... (11 more removed lines; see GitHub link above)
+         class: "",
+         renderEmptyElements: !1,
+         elementStyle: "",
+         markers: () => uE.E.empty,
+         lineMarker: () => null,
+         widgetMarker: () => null,
+         lineMarkerChange: null,
+         initialSpacer: null,
+         updateSpacer: null,
+         domEventHandlers: {},
+         side: "before"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L752-L757` → after: `L13495-L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13495-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13495-L13759) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L752-L757)

```diff
-       NN = {
-         BYTES: 16,
-         fov: (ee, Pe) => ee.getFloat32(Pe + 0, !0),
-         baseFov: (ee, Pe) => ee.getFloat32(Pe + 4, !0),
-         aspect: (ee, Pe) => ee.getFloat32(Pe + 8, !0),
-         bodyHeading: (ee, Pe) => ee.getFloat32(Pe + 12, !0)
+       Il = uE.s.define();
+ 
+     function cl(EE) {
+       return [Ml(), Il.of({
+         ...Cl,
+         ...EE
+       })]
+     }
+     const Ll = uE.s.define({
+       combine: EE => EE.some((EE => EE))
+     });
+ 
+     function Ml(EE) {
+       let mE = [el];
+       return EE && !1 === EE.fixed && mE.push(Ll.of(!0)), mE
+     }
+ ... (249 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L759-L763` → after: `L13761-L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13761-L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13761-L13765) · [Before (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L759-L763)

```diff
-       MN = {
-         BYTES: 32,
-         eye: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
-         heading: (ee, Pe) => ee.getFloat32(Pe + 24, !0),
-         pitch: (ee, Pe) => ee.getFloat32(Pe + 28, !0)
+       lineMarkerChange: EE => EE.startState.facet(Hl) != EE.state.facet(Hl),
+       initialSpacer: EE => new hl(jl(EE, Sl(EE.state.doc.lines))),
+       updateSpacer(EE, mE) {
+         let XE = jl(mE.view, Sl(mE.view.state.doc.lines));
+         return XE == EE.number ? EE : new hl(XE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L765-L774` → after: `L13767-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13767-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13767-L13784) · [Before (L765-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L765-L774)

```diff
-       qN = {
-         BYTES: 56,
-         feet: (ee, Pe, Ne) => ee.getFloat64(Pe + 0 + 8 * Ne, !0),
-         eyeHeight: (ee, Pe) => ee.getFloat32(Pe + 24, !0),
-         heading: (ee, Pe) => ee.getFloat32(Pe + 28, !0),
-         headingIsDrawn: (ee, Pe) => ee.getUint32(Pe + 32, !0),
-         pitch: (ee, Pe) => ee.getFloat32(Pe + 36, !0),
-         lookHeading: (ee, Pe) => ee.getFloat32(Pe + 40, !0),
-         armourWorn: (ee, Pe) => ee.getUint32(Pe + 44, !0),
-         opacity: (ee, Pe) => ee.getFloat32(Pe + 48, !0)
+       domEventHandlers: EE.facet(Hl).domEventHandlers,
+       side: "before"
+     })));
+ 
+     function Ql() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Hl.of(EE), Ml(), zl]
+     }
+ 
+     function Sl(EE) {
+       let mE = 9;
+       for (; mE < EE;) mE = 10 * mE + 9;
+       return mE
+     }
+     const il = new class extends Ul {
+         constructor() {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L776-L804` → after: `L13786-L13794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13786-L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13786-L13794) · [Before (L776-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L776-L804)

```diff
-       yN = 32,
-       YN = 63,
-       tN = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (13 more removed lines; see GitHub link above)
+       sl = Dl.compute(["selection"], (EE => {
+         let mE = [],
+           XE = -1;
+         for (let uE of EE.selection.Dc) {
+           let OE = EE.doc.lineAt(uE.head).from;
+           OE > XE && (XE = OE, mE.push(il.range(OE)))
+         }
+         return uE.E.of(mE)
+       }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L806-L807` → after: `L13796-L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L13796-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L13796-L14269) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L806-L807)

```diff
-     function lN(ee, Pe, Ne, Me, qe) {
-       var ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De;
+     function Rl() {
+       return sl
+     }
+   },
+   54025: (EE, mE, XE) => {
+     XE.d(mE, {
+       A: () => fE,
+       D: () => ME,
+       e: () => uE,
+       i: () => LE,
+       m: () => lE,
+       n: () => CE,
+       r: () => qE,
+       u: () => BE,
+       w: () => KE
+     });
+ ... (458 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L809-L860` → after: `L14271-L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14271-L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14271-L14742) · [Before (L809-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L809-L860)

```diff
-         case 32:
-           return 4 === Me && (null === (ye = qe.tickEnd) || void 0 === ye || ye.call(qe, HP.tR(Pe, Ne)), !0);
-         case 33:
-           return 12 === Me && (null === (Ye = qe.entitySpawned) || void 0 === Ye || Ye.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
-         case 34:
-           return 12 === Me && (null === (te = qe.entityDespawned) || void 0 === te || te.call(qe, XP.serverId(Pe, Ne), XP.index(Pe, Ne), XP.kind(Pe, Ne)), !0);
-         case 39:
-           return !(Me < 20) && (null === (le = qe.changeBlockFail) || void 0 === le || le.call(qe, dP.pos(Pe, Ne, 0), dP.pos(Pe, Ne, 1), dP.pos(Pe, Ne, 2), dP.actual(Pe, Ne), dP.dataLen(Pe, Ne), Ne + 20, Me - 20), !0);
-         case 46:
-           return 0 === Me && (null === (se = qe.changeBlockFailEnd) || void 0 === se || se.call(qe), !0);
-         case 48:
-           return 20 === Me && (null === (Qe = qe.inventoryEvent) || void 0 === Qe || Qe.call(qe, VP.what(Pe, Ne), VP.value(Pe, Ne), VP.pos(Pe, Ne, 0), VP.pos(Pe, Ne, 1), VP.pos(Pe, Ne, 2), VP.block(Pe, Ne)), !0);
-         case 49:
-           return 4 === Me && (null === (xe = qe.heldItemChanged) || void 0 === xe || xe.call(qe, FP.item(Pe, Ne), FP.slot(Pe, Ne)), !0);
-         case 50:
-           return 16 === Me && (null === (Re = qe.shotDamage) || void 0 === Re || Re.call(qe, SP.target(Pe, Ne), SP.damage(Pe, Ne), SP.distance(Pe, Ne), SP.crit(Pe, Ne)), !0);
- ... (36 more removed lines; see GitHub link above)
+         case -2:
+           return XE < mE;
+         case -1:
+           return uE >= mE && XE < mE;
+         case 0:
+           return XE < mE && uE > mE;
+         case 1:
+           return XE <= mE && uE > mE;
+         case 2:
+           return uE > mE;
+         case 4:
+           return !0
+       }
+     }
+ 
+     function oE(EE, mE, XE, uE) {
+ ... (456 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L921` → after: `L14747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14747) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L921)

```diff
-       return QN.buffer !== ee.buffer && (QN = new Uint8Array(ee.buffer)), QN
+       return EE.children.some((EE => EE instanceof AE || !EE.type.isAnonymous || SE(EE)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L924-L927` → after: `L14751-L14765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14751-L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14751-L14765) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L924-L927)

```diff
-     function RN(ee, Pe, Ne) {
-       const Me = ee.bx(66, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint8(Me + 0, Ne), !0
+     function sE(EE, mE) {
+       if (!EE.isAnonymous || mE instanceof AE || mE.type != EE) return 1;
+       let XE = iE.get(mE);
+       if (null == XE) {
+         XE = 1;
+         for (let uE of mE.children) {
+           if (uE.type != EE || !(uE instanceof ME)) {
+             XE = 1;
+             break
+           }
+           XE += sE(EE, uE)
+         }
+         iE.set(mE, XE)
+       }
+       return XE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L930-L933` → after: `L14768-L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14768-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14768-L14797) · [Before (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L930-L933)

```diff
-     function LN(ee, Pe, Ne) {
-       const Me = ee.bx(67, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function RE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       let qE = 0;
+       for (let LE = uE; LE < OE; LE++) qE += sE(EE, mE[LE]);
+       let CE = Math.ceil(1.5 * qE / 8),
+         IE = [],
+         cE = [];
+       return function mE(XE, uE, OE, lE, UE) {
+         for (let qE = OE; qE < lE;) {
+           let OE = qE,
+             LE = uE[qE],
+             ME = sE(EE, XE[qE]);
+           for (qE++; qE < lE; qE++) {
+             let mE = sE(EE, XE[qE]);
+             if (ME + mE >= CE) break;
+             ME += mE
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L935-L939` → after: `L14799-L14822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14799-L14822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14799-L14822) · [Before (L935-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L935-L939)

```diff
- 
-     function mN(ee, Pe, Ne) {
-       const Me = ee.bx(68, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint8(Me + 0, Ne), !0
+     class BE {
+       constructor() {
+         this.map = new WeakMap
+       }
+       setBuffer(EE, mE, XE) {
+         let uE = this.map.get(EE);
+         uE || this.map.set(EE, uE = new Map), uE.set(mE, XE)
+       }
+       getBuffer(EE, mE) {
+         let XE = this.map.get(EE);
+         return XE && XE.get(mE)
+       }
+       set(EE, mE) {
+         EE instanceof hE ? this.setBuffer(EE.context.buffer, EE.index, mE) : EE instanceof TE && this.map.set(EE.tree, mE)
+       }
+       get(EE) {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L941-L946` → after: `L14824-L14867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14824-L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14824-L14867) · [Before (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L941-L946)

```diff
- 
-     function hN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(69, Pe, 4 + Me.length);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
+     class fE {
+       constructor(EE, mE, XE, uE) {
+         let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = EE, this.to = mE, this.tree = XE, this.offset = uE, this.open = (OE ? 1 : 0) | (pE ? 2 : 0)
+       }
+       get openStart() {
+         return (1 & this.open) > 0
+       }
+       get openEnd() {
+         return (2 & this.open) > 0
+       }
+       static addTree(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           uE = [new fE(0, EE.length, EE, 0, !1, XE)];
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L948-L953` → after: `L14869-L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14869-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14869-L14879) · [Before (L948-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L948-L953)

```diff
- 
-     function uN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(128, Pe, 4 + qe.length);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setUint8(ye + 0, Ne), Ye.setUint16(ye + 2, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 4), !0
+     class KE {
+       startParse(EE, mE, XE) {
+         return "string" == typeof EE && (EE = new gE(EE)), XE = XE ? XE.length ? XE.map((EE => new pE(EE.from, EE.to))) : [new pE(0, 0)] : [new pE(0, EE.length)], this.createParse(EE, mE || [], XE)
+       }
+       parse(EE, mE, XE) {
+         let uE = this.startParse(EE, mE, XE);
+         for (;;) {
+           let EE = uE.advance();
+           if (EE) return EE
+         }
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L955-L959` → after: `L14881-L14962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14881-L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14881-L14962) · [Before (L955-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L955-L959)

```diff
- 
-     function HN(ee, Pe, Ne) {
-       const Me = ee.bx(131, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setInt32(Me + 0, Ne, !0), !0
+     class gE {
+       constructor(EE) {
+         this.string = EE
+       }
+       get length() {
+         return this.string.length
+       }
+       chunk(EE) {
+         return this.string.slice(EE)
+       }
+       get lineChunks() {
+         return !1
+       }
+       read(EE, mE) {
+         return this.string.slice(EE, mE)
+       }
+ ... (66 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L962-L965` → after: `L14965-L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L14965-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L14965-L15026) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L962-L965)

```diff
-     function XN(ee, Pe, Ne) {
-       const Me = ee.bx(132, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function DE(EE) {
+       let mE = Object.create(null);
+       for (let XE in EE) {
+         let uE = EE[XE];
+         Array.isArray(uE) || (uE = [uE]);
+         for (let EE of XE.split(" "))
+           if (EE) {
+             let XE = [],
+               OE = 2,
+               pE = EE;
+             for (let mE = 0;;) {
+               if ("..." == pE && mE > 0 && mE + 3 == EE.length) {
+                 OE = 1;
+                 break
+               }
+               let uE = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(pE);
+ ... (46 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L968-L971` → after: `L15029-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15029-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15029-L15053) · [Before (L968-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L968-L971)

```diff
-     function dN(ee, Pe, Ne) {
-       const Me = ee.bx(133, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function IE(EE, mE) {
+       let XE = Object.create(null);
+       for (let pE of EE)
+         if (Array.isArray(pE.tag))
+           for (let EE of pE.tag) XE[EE.id] = pE.class;
+         else XE[pE.tag.id] = pE.class;
+       let {
+         scope: uE,
+         all: OE = null
+       } = mE || {};
+       return {
+         style: EE => {
+           let mE = OE;
+           for (let uE of EE)
+             for (let EE of uE.set) {
+               let uE = XE[EE.id];
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L975-L977` → after: `L15057-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15057-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15057-L15060) · [Before (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L975-L977)

```diff
-       const Me = ee.bx(144, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint8(Me + 0, Ne), !0
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.length,
+         pE = new LE(uE, Array.isArray(mE) ? mE : [mE], XE);
+       pE.highlightRange(EE.cursor(), uE, OE, "", pE.highlighters), pE.flush(OE)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L979-L984` → after: `L15062-L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15062-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15062-L15227) · [Before (L979-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L979-L984)

```diff
- 
-     function FN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(145, Pe, 12);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), Ye.setInt32(ye + 8, qe, !0), !0
+     CE.empty = new CE([], 2, null);
+     class LE {
+       constructor(EE, mE, XE) {
+         this.at = EE, this.highlighters = mE, this.span = XE, this.class = ""
+       }
+       startSpan(EE, mE) {
+         mE != this.class && (this.flush(EE), EE > this.at && (this.at = EE), this.class = mE)
+       }
+       flush(EE) {
+         EE > this.at && this.class && this.span(this.at, EE, this.class)
+       }
+       highlightRange(EE, mE, XE, OE, pE) {
+         let {
+           type: lE,
+           from: UE,
+           to: DE
+ ... (150 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L987-L991` → after: `L15340-L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15340-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15340-L15349) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L987-L991)

```diff
-     function SN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(256, Pe, 4 + Me.length);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setUint16(qe + 0, Ne, !0), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
+     function CE(EE, mE) {
+       return XE => {
+         let {
+           state: uE,
+           dispatch: OE
+         } = XE;
+         if (uE.readOnly) return !1;
+         let pE = EE(mE, uE);
+         return !!pE && (OE(uE.update(pE)), !0)
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L994-L997` → after: `L15368-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15368-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15368-L15370) · [Before (L994-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L994-L997)

```diff
-     function ZN(ee, Pe, Ne) {
-       const Me = ee.bx(258, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint8(Me + 0, Ne), !0
+     function ME(EE, mE) {
+       let XE = EE.languageDataAt("commentTokens", mE, 1);
+       return XE.length ? XE[0] : {}
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1000-L1007` → after: `L15374-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15374-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15374-L15442) · [Before (L1000-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1000-L1007)

```diff
-     function jN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
-       const se = ee.bx(320, Pe, 48 + le.length);
-       if (se < 0) return !1;
-       const Qe = ee.view;
-       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint16(se + 6, qe, !0), Qe.setUint32(se + 8, ye, !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
-       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
+     function AE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
+         uE = XE.map((EE => ME(mE, EE.from).block));
+       if (!uE.every((EE => EE))) return null;
+       let OE = XE.map(((EE, XE) => function(EE, mE, XE, uE) {
+         let OE, pE, {
+             open: lE,
+             close: UE
+           } = mE,
+           DE = EE.sliceDoc(XE - eE, XE),
+           qE = EE.sliceDoc(uE, uE + eE),
+           CE = /\s*$/.exec(DE)[0].length,
+           IE = /^\s*/.exec(qE)[0].length,
+           cE = DE.length - CE;
+         if (DE.slice(cE - lE.length, cE) == lE && qE.slice(IE, IE + UE.length) == UE) return {
+           open: {
+ ... (53 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1010-L1017` → after: `L15445-L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15445-L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15445-L15517) · [Before (L1010-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1010-L1017)

```diff
-     function KN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
-       const se = ee.bx(321, Pe, 48 + le.length);
-       if (se < 0) return !1;
-       const Qe = ee.view;
-       Qe.setUint32(se + 0, Ne, !0), Qe.setInt32(se + 4, Me, !0), Qe.setUint16(se + 8, qe, !0), Qe.setUint16(se + 10, ye, !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 12 + 8 * xe, Ye[xe], !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 36 + 4 * xe, te[xe], !0);
-       return xN(Qe).set(le, Qe.byteOffset + se + 48), !0
+     function PE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
+         uE = [],
+         OE = -1;
+       EE: for (let {
+           from: pE,
+           to: lE
+         }
+         of XE) {
+         let EE, XE = uE.length,
+           UE = 1e9;
+         for (let DE = pE; DE <= lE;) {
+           let XE = mE.doc.lineAt(DE);
+           if (void 0 == EE && (EE = ME(mE, XE.from).line, !EE)) continue EE;
+           if (XE.from > OE && (pE == lE || lE > XE.from)) {
+             OE = XE.from;
+ ... (57 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1020-L1027` → after: `L15558-L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15558-L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15558-L15604) · [Before (L1020-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1020-L1027)

```diff
-     function zN(ee, Pe, Ne, Me, qe, ye, Ye) {
-       const te = ee.bx(322, Pe, 44 + Ye.length);
-       if (te < 0) return !1;
-       const le = ee.view;
-       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
-       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
-       for (let se = 0; se < 3; se++) le.setFloat32(te + 32 + 4 * se, ye[se], !0);
-       return xN(le).set(Ye, le.byteOffset + te + 44), !0
+     function HE(EE, mE) {
+       return function(XE) {
+         let {
+           state: uE,
+           dispatch: OE
+         } = XE;
+         if (!mE && uE.readOnly) return !1;
+         let pE = uE.field(bE, !1);
+         if (!pE) return !1;
+         let lE = pE.pop(EE, uE, mE);
+         return !!lE && (OE(lE), !0)
+       }
+     }
+     const hE = HE(0, !1),
+       jE = HE(1, !1),
+       zE = HE(0, !0),
+ ... (31 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1030-L1033` → after: `L15607-L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15607-L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15607-L15610) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1030-L1033)

```diff
-     function WN(ee, Pe, Ne) {
-       const Me = ee.bx(323, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function iE(EE, mE, XE, uE) {
+       let OE = mE + 1 > XE + 20 ? mE - XE - 1 : 0,
+         pE = EE.slice(OE, mE);
+       return pE.push(uE), pE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1036-L1042` → after: `L15613-L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15613-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15613-L15614) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1036-L1042)

```diff
-     function kN(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(324, Pe, 32 + ye.length);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0);
-       for (let le = 0; le < 3; le++) te.setFloat64(Ye + 8 + 8 * le, qe[le], !0);
-       return xN(te).set(ye, te.byteOffset + Ye + 32), !0
+     function sE(EE, mE) {
+       return EE.length ? mE.length ? EE.concat(mE) : EE : mE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1046` → after: `L15620-L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15620-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15620-L15625) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1046)

```diff
-       return !(ee.bx(325, Pe, 0) < 0)
+       if (EE.length) {
+         let XE = EE[EE.length - 1],
+           uE = XE.selectionsAfter.slice(Math.max(0, XE.selectionsAfter.length - BE));
+         return uE.length && uE[uE.length - 1].eq(mE) ? EE : (uE.push(mE), iE(EE, EE.length - 1, 1e9, XE.setSelAfter(uE)))
+       }
+       return [SE.selection([mE])]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1049-L1053` → after: `L15628-L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15628-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15628-L15631) · [Before (L1049-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1049-L1053)

```diff
-     function JN(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(384, Pe, 16);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       return te.setUint32(Ye + 0, Ne, !0), te.setUint32(Ye + 4, Me, !0), te.setFloat32(Ye + 8, qe, !0), te.setFloat32(Ye + 12, ye, !0), !0
+     function KE(EE) {
+       let mE = EE[EE.length - 1],
+         XE = EE.slice();
+       return XE[EE.length - 1] = mE.setSelAfter(mE.selectionsAfter.slice(0, mE.selectionsAfter.length - 1)), XE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1056-L1062` → after: `L15634-L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15634-L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15634-L15646) · [Before (L1056-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1056-L1062)

```diff
-     function vN(ee, Pe, Ne, Me, qe, ye, Ye) {
-       const te = ee.bx(385, Pe, 36 + Ye.length);
-       if (te < 0) return !1;
-       const le = ee.view;
-       le.setUint32(te + 0, Ne, !0), le.setUint32(te + 4, Me, !0);
-       for (let se = 0; se < 3; se++) le.setFloat64(te + 8 + 8 * se, qe[se], !0);
-       return le.setUint32(te + 32, ye, !0), xN(le).set(Ye, le.byteOffset + te + 36), !0
+     function gE(EE, mE) {
+       if (!EE.length) return EE;
+       let XE = EE.length,
+         uE = RE;
+       for (; XE;) {
+         let OE = WE(EE[XE - 1], mE, uE);
+         if (OE.changes && !OE.changes.empty || OE.effects.length) {
+           let mE = EE.slice(0, XE);
+           return mE[XE - 1] = OE, mE
+         }
+         mE = OE.mapped, XE--, uE = OE.selectionsAfter
+       }
+       return uE.length ? [SE.selection(uE)] : RE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1065-L1072` → after: `L15649-L15722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15649-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15649-L15722) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1065-L1072)

```diff
-     function pN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
-       const se = ee.bx(386, Pe, 56 + le.length);
-       if (se < 0) return !1;
-       const Qe = ee.view;
-       Qe.setUint32(se + 0, Ne, !0), Qe.setUint8(se + 4, Me);
-       for (let xe = 0; xe < 4; xe++) Qe.setFloat32(se + 8 + 4 * xe, qe[xe], !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 24 + 8 * xe, ye[xe], !0);
-       return Qe.setUint32(se + 48, Ye, !0), Qe.setUint32(se + 52, te, !0), xN(Qe).set(le, Qe.byteOffset + se + 56), !0
+     function WE(EE, mE, XE) {
+       let uE = sE(EE.selectionsAfter.length ? EE.selectionsAfter.map((EE => EE.map(mE))) : RE, XE);
+       if (!EE.changes) return SE.selection(uE);
+       let OE = EE.changes.map(mE),
+         pE = mE.mapDesc(EE.changes, !0),
+         UE = EE.mapped ? EE.mapped.composeDesc(pE) : pE;
+       return new SE(OE, lE.H.mapEffects(EE.effects, mE), UE, EE.startSelection.map(pE), uE)
+     }
+     const xE = /^(input\.type|delete)($|\.)/;
+     class NE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
+         this.done = EE, this.undone = mE, this.prevTime = XE, this.prevUserEvent = uE
+       }
+       isolate() {
+ ... (58 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1075-L1084` → after: `L15749-L15750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15749-L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15749-L15750) · [Before (L1075-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1075-L1084)

```diff
-     function AN(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
-       const se = ee.bx(387, Pe, 56);
-       if (se < 0) return !1;
-       const Qe = ee.view;
-       Qe.setUint32(se + 0, Ne, !0), Qe.setUint16(se + 4, Me, !0), Qe.setUint8(se + 6, qe);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat64(se + 8 + 8 * xe, ye[xe], !0);
-       for (let xe = 0; xe < 2; xe++) Qe.setFloat32(se + 32 + 4 * xe, Ye[xe], !0);
-       Qe.setFloat32(se + 40, te, !0);
-       for (let xe = 0; xe < 3; xe++) Qe.setFloat32(se + 44 + 4 * xe, le[xe], !0);
-       return !0
+     function wE(EE, mE) {
+       return lE.m.create(EE.Dc.map(mE), EE.mainIndex)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1087-L1090` → after: `L15753-L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15753-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15753-L15758) · [Before (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1087-L1090)

```diff
-     function nN(ee, Pe, Ne) {
-       const Me = ee.bx(388, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function GE(EE, mE) {
+       return EE.update({
+         selection: mE,
+         scrollIntoView: !0,
+         userEvent: "select"
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1093-L1097` → after: `L15761-L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15761-L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15761-L15766) · [Before (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1093-L1097)

```diff
-     function UN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(389, Pe, 8);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
+     function vE(EE, mE) {
+       let {
+         state: XE,
+         dispatch: uE
+       } = EE, OE = wE(XE.selection, mE);
+       return !OE.eq(XE.selection, !0) && (uE(GE(XE, OE)), !0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1100-L1104` → after: `L15769-L15770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15769-L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15769-L15770) · [Before (L1100-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1100-L1104)

```diff
-     function wN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(390, Pe, 8);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setInt32(qe + 0, Ne, !0), ye.setFloat32(qe + 4, Me, !0), !0
+     function nE(EE, mE) {
+       return lE.m.cursor(mE ? EE.to : EE.from)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1107-L1111` → after: `L15773-L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15773-L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15773-L15774) · [Before (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1107-L1111)

```diff
-     function EN(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(391, Pe, 12);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint8(Ye + 8, qe), te.setUint8(Ye + 9, ye), !0
+     function VE(EE, mE) {
+       return vE(EE, (XE => XE.empty ? EE.moveByChar(XE, mE) : nE(XE, mE)))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1114-L1117` → after: `L15777-L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15777-L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15777-L15778) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1114-L1117)

```diff
-     function TN(ee, Pe, Ne) {
-       const Me = ee.bx(392, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+     function YE(EE) {
+       return EE.textDirectionAt(EE.state.selection.main.head) == UE.e.LTR
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1120-L1124` → after: `L15783-L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15783-L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15783-L15784) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1120-L1124)

```diff
-     function oN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(393, Pe, 12);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint16(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
+     function ZE(EE, mE) {
+       return vE(EE, (XE => XE.empty ? EE.moveByGroup(XE, mE) : nE(XE, mE)))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1127-L1135` → after: `L15788-L15791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15788-L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15788-L15791) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1127-L1135)

```diff
-     function gN(ee, Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re) {
-       const Le = ee.bx(394, Pe, 60 + Re.length);
-       if (Le < 0) return !1;
-       const me = ee.view;
-       me.setUint32(Le + 0, Ne, !0), me.setUint16(Le + 4, Me, !0), me.setUint8(Le + 6, qe), me.setUint8(Le + 7, ye);
-       for (let he = 0; he < 3; he++) me.setFloat64(Le + 8 + 8 * he, Ye[he], !0);
-       me.setFloat32(Le + 32, te, !0), me.setInt32(Le + 36, le, !0);
-       for (let he = 0; he < 3; he++) me.setFloat32(Le + 40 + 4 * he, se[he], !0);
-       return me.setFloat32(Le + 52, Qe, !0), me.setFloat32(Le + 56, xe, !0), xN(me).set(Re, me.byteOffset + Le + 60), !0
+     function dE(EE, mE, XE) {
+       if (mE.type.prop(XE)) return !0;
+       let uE = mE.to - mE.from;
+       return uE && (uE > 2 || /[^\s,.;:]/.test(EE.sliceDoc(mE.from, mE.to))) || mE.firstChild
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1139-L1141` → after: `L15795-L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15795-L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15795-L15802) · [Before (L1139-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1139-L1141)

```diff
-       const Me = ee.bx(398, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setUint32(Me + 0, Ne, !0), !0
+       let uE, OE, pE = (0, DE.db)(EE).resolveInner(mE.head),
+         UE = XE ? qE.m.closedBy : qE.m.openedBy;
+       for (let lE = mE.head;;) {
+         let mE = XE ? pE.childAfter(lE) : pE.childBefore(lE);
+         if (!mE) break;
+         dE(EE, mE, UE) ? pE = mE : lE = XE ? mE.to : mE.from
+       }
+       return OE = pE.type.prop(UE) && (uE = XE ? (0, DE.V)(EE, pE.from, 1) : (0, DE.V)(EE, pE.to, -1)) && uE.matched ? XE ? uE.end.to : uE.end.from : XE ? pE.to : pE.from, lE.m.cursor(OE, XE ? -1 : 1)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1144-L1148` → after: `L15805-L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15805-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15805-L15810) · [Before (L1144-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1144-L1148)

```diff
-     function rN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(399, Pe, 12);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setUint32(ye + 0, Ne, !0), Ye.setUint32(ye + 4, Me, !0), Ye.setFloat32(ye + 8, qe, !0), !0
+     function tE(EE, mE) {
+       return vE(EE, (XE => {
+         if (!XE.empty) return nE(XE, mE);
+         let uE = EE.moveVertically(XE, mE);
+         return uE.head != XE.head ? uE : EE.moveToLineBoundary(XE, mE)
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1151-L1156` → after: `L15815-L15831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15815-L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15815-L15831) · [Before (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1151-L1156)

```diff
-     function BN(ee, Pe, Ne) {
-       const Me = ee.bx(400, Pe, 128);
-       if (Me < 0) return !1;
-       const qe = ee.view;
-       for (let ye = 0; ye < 32; ye++) qe.setFloat32(Me + 0 + 4 * ye, Ne[ye], !0);
-       return !0
+     function Xm(EE) {
+       let mE, XE = EE.scrollDOM.clientHeight < EE.scrollDOM.scrollHeight - 2,
+         uE = 0,
+         OE = 0;
+       if (XE) {
+         for (let mE of EE.state.facet(UE.f.scrollMargins)) {
+           let XE = mE(EE);
+           (null === XE || void 0 === XE ? void 0 : XE.top) && (uE = Math.max(null === XE || void 0 === XE ? void 0 : XE.top, uE)), (null === XE || void 0 === XE ? void 0 : XE.bottom) && (OE = Math.max(null === XE || void 0 === XE ? void 0 : XE.bottom, OE))
+         }
+         mE = EE.scrollDOM.clientHeight - uE - OE
+       } else mE = (EE.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: uE,
+         marginBottom: OE,
+         selfScroll: XE,
+         height: Math.max(EE.defaultLineHeight, mE - 5)
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1159-L1162` → after: `L15834-L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15834-L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15834-L15853) · [Before (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1159-L1162)

```diff
-     function CN(ee, Pe, Ne) {
-       const Me = ee.bx(448, Pe, 4);
-       if (Me < 0) return !1;
-       return ee.view.setFloat32(Me + 0, Ne, !0), !0
+     function um(EE, mE) {
+       let XE, uE = Xm(EE),
+         {
+           state: OE
+         } = EE,
+         pE = wE(OE.selection, (XE => XE.empty ? EE.moveVertically(XE, mE, uE.height) : nE(XE, mE)));
+       if (pE.eq(OE.selection)) return !1;
+       if (uE.selfScroll) {
+         let mE = EE.coordsAtPos(OE.selection.main.head),
+           lE = EE.scrollDOM.getBoundingClientRect(),
+           DE = lE.top + uE.marginTop,
+           qE = lE.bottom - uE.marginBottom;
+         mE && mE.top > DE && mE.bottom < qE && (XE = UE.f.scrollIntoView(pE.main.head, {
+           y: "start",
+           yMargin: mE.top - DE
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1165-L1170` → after: `L15858-L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15858-L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15858-L15865) · [Before (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1165-L1170)

```diff
-     function fN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(450, Pe, 12);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       for (let Ye = 0; Ye < 2; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
-       return ye.setUint8(qe + 8, Me), !0
+     function lm(EE, mE, XE) {
+       let uE = EE.lineBlockAt(mE.head),
+         OE = EE.moveToLineBoundary(mE, XE);
+       if (OE.head == mE.head && OE.head != (XE ? uE.to : uE.from) && (OE = EE.moveToLineBoundary(mE, XE, !1)), !XE && OE.head == uE.from && uE.length) {
+         let XE = /^\s*/.exec(EE.state.sliceDoc(uE.from, Math.min(uE.from + 100, uE.to)))[0].length;
+         XE && mE.head != uE.from + XE && (OE = lE.m.cursor(uE.from + XE))
+       }
+       return OE
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1173-L1177` → after: `L15868-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15868-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15868-L15877) · [Before (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1173-L1177)

```diff
-     function IN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(452, Pe, 8);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
+     function Um(EE, mE, XE) {
+       let uE = !1,
+         OE = wE(EE.selection, (mE => {
+           let OE = (0, DE.V)(EE, mE.head, -1) || (0, DE.V)(EE, mE.head, 1) || mE.head > 0 && (0, DE.V)(EE, mE.head - 1, 1) || mE.head < EE.doc.length && (0, DE.V)(EE, mE.head + 1, -1);
+           if (!OE || !OE.end) return mE;
+           uE = !0;
+           let pE = OE.start.from == mE.head ? OE.end.to : OE.end.from;
+           return XE ? lE.m.range(mE.anchor, pE) : lE.m.cursor(pE)
+         }));
+       return !!uE && (mE(GE(EE, OE)), !0)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1180-L1184` → after: `L15880-L15885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15880-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15880-L15885) · [Before (L1180-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1180-L1184)

```diff
-     function iN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(454, Pe, 4);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setUint8(ye + 0, Ne), Ye.setUint8(ye + 1, Me), Ye.setUint8(ye + 2, qe), !0
+     function Dm(EE, mE) {
+       let XE = wE(EE.state.selection, (EE => {
+         let XE = mE(EE);
+         return lE.m.range(EE.anchor, XE.head, XE.goalColumn, XE.bidiLevel || void 0, XE.assoc)
+       }));
+       return !XE.eq(EE.state.selection) && (EE.dispatch(GE(EE.state, XE)), !0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1187-L1192` → after: `L15888-L15889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15888-L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15888-L15889) · [Before (L1187-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1187-L1192)

```diff
-     function ON(ee, Pe, Ne, Me) {
-       const qe = ee.bx(455, Pe, 40);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       for (let Ye = 0; Ye < 9; Ye++) ye.setInt32(qe + 0 + 4 * Ye, Ne[Ye], !0);
-       return ye.setUint32(qe + 36, Me, !0), !0
+     function qm(EE, mE) {
+       return Dm(EE, (XE => EE.moveByChar(XE, mE)))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1195-L1199` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15894-L15895) · [Before (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1195-L1199)

```diff
-     function cN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(456, Pe, 8);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setFloat32(qe + 0, Ne, !0), ye.setUint8(qe + 4, Me), !0
+     function cm(EE, mE) {
+       return Dm(EE, (XE => EE.moveByGroup(XE, mE)))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1202-L1208` → after: `L15898-L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15898-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15898-L15899) · [Before (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1202-L1208)

```diff
-     function aN(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(457, Pe, 16);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       for (let te = 0; te < 3; te++) Ye.setInt32(ye + 0 + 4 * te, Ne[te], !0);
-       for (let te = 0; te < 3; te++) Ye.setInt8(ye + 12 + 1 * te, Me[te]);
-       return Ye.setUint8(ye + 15, qe), !0
+     function Lm(EE, mE) {
+       return Dm(EE, (XE => EE.moveVertically(XE, mE)))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1211-L1216` → after: `L15904-L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15904-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15904-L15905) · [Before (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1211-L1216)

```diff
-     function bN(ee, Pe, Ne, Me) {
-       const qe = ee.bx(458, Pe, 16);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       for (let Ye = 0; Ye < 3; Ye++) ye.setFloat32(qe + 0 + 4 * Ye, Ne[Ye], !0);
-       return ye.setFloat32(qe + 12, Me, !0), !0
+     function Am(EE, mE) {
+       return Dm(EE, (XE => EE.moveVertically(XE, mE, Xm(EE).height)))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1219-L1223` → after: `L15948-L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15948-L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15948-L15965) · [Before (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1219-L1223)

```diff
-     function eM(ee, Pe, Ne, Me) {
-       const qe = ee.bx(530, Pe, 4 + Me.length);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
+     function Hm(EE, mE) {
+       let {
+         state: XE
+       } = EE, uE = XE.selection, OE = XE.selection.Dc.slice();
+       for (let pE of XE.selection.Dc) {
+         let uE = XE.doc.lineAt(pE.head);
+         if (mE ? uE.to < EE.state.doc.length : uE.from > 0)
+           for (let XE = pE;;) {
+             let pE = EE.moveVertically(XE, mE);
+             if (pE.head < uE.from || pE.head > uE.to) {
+               OE.some((EE => EE.head == pE.head)) || OE.push(pE);
+               break
+             }
+             if (pE.head == XE.head) break;
+             XE = pE
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1226-L1230` → after: `L15968-L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L15968-L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L15968-L15997) · [Before (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1226-L1230)

```diff
-     function PM(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(531, Pe, 12 + ye.length);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       return te.setFloat32(Ye + 0, Ne, !0), te.setFloat32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
+     function hm(EE, mE) {
+       if (EE.state.readOnly) return !1;
+       let XE = "delete.selection",
+         {
+           state: uE
+         } = EE,
+         OE = uE.changeByRange((uE => {
+           let {
+             from: OE,
+             to: pE
+           } = uE;
+           if (OE == pE) {
+             let lE = mE(uE);
+             lE < OE ? (XE = "delete.backward", lE = jm(EE, lE, !1)) : lE > OE && (XE = "delete.forward", lE = jm(EE, lE, !0)), OE = Math.min(OE, lE), pE = Math.max(pE, lE)
+           } else OE = jm(EE, OE, !1), pE = jm(EE, pE, !0);
+           return OE == pE ? {
+ ... (14 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1233-L1237` → after: `L16000-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16000-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16000-L16005) · [Before (L1233-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1233-L1237)

```diff
-     function NM(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(532, Pe, 12 + ye.length);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       return te.setInt32(Ye + 0, Ne, !0), te.setInt32(Ye + 4, Me, !0), te.setUint32(Ye + 8, qe, !0), xN(te).set(ye, te.byteOffset + Ye + 12), !0
+     function jm(EE, mE, XE) {
+       if (EE instanceof UE.f)
+         for (let uE of EE.state.facet(UE.f.atomicRanges).map((mE => mE(EE)))) uE.between(mE, mE, ((EE, uE) => {
+           EE < mE && uE > mE && (mE = XE ? uE : EE)
+         }));
+       return mE
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1240-L1244` → after: `L16045-L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16045-L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16045-L16061) · [Before (L1240-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1240-L1244)

```diff
-     function MM(ee, Pe, Ne, Me, qe) {
-       const ye = ee.bx(533, Pe, 8 + qe.length);
-       if (ye < 0) return !1;
-       const Ye = ee.view;
-       return Ye.setInt32(ye + 0, Ne, !0), Ye.setInt32(ye + 4, Me, !0), xN(Ye).set(qe, Ye.byteOffset + ye + 8), !0
+     function Rm(EE) {
+       let mE = [],
+         XE = -1;
+       for (let uE of EE.selection.Dc) {
+         let OE = EE.doc.lineAt(uE.from),
+           pE = EE.doc.lineAt(uE.to);
+         if (uE.empty || uE.to != pE.from || (pE = EE.doc.lineAt(uE.to - 1)), XE >= OE.number) {
+           let EE = mE[mE.length - 1];
+           EE.to = pE.to, EE.Dc.push(uE)
+         } else mE.push({
+           from: OE.from,
+           to: pE.to,
+           Dc: [uE]
+         });
+         XE = pE.number + 1
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1247-L1248` → after: `L16064-L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16064-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16064-L16097) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1247-L1248)

```diff
-     function qM(ee, Pe) {
-       return !(ee.bx(576, Pe, 0) < 0)
+     function Bm(EE, mE, XE) {
+       if (EE.readOnly) return !1;
+       let uE = [],
+         OE = [];
+       for (let pE of Rm(EE)) {
+         if (XE ? pE.to == EE.doc.length : 0 == pE.from) continue;
+         let mE = EE.doc.lineAt(XE ? pE.to + 1 : pE.from - 1),
+           UE = mE.length + 1;
+         if (XE) {
+           uE.push({
+             from: pE.to,
+             to: mE.to
+           }, {
+             from: pE.from,
+             insert: mE.text + EE.lineBreak
+           });
+ ... (18 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1251-L1258` → after: `L16100-L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16100-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16100-L16116) · [Before (L1251-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1251-L1258)

```diff
-     function yM(ee, Pe, Ne, Me, qe, ye) {
-       const Ye = ee.bx(577, Pe, 36 + ye.length);
-       if (Ye < 0) return !1;
-       const te = ee.view;
-       te.setUint8(Ye + 0, Ne);
-       for (let le = 0; le < 16; le++) te.setUint8(Ye + 4 + 1 * le, Me[le]);
-       for (let le = 0; le < 16; le++) te.setUint8(Ye + 20 + 1 * le, qe[le]);
-       return xN(te).set(ye, te.byteOffset + Ye + 36), !0
+     function fm(EE, mE, XE) {
+       if (EE.readOnly) return !1;
+       let uE = [];
+       for (let pE of Rm(EE)) XE ? uE.push({
+         from: pE.from,
+         insert: EE.doc.slice(pE.from, pE.to) + EE.lineBreak
+       }) : uE.push({
+         from: pE.to,
+         insert: EE.lineBreak + EE.doc.slice(pE.from, pE.to)
+       });
+       let OE = EE.changes(uE);
+       return mE(EE.update({
+         changes: OE,
+         selection: EE.selection.map(OE, XE ? 1 : -1),
+         scrollIntoView: !0,
+         userEvent: "input.copyline"
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1261-L1265` → after: `L16120-L16169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16120-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16120-L16169) · [Before (L1261-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1261-L1265)

```diff
-     function YM(ee, Pe, Ne, Me) {
-       const qe = ee.bx(578, Pe, 4 + Me.length);
-       if (qe < 0) return !1;
-       const ye = ee.view;
-       return ye.setUint8(qe + 0, Ne), xN(ye).set(Me, ye.byteOffset + qe + 4), !0
+     function gm(EE) {
+       return mE => {
+         let {
+           state: XE,
+           dispatch: uE
+         } = mE;
+         if (XE.readOnly) return !1;
+         let OE = XE.changeByRange((mE => {
+           let {
+             from: uE,
+             to: OE
+           } = mE, pE = XE.doc.lineAt(uE), UE = !EE && uE == OE && function(EE, mE) {
+             if (/\(\)|\[\]|\{\}/.test(EE.sliceDoc(mE - 1, mE + 1))) return {
+               from: mE,
+               to: mE
+             };
+ ... (34 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1268-L1272` → after: `L16172-L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16172-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16172-L16185) · [Before (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1268-L1272)

```diff
-     function tM(ee, Pe, Ne, Me, qe, ye, Ye, te) {
-       const le = ee.bx(579, Pe, 36);
-       if (le < 0) return !1;
-       const se = ee.view;
-       return se.setFloat64(le + 0, Ne, !0), se.setFloat64(le + 8, Me, !0), se.setFloat64(le + 16, qe, !0), se.setFloat64(le + 24, ye, !0), se.setUint16(le + 32, Ye, !0), se.setUint8(le + 34, te), !0
+     function Wm(EE, mE) {
+       let XE = -1;
+       return EE.changeByRange((uE => {
+         let OE = [];
+         for (let lE = uE.from; lE <= uE.to;) {
+           let pE = EE.doc.lineAt(lE);
+           pE.number > XE && (uE.empty || uE.to > pE.from) && (mE(pE, OE, uE), XE = pE.number), lE = pE.to + 1
+         }
+         let pE = EE.changes(OE);
+         return {
+           changes: OE,
+           range: lE.m.range(pE.mapPos(uE.anchor, 1), pE.mapPos(uE.head, 1))
+         }
+       }))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1276-L1296` → after: `L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16835) · [Before (L1276-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1276-L1296)

```diff
-         this.core = ee, this.afterCall = Pe
-       }
-       canModify(ee, Pe, Ne) {
-         const Me = this.core.U_(ee, Pe, Ne);
-         return this.afterCall(), Me
-       }
-       terrainBlocked(ee, Pe, Ne, Me, qe) {
-         const ye = this.core.uPe(ee, Pe, Ne, Me, qe);
-         return this.afterCall(), ye
-       }
-       KR(ee, Pe, Ne, Me) {
-         const qe = this.core.Hh(ee, Pe, Ne, Me);
-         return this.afterCall(), qe
-       }
-       blockData(ee, Pe, Ne) {
-         const Me = this.core.v_(ee, Pe, Ne);
- ... (5 more removed lines; see GitHub link above)
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = mE, this.timeoutMS = mE, this.callbacks.push(EE)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1298-L1300` → after: `L16837-L16848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16837-L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16837-L16848) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1298-L1300)

```diff
-       hasServerTarget(ee) {
-         const Pe = this.core.Yee(ee);
-         return this.afterCall(), Pe
+       KI() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var EE = this.callbacks.slice();
+           this.callbacks.length = 0, EE.forEach((EE => {
+             try {
+               EE()
+             } catch (mE) {
+               console.error("TimeoutLatch callback error:", mE)
+             }
+           }))
+         }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1302-L1304` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16850-L16851) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1302-L1304)

```diff
-       entityInteractable(ee) {
-         const Pe = this.core.Z2(ee);
-         return this.afterCall(), Pe
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1306-L1308` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16853-L16854) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1306-L1308)

```diff
-       entityCrouching(ee) {
-         const Pe = this.core.G9(ee);
-         return this.afterCall(), Pe
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1310-L1312` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16856-L16857) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1310-L1312)

```diff
-       entityDrawn(ee) {
-         const Pe = this.core.i9(ee);
-         return this.afterCall(), Pe
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1314-L1364` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16859-L16862) · [Before (L1314-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1314-L1364)

```diff
-       predictServerPosition(ee, Pe, Ne, Me) {
-         const qe = this.core.Dee(ee, Pe, Ne, Me);
-         return this.afterCall(), qe
-       }
-       setOtherEntitySetting(ee, Pe, Ne) {
-         const Me = this.core.NPe(ee, Pe, Ne);
-         return this.afterCall(), Me
-       }
-       entityInfoBatch(ee) {
-         const Pe = this.core.R7(ee);
-         return this.afterCall(), Pe
-       }
-       entityName(ee) {
-         const Pe = this.core.H0(ee);
-         return this.afterCall(), Pe
-       }
- ... (35 more removed lines; see GitHub link above)
+     }
+     class AX {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1366-L1368` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16864-L16865) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1366-L1368)

```diff
-       selectSlot(ee) {
-         const Pe = this.core.Cee(ee);
-         return this.afterCall(), Pe
+       add(EE) {
+         this.latches.add(EE), this.start()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1370-L1372` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16867-L16868) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1370-L1372)

```diff
-       closeChest() {
-         const ee = this.core.T_();
-         return this.afterCall(), ee
+       remove(EE) {
+         this.latches.delete(EE), 0 === this.latches.size && this.stop()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1374-L1376` → after: `L16870-L16875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16870-L16875) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1374-L1376)

```diff
-       itemAttributesBatch(ee) {
-         const Pe = this.core.Xee(ee);
-         return this.afterCall(), Pe
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((EE => {
+             EE.KI(), EE.isDone && this.remove(EE)
+           }))
+         }), 1))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1378-L1380` → after: `L16877-L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16877-L16878) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1378-L1380)

```diff
-       itemNames() {
-         const ee = this.core.nD();
-         return this.afterCall(), ee
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1382-L1384` → after: `L16880-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR16880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L16880-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L16880-L17035) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1382-L1384)

```diff
-       blockProps() {
-         const ee = this.core.p_();
-         return this.afterCall(), ee
+     }
+     var PX = null,
+       oX = lE.d.define(),
+       JX = [];
+ 
+     function TX(EE) {
+       var {
+         value: mE,
+         selection: XE,
+         onChange: uE,
+         onStatistics: OE,
+         onCreateEditor: DE,
+         onUpdate: qE,
+         extensions: CE = JX,
+         autoFocus: IE,
+         theme: cE = "light",
+ ... (140 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1386-L1388` → after: `L17037-L17123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17037-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17037-L17123) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1386-L1388)

```diff
-       itemProps() {
-         const ee = this.core.Vee();
-         return this.afterCall(), ee
+     }
+     var yX = XE(1412),
+       bX = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
+       HX = (0, pE.forwardRef)(((EE, mE) => {
+         var {
+           className: XE,
+           value: lE = "",
+           selection: UE,
+           extensions: DE = [],
+           onChange: qE,
+           onStatistics: CE,
+           onCreateEditor: IE,
+           onUpdate: cE,
+           autoFocus: LE,
+           theme: ME = "light",
+           height: eE,
+ ... (71 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1390-L1392` → after: `L17125-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17125-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17125-L17135) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1390-L1392)

```diff
-       salvageRecipe(ee) {
-         const Pe = this.core.Gee(ee);
-         return this.afterCall(), Pe
+       for (; mE < arguments.length; mE++) OE(EE, arguments[mE]);
+       return EE
+     }
+ 
+     function OE(EE, mE) {
+       if ("string" == typeof mE) EE.appendChild(document.createTextNode(mE));
+       else if (null == mE);
+       else if (null != mE.nodeType) EE.appendChild(mE);
+       else {
+         if (!Array.isArray(mE)) throw new RangeError("Unsupported child node: " + mE);
+         for (var XE = 0; XE < mE.length; XE++) OE(EE, mE[XE])
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1394-L1396` → after: `L17137-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17137-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17137-L17174) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1394-L1396)

```diff
-       craftingView(ee, Pe, Ne) {
-         const Me = this.core.f_(ee, Pe, Ne);
-         return this.afterCall(), Me
+     }
+     XE.d(mE, {
+       b: () => uE
+     })
+   },
+   54011: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     const uE = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       OE = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       pE = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class lE {
+       constructor(EE, mE) {
+         this.rules = [];
+         let {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1398-L1400` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17176-L17177) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1398-L1400)

```diff
-       directorView() {
-         const ee = this.core.I6();
-         return this.afterCall(), ee
+       getRules() {
+         return this.rules.join("\n")
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1402-L1404` → after: `L17179-L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17179-L17181) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1402-L1404)

```diff
-       directorDefaultPose() {
-         const ee = this.core.i_();
-         return this.afterCall(), ee
+       static newName() {
+         let EE = pE[uE] || 1;
+         return pE[uE] = EE + 1, "\u037c" + EE.toString(36)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1406-L1408` → after: `L17183-L17186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17183-L17186) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1406-L1408)

```diff
-       directorEntity(ee) {
-         const Pe = this.core.H6(ee);
-         return this.afterCall(), Pe
+       static mount(EE, mE, XE) {
+         let uE = EE[OE],
+           pE = XE && XE.nonce;
+         uE ? pE && uE.setNonce(pE) : uE = new DE(EE, pE), uE.mount(Array.isArray(mE) ? mE : [mE], EE)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1410-L1412` → after: `L17188-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17188-L17199) · [Before (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1410-L1412)

```diff
-       directorPose(ee, Pe, Ne, Me, qe, ye) {
-         const Ye = this.core.w6(ee, Pe, Ne, Me, qe, ye);
-         return this.afterCall(), Ye
+     }
+     let UE = new Map;
+     class DE {
+       constructor(EE, mE) {
+         let XE = EE.ownerDocument || EE,
+           uE = XE.defaultView;
+         if (!EE.head && EE.adoptedStyleSheets && uE.CSSStyleSheet) {
+           let mE = UE.get(XE);
+           if (mE) return EE[OE] = mE;
+           this.sheet = new uE.CSSStyleSheet, UE.set(XE, this)
+         } else this.styleTag = XE.createElement("style"), mE && this.styleTag.setAttribute("nonce", mE);
+         this.modules = [], EE[OE] = this
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1414-L1416` → after: `L17201-L17223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17201-L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17201-L17223) · [Before (L1414-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1414-L1416)

```diff
-       passTimings(ee) {
-         const Pe = this.core.Kee(ee);
-         return this.afterCall(), Pe
+       mount(EE, mE) {
+         let XE = this.sheet,
+           uE = 0,
+           OE = 0;
+         for (let pE = 0; pE < EE.length; pE++) {
+           let mE = EE[pE],
+             lE = this.modules.indexOf(mE);
+           if (lE < OE && lE > -1 && (this.modules.splice(lE, 1), OE--, lE = -1), -1 == lE) {
+             if (this.modules.splice(OE++, 0, mE), XE)
+               for (let EE = 0; EE < mE.rules.length; EE++) XE.insertRule(mE.rules[EE], uE++)
+           } else {
+             for (; OE < lE;) uE += this.modules[OE++].rules.length;
+             uE += mE.rules.length, OE++
+           }
+         }
+         if (XE) mE.adoptedStyleSheets.indexOf(this.sheet) < 0 && (mE.adoptedStyleSheets = [this.sheet, ...mE.adoptedStyleSheets]);
+ ... (7 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L1418-L1420` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/351.js#L17225-L17226) · [Before (L1418-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/351.js#L1418-L1420)

```diff
-       drawCensus() {
-         const ee = this.core.J9();
-         return this.afterCall(), ee
+       setNonce(EE) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != EE && this.styleTag.setAttribute("nonce", EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   43698: (ee, Pe, Ne) => {
+   53995: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L6)

```diff
-       e: () => le,
+       d: () => om,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L8` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L28) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L8)

```diff
-       h: () => Ye
+       ChangeSet: () => BE,
+       i: () => im,
+       m: () => wE,
+       o: () => fm,
+       s: () => nE,
+       v: () => sE,
+       x: () => Om,
+       E: () => wm,
+       B: () => Gm,
+       F: () => gm,
+       H: () => ym,
+       I: () => aE,
+       L: () => eE,
+       P: () => bm,
+       Q: () => zE,
+       R: () => SE,
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L12` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L30-L31) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L12)

```diff
-     var Me = Ne(43702),
-       qe = Ne(7847),
-       ye = Ne(43709);
+     let uE = [],
+       OE = [];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L19` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L34-L43) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L15-L19)

```diff
-       return ee.payloadKind === qe.zc.Msgpack ? (0, Me.b)(ee.payload) : void 0
-     }
- 
-     function te(ee, Pe) {
-       if (Pe.payloadKind === qe.zc.Bytes || Pe.payloadKind === qe.zc.MsgpackBin) return (0, ye.d)(ee, Pe.payload)
+       if (EE < 768) return !1;
+       for (let mE = 0, XE = uE.length;;) {
+         let pE = mE + XE >> 1;
+         if (EE < uE[pE]) XE = pE;
+         else {
+           if (!(EE >= OE[pE])) return !0;
+           mE = pE + 1
+         }
+         if (mE == XE) return !1
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L23-L40` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L47-L52) · [Before (L23-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L23-L40)

```diff
-       return null !== ee && "object" === typeof ee
-     }
-   },
-   43713: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => xe,
-       h: () => Re,
-       k: () => Le,
-       o: () => Qe,
-       q: () => ue
-     });
-     var Me = Ne(7847),
-       qe = Ne(41447);
-     const ye = new Map,
-       Ye = new Set,
-       te = new Set;
- ... (2 more removed lines; see GitHub link above)
+       return EE >= 127462 && EE <= 127487
+     }(() => {
+       let EE = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let mE = 0, XE = 0; mE < EE.length; mE++)(mE % 2 ? OE : uE).push(XE += EE[mE])
+     })();
+     const UE = 8205;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L43-L45` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L55-L74) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L43-L45)

```diff
-       let Ne = ye.get(ee);
-       return Ne || (Ne = new Set, ye.set(ee, Ne)), Ne.add(Pe), () => {
-         Ne.delete(Pe)
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? qE : CE)(EE, mE, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ 
+     function qE(EE, mE, XE) {
+       if (mE == EE.length) return mE;
+       mE && cE(EE.charCodeAt(mE)) && LE(EE.charCodeAt(mE - 1)) && mE--;
+       let uE = IE(EE, mE);
+       for (mE += ME(uE); mE < EE.length;) {
+         let OE = IE(EE, mE);
+         if (uE == UE || OE == UE || XE && pE(OE)) mE += ME(OE), uE = OE;
+         else {
+           if (!lE(OE)) break;
+           {
+             let XE = 0,
+               uE = mE - 2;
+             for (; uE >= 0 && lE(IE(EE, uE));) XE++, uE -= 2;
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L49-L50` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L79-L85) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L49-L50)

```diff
-     function xe() {
-       return 0 !== le
+     function CE(EE, mE, XE) {
+       for (; mE > 0;) {
+         let uE = qE(EE, mE - 2, XE);
+         if (uE < mE) return uE;
+         mE--
+       }
+       return 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L53-L56` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L88-L92) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L53-L56)

```diff
-     function Re(ee) {
-       return Ye.add(ee), () => {
-         Ye.delete(ee)
-       }
+     function IE(EE, mE) {
+       let XE = EE.charCodeAt(mE);
+       if (!LE(XE) || mE + 1 == EE.length) return XE;
+       let uE = EE.charCodeAt(mE + 1);
+       return cE(uE) ? uE - 56320 + (XE - 55296 << 10) + 65536 : XE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L60-L62` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L96) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L60-L62)

```diff
-       return te.add(ee), () => {
-         te.delete(ee)
-       }
+       return EE >= 56320 && EE < 57344
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L67-L91` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L100) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L67-L91)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye;
-       for (const Me of Pe) try {
-         Me()
-       } catch (Ne) {
-         ee ? (0, qe.k)(Ne, me) : console.error(me, Ne)
-       }
-     }
-     const ue = {
-       fire: function(ee) {
-         if ("connection" === ee.type) {
-           const Pe = ee.phase === Me.F.Activated && ee.conn !== le && ee.conn > se,
-             Ne = (ee.phase === Me.F.Left || ee.phase === Me.F.Closed) && ee.conn === le;
-           return void(Pe || Ne ? (le = Pe ? ee.conn : 0, he(!0)) : ee.phase === Me.F.Resumed && 0 !== le && ee.conn > se && (le = ee.conn, he(!0, te)))
-         }
-         const Pe = ye.get(ee.Rt);
-         if (Pe && ee.conn === le && 0 !== le)
- ... (9 more removed lines; see GitHub link above)
+       return EE >= 55296 && EE < 56320
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L102-L105` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L104) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L102-L105)

```diff
-       const Pe = new ye(ee),
-         Ne = Pe.value();
-       if (Pe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Pe.at} bytes after the value`);
-       return Ne
+       return EE < 65536 ? 1 : 2
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L108-L215` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L107-L109) · [Before (L108-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L108-L215)

```diff
-       constructor(ee) {
-         this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
-       }
-       value() {
-         const ee = this.u8();
-         if (ee <= 127) return ee;
-         if (ee >= 224) return ee - 256;
-         if (ee >= 128 && ee <= 143) return this.map(15 & ee);
-         if (ee >= 144 && ee <= 159) return this.array(15 & ee);
-         if (ee >= 160 && ee <= 191) return this.str(31 & ee);
-         switch (ee) {
-           case 192:
-             return null;
-           case 194:
-             return !1;
-           case 195:
- ... (92 more removed lines; see GitHub link above)
+       lineAt(EE) {
+         if (EE < 0 || EE > this.length) throw new RangeError(`Invalid position ${EE} in document of length ${this.length}`);
+         return this.lineInner(EE, !1, 1, 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L217-L219` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L111-L113) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L217-L219)

```diff
-       bin(ee) {
-         const Pe = this.take(ee);
-         return this.bytes.subarray(Pe, Pe + ee)
+       line(EE) {
+         if (EE < 1 || EE > this.lines) throw new RangeError(`Invalid line number ${EE} in ${this.lines}-line document`);
+         return this.lineInner(EE, !0, 1, 0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L221-L222` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L115-L118) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       replace(EE, mE, XE) {
+         [EE, mE] = hE(this, EE, mE);
+         let uE = [];
+         return this.decompose(0, EE, uE, 2), XE.length && XE.decompose(0, XE.length, uE, 3), this.decompose(mE, this.length, uE, 1), PE.from(uE, this.length - (mE - EE) + XE.length)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L224-L228` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L120-L121) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L224-L228)

```diff
-       array(ee) {
-         this.enter();
-         const Pe = [];
-         for (let Ne = 0; Ne < ee; Ne++) Pe.push(this.value());
-         return this.depth--, Pe
+       append(EE) {
+         return this.replace(this.length, this.length, EE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L230-L260` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L123-L127) · [Before (L230-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L230-L260)

```diff
-       map(ee) {
-         this.enter();
-         const Pe = {};
-         for (let Ne = 0; Ne < ee; Ne++) {
-           const ee = this.value(),
-             Ne = this.value();
-           Pe["__proto__" === ee ? "__proto_" : String(ee)] = Ne
-         }
-         return this.depth--, Pe
-       }
-       ext(ee) {
-         const Pe = this.view.getInt8(this.take(1)),
-           Ne = this.take(ee);
-         if (0 !== Pe) {
-           if (-1 === Pe) {
-             if (1 === ee) return new Date(NaN);
- ... (15 more removed lines; see GitHub link above)
+       slice(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [EE, mE] = hE(this, EE, mE);
+         let XE = [];
+         return this.decompose(EE, mE, XE, 0), PE.from(XE, mE - EE)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L262-L309` → after: `L129-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L129-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L129-L138) · [Before (L262-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L262-L309)

```diff
-     }
-     const Ye = new TextEncoder,
-       te = -(2n ** 63n),
-       le = 2n ** 63n - 1n,
-       se = 2n ** 64n - 1n;
- 
-     function Qe(ee) {
-       const Pe = new xe;
-       return Pe.value(ee, 0), Pe.bytes()
-     }
-     class xe {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
- ... (32 more removed lines; see GitHub link above)
+       eq(EE) {
+         if (EE == this) return !0;
+         if (EE.length != this.length || EE.lines != this.lines) return !1;
+         let mE = this.scanIdentical(EE, 1),
+           XE = this.length - this.scanIdentical(EE, -1),
+           uE = new TE(this),
+           OE = new TE(EE);
+         for (let pE = mE, lE = mE;;) {
+           if (uE.next(pE), OE.next(pE), pE = 0, uE.lineBreak != OE.lineBreak || uE.done != OE.done || uE.value != OE.value) return !1;
+           if (lE += uE.value.length, uE.done || lE >= XE) return !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L312-L322` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L141-L142) · [Before (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L312-L322)

```diff
-       number(ee) {
-         Number.isInteger(ee) && ee >= -2147483648 && ee <= 4294967295 ? ee >= 0 ? ee < 128 ? this.u8(ee) : ee < 256 ? (this.u8(204), this.u8(ee)) : ee < 65536 ? (this.u8(205), this.u16(ee)) : (this.u8(206), this.u32(ee)) : ee >= -32 ? this.u8(ee + 256) : ee >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(ee) {
-         const Pe = ee >= te && ee <= le;
-         if (!Pe && (ee < 0n || ee > se)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(Pe ? 211 : 207), this.room(8), Pe ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
-       }
-       string(ee) {
-         const Pe = Ye.encode(ee);
-         this.head(Pe.length, 217, 160, 218, 219), this.room(Pe.length), this.buf.set(Pe, this.at), this.at += Pe.length
+       iter() {
+         return new TE(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L324-L325` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L144-L146) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L324-L325)

```diff
-       head(ee, Pe, Ne, Me, qe) {
-         Ne >= 0 && ee < (160 === Ne ? 32 : 16) ? this.u8(Ne | ee) : Pe !== Me && ee < 256 ? (this.u8(Pe), this.u8(ee)) : ee < 65536 ? (this.u8(Me), this.u16(ee)) : (this.u8(qe), this.u32(ee))
+       iterRange(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         return new yE(this, EE, mE)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L327-L332` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L148-L156) · [Before (L327-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L327-L332)

```diff
-       room(ee) {
-         if (this.at + ee <= this.buf.length) return;
-         let Pe = 2 * this.buf.length;
-         for (; Pe < this.at + ee;) Pe *= 2;
-         const Ne = new Uint8Array(Pe);
-         Ne.set(this.buf.subarray(0, this.at)), this.buf = Ne, this.view = new DataView(Ne.buffer)
+       iterLines(EE, mE) {
+         let XE;
+         if (null == EE) XE = this.iter();
+         else {
+           null == mE && (mE = this.lines + 1);
+           let uE = this.line(EE).from;
+           XE = this.iterRange(uE, Math.max(uE, mE == this.lines + 1 ? this.length : mE <= 1 ? 0 : this.line(mE - 1).to))
+         }
+         return new bE(XE)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L334-L335` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L158-L159) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L334-L335)

```diff
-       u8(ee) {
-         this.room(1), this.buf[this.at++] = ee
+       toString() {
+         return this.sliceString(0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L337-L338` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L161-L163) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L337-L338)

```diff
-       u16(ee) {
-         this.room(2), this.view.setUint16(this.at, ee, !1), this.at += 2
+       toJSON() {
+         let EE = [];
+         return this.flatten(EE), EE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L340-L341` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L165-L168) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L340-L341)

```diff
-       u32(ee) {
-         this.room(4), this.view.setUint32(this.at, ee, !1), this.at += 4
+       constructor() {}
+       static of (EE) {
+         if (0 == EE.length) throw new RangeError("A document must have at least one line");
+         return 1 != EE.length || EE[0] ? EE.length <= 32 ? new AE(EE) : PE.from(AE.split(EE, [])) : eE.empty
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L344-L353` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L171) · [Before (L344-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L344-L353)

```diff
-   },
-   43709: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ye
-     });
-     var Me = Ne(43694);
-     const qe = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class ye {
+     class AE extends eE {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L355-L388` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L173-L175) · [Before (L355-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L355-L388)

```diff
-         this.buf = ee, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
-       long() {
-         let ee = this.u8(),
-           Pe = 127 & ee,
-           Ne = 128;
-         for (; 128 & ee;) {
-           if (Ne > 2 ** 63) throw new RangeError("avro: varint too long");
-           ee = this.u8(), Pe += (127 & ee) * Ne, Ne *= 128
-         }
-         return Pe % 2 === 1 ? -(Pe + 1) / 2 : Pe / 2
-       }
-       float() {
- ... (18 more removed lines; see GitHub link above)
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(EE) {
+           let mE = -1;
+           for (let XE of EE) mE += XE.length + 1;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L390-L394` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L177-L178) · [Before (L390-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L390-L394)

```diff
-         }
-         return qe.decode(this.buf.subarray(Pe, Ne))
-       }
-       bytes() {
-         return this.fixed(this.size())
+         }(EE);
+         super(), this.text = EE, this.length = mE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L396-L398` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L180-L181) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L396-L398)

```diff
-       fixed(ee) {
-         const Pe = this.take(ee);
-         return this.buf.slice(Pe, Pe + ee)
+       get lines() {
+         return this.text.length
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L400-L403` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L183-L184) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L400-L403)

```diff
-       index(ee) {
-         const Pe = this.long();
-         if (!(Pe >= 0 && Pe < ee)) throw new RangeError(`avro: index ${Pe} of ${ee}`);
-         return Pe
+       get children() {
+         return null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L405-L409` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L186-L191) · [Before (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L405-L409)

```diff
-       wx(ee) {
-         const Pe = [];
-         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
-           Ne = this.block(Ne);
-           for (let Me = 0; Me < Ne; Me++) Pe.push(ee(this))
+       lineInner(EE, mE, XE, uE) {
+         for (let OE = 0;; OE++) {
+           let pE = this.text[OE],
+             lE = uE + pE.length;
+           if ((mE ? XE : lE) >= EE) return new HE(uE, lE, XE, pE);
+           uE = lE + 1, XE++
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L413-L418` → after: `L194-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L194-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L194-L202) · [Before (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L413-L418)

```diff
-       map(ee) {
-         const Pe = {};
-         for (let Ne = this.long(); 0 !== Ne; Ne = this.long()) {
-           Ne = this.block(Ne);
-           for (let Me = 0; Me < Ne; Me++) {
-             Pe[this.str()] = ee(this)
+       decompose(EE, mE, XE, uE) {
+         let OE = EE <= 0 && mE >= this.length ? this : new AE(JE(this.text, EE, mE), Math.min(mE, this.length) - Math.max(0, EE));
+         if (1 & uE) {
+           let EE = XE.pop(),
+             mE = oE(OE.text, EE.text.slice(), 0, OE.length);
+           if (mE.length <= 32) XE.push(new AE(mE, EE.length + OE.length));
+           else {
+             let EE = mE.length >> 1;
+             XE.push(new AE(mE.slice(0, EE)), new AE(mE.slice(EE)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L423-L424` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L225-L226) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L423-L424)

```diff
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       flatten(EE) {
+         for (let mE of this.text) EE.push(mE)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L426-L429` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L228-L229) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L426-L429)

```diff
-       block(ee) {
-         let Pe = ee;
-         if (Pe < 0 && (Pe = -Pe, this.long()), Pe > this.buf.length - this.at) throw new RangeError(`avro: block of ${Pe} items in ${this.buf.length-this.at} bytes`);
-         return Pe
+       scanIdentical() {
+         return 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L431-L432` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L231-L235) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L431-L432)

```diff
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       static split(EE, mE) {
+         let XE = [],
+           uE = -1;
+         for (let OE of EE) XE.push(OE), uE += OE.length + 1, 32 == XE.length && (mE.push(new AE(XE, uE)), XE = [], uE = -1);
+         return uE > -1 && mE.push(new AE(XE, uE)), mE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L434-L437` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L237-L241) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L434-L437)

```diff
-       size() {
-         const ee = this.long();
-         if (ee < 0) throw new RangeError(`avro: length ${ee}`);
-         return ee
+     }
+     class PE extends eE {
+       constructor(EE, mE) {
+         super(), this.children = EE, this.length = mE, this.lines = 0;
+         for (let XE of EE) this.lines += XE.lines
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L439-L442` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L243-L250) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L439-L442)

```diff
-       u8() {
-         const ee = this.buf[this.at];
-         if (void 0 === ee) throw new RangeError("avro: truncated");
-         return this.at++, ee
+       lineInner(EE, mE, XE, uE) {
+         for (let OE = 0;; OE++) {
+           let pE = this.children[OE],
+             lE = uE + pE.length,
+             UE = XE + pE.lines - 1;
+           if ((mE ? UE : lE) >= EE) return pE.lineInner(EE, mE, XE, uE);
+           uE = lE + 1, XE = UE + 1
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L444-L447` → after: `L252-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L252-L261) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L444-L447)

```diff
-       take(ee) {
-         const Pe = this.at;
-         if (ee > this.buf.length - Pe) throw new RangeError("avro: truncated");
-         return this.at = Pe + ee, Pe
+       decompose(EE, mE, XE, uE) {
+         for (let OE = 0, pE = 0; pE <= mE && OE < this.children.length; OE++) {
+           let lE = this.children[OE],
+             UE = pE + lE.length;
+           if (EE <= UE && mE >= pE) {
+             let OE = uE & ((pE <= EE ? 1 : 0) | (UE >= mE ? 2 : 0));
+             pE >= EE && UE <= mE && !OE ? XE.push(lE) : lE.decompose(EE - pE, mE - pE, XE, OE)
+           }
+           pE = UE + 1
+         }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L449-L677` → after: `L263-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L263-L275) · [Before (L449-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L449-L677)

```diff
-     }
- 
-     function Ye(ee, Pe) {
-       const Ne = new ye(Pe),
-         qe = (0, Me.ib)(ee, Ne);
-       return Ne.end(), qe
-     }
-   },
-   43694: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       $: () => Qe,
-       B: () => Ye,
-       F: () => We,
-       J: () => qe,
-       N: () => te,
-       Q: () => Le,
- ... (213 more removed lines; see GitHub link above)
+       replace(EE, mE, XE) {
+         if ([EE, mE] = hE(this, EE, mE), XE.lines < this.lines)
+           for (let uE = 0, OE = 0; uE < this.children.length; uE++) {
+             let pE = this.children[uE],
+               lE = OE + pE.length;
+             if (EE >= OE && mE <= lE) {
+               let UE = pE.replace(EE - OE, mE - OE, XE),
+                 DE = this.lines - pE.lines + UE.lines;
+               if (UE.lines < DE >> 4 && UE.lines > DE >> 6) {
+                 let OE = this.children.slice();
+                 return OE[uE] = UE, new PE(OE, this.length - (mE - EE) + XE.length)
+               }
+               return super.replace(OE, lE, UE)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L679-L681` → after: `L277-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L277-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L277-L291) · [Before (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L679-L681)

```diff
-           }(Pe);
-         default:
-           throw new Error(`no reader for to-client message ${ee}`)
+             OE = lE + 1
+           }
+         return super.replace(EE, mE, XE)
+       }
+       sliceString(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [EE, mE] = hE(this, EE, mE);
+         let uE = "";
+         for (let OE = 0, pE = 0; OE < this.children.length && pE <= mE; OE++) {
+           let lE = this.children[OE],
+             UE = pE + lE.length;
+           pE > EE && OE && (uE += XE), EE < UE && mE > pE && (uE += lE.sliceString(EE - pE, mE - pE, XE)), pE = UE + 1
+         }
+         return uE
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L683-L687` → after: `L293-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L293-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L293-L306) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L683-L687)

```diff
-     }
- 
-     function De(ee) {
-       return {
-         entityName: ee.str()
+       flatten(EE) {
+         for (let mE of this.children) mE.flatten(EE)
+       }
+       scanIdentical(EE, mE) {
+         if (!(EE instanceof PE)) return 0;
+         let XE = 0,
+           [uE, OE, pE, lE] = mE > 0 ? [0, 0, this.children.length, EE.children.length] : [this.children.length - 1, EE.children.length - 1, -1, -1];
+         for (;; uE += mE, OE += mE) {
+           if (uE == pE || OE == lE) return XE;
+           let UE = this.children[uE],
+             DE = EE.children[OE];
+           if (UE != DE) return XE + UE.scanIdentical(DE, mE);
+           XE += UE.length + 1
+         }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L689-L694` → after: `L308-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L308-L330) · [Before (L689-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L689-L694)

```diff
-     }
- 
-     function Je(ee) {
-       const Pe = ee.index(4);
-       return 0 === Pe ? ee.str() : 1 === Pe ? ee.long() : 2 === Pe ? ee.bool() : De(ee)
-     }
+       static from(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.reduce(((EE, mE) => EE + mE.length + 1), -1),
+           XE = 0;
+         for (let cE of EE) XE += cE.lines;
+         if (XE < 32) {
+           let XE = [];
+           for (let mE of EE) mE.flatten(XE);
+           return new AE(XE, mE)
+         }
+         let uE = Math.max(32, XE >> 5),
+           OE = uE << 1,
+           pE = uE >> 1,
+           lE = [],
+           UE = 0,
+           DE = -1,
+           qE = [];
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L696-L699` → after: `L332-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L332-L337) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L696-L699)

```diff
-     function ve(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.map(Je)
-       }(ee)
+         function IE() {
+           0 != UE && (lE.push(1 == qE.length ? qE[0] : PE.from(qE, DE)), DE = -1, UE = qE.length = 0)
+         }
+         for (let cE of EE) CE(cE);
+         return IE(), 1 == lE.length ? lE[0] : new PE(lE, mE)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L702-L705` → after: `L340-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L340-L346) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L702-L705)

```diff
-     function pe(ee) {
-       return {
-         translationKey: ee.str(),
-         params: ve(ee)
+     function oE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let OE = 0, pE = 0, lE = !0; pE < EE.length && OE <= uE; pE++) {
+         let UE = EE[pE],
+           DE = OE + UE.length;
+         DE >= XE && (DE > uE && (UE = UE.slice(0, uE - OE)), OE < XE && (UE = UE.slice(XE - OE)), lE ? (mE[mE.length - 1] += UE, lE = !1) : mE.push(UE)), OE = DE + 1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L709-L710` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L351-L352) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L709-L710)

```diff
-     function Ae(ee) {
-       return 0 === ee.index(2) ? null : ee.str()
+     function JE(EE, mE, XE) {
+       return oE(EE, [""], mE, XE)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L712-L718` → after: `L354-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L354-L380) · [Before (L712-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L712-L718)

```diff
- 
-     function ne(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           color: Ae(ee),
-           colour: Ae(ee),
-           fontSize: Ae(ee)
+     eE.empty = new AE([""], 0);
+     class TE {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = mE, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [EE], this.offsets = [mE > 0 ? 1 : (EE instanceof AE ? EE.text.length : EE.children.length) << 1]
+       }
+       nextInner(EE, mE) {
+         for (this.done = this.lineBreak = !1;;) {
+           let XE = this.nodes.length - 1,
+             uE = this.nodes[XE],
+             OE = this.offsets[XE],
+             pE = OE >> 1,
+             lE = uE instanceof AE ? uE.text.length : uE.children.length;
+           if (pE == (mE > 0 ? lE : 0)) {
+             if (0 == XE) return this.done = !0, this.value = "", this;
+             mE > 0 && this.offsets[XE - 1]++, this.nodes.pop(), this.offsets.pop()
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L720-L726` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L382-L385) · [Before (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L720-L726)

```diff
-       }(ee)
-     }
- 
-     function Ue(ee) {
-       return {
-         icon: ee.str(),
-         style: ne(ee)
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return EE < 0 && (this.nextInner(-EE, -this.dir), EE = this.value.length), this.nextInner(EE, this.dir)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L729-L737` → after: `L388-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L388-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L388-L407) · [Before (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L729-L737)

```diff
- 
-     function we(ee) {
-       const Pe = ee.index(3);
-       return 0 === Pe ? {
-         string: ee.str()
-       } : 1 === Pe ? {
-         styledEntityName: De(ee)
-       } : {
-         styledTranslatedText: pe(ee)
+     class yE {
+       constructor(EE, mE, XE) {
+         this.value = "", this.done = !1, this.cursor = new TE(EE, mE > XE ? -1 : 1), this.pos = mE > XE ? EE.length : 0, this.from = Math.min(mE, XE), this.to = Math.max(mE, XE)
+       }
+       nextInner(EE, mE) {
+         if (mE < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
+         EE += Math.max(0, mE < 0 ? this.pos - this.to : this.from - this.pos);
+         let XE = mE < 0 ? this.pos - this.from : this.to - this.pos;
+         EE > XE && (EE = XE), XE -= EE;
+         let {
+           value: uE
+         } = this.cursor.next(EE);
+         return this.pos += (uE.length + EE) * mE, this.value = uE.length <= XE ? uE : mE < 0 ? uE.slice(uE.length - XE) : uE.slice(0, XE), this.done = !this.value, this
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L740-L743` → after: `L410-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L410-L425) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L740-L743)

```diff
- 
-     function Ee(ee) {
-       const Pe = ee.index(3);
-       return 0 === Pe ? null : 1 === Pe ? ee.str() : ee.long()
+     class bE {
+       constructor(EE) {
+         this.inner = EE, this.afterBreak = !0, this.value = "", this.done = !1
+       }
+       next() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           {
+             done: mE,
+             lineBreak: XE,
+             value: uE
+           } = this.inner.next(EE);
+         return mE && this.afterBreak ? (this.value = "", this.afterBreak = !1) : mE ? (this.done = !0, this.value = "") : XE ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = uE, this.afterBreak = !1), this
+       }
+       get lineBreak() {
+         return !1
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L745-L747` → after: `L427-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L427-L438) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L745-L747)

```diff
- 
-     function Te(ee) {
-       return 0 === ee.index(2) ? null : ee.float()
+     "undefined" != typeof Symbol && (eE.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, TE.prototype[Symbol.iterator] = yE.prototype[Symbol.iterator] = bE.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class HE {
+       constructor(EE, mE, XE, uE) {
+         this.from = EE, this.to = mE, this.number = XE, this.text = uE
+       }
+       get length() {
+         return this.to - this.from
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L750-L760` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L441-L442) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L750-L760)

```diff
-     function oe(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           color: Ae(ee),
-           colour: Ae(ee),
-           fontWeight: Ee(ee),
-           fontStyle: Ae(ee),
-           fontSize: Ae(ee),
-           opacity: Te(ee)
-         }
-       }(ee)
+     function hE(EE, mE, XE) {
+       return [mE = Math.max(0, Math.min(EE.length, mE)), Math.max(mE, Math.min(EE.length, XE))]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L763-L768` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L445-L446) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L763-L768)

```diff
-     function ge(ee) {
-       return {
-         str: we(ee),
-         style: oe(ee),
-         clickableUrl: Ae(ee)
-       }
+     function jE(EE, mE) {
+       return DE(EE, mE, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L771-L772` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L449-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L449-L456) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L771-L772)

```diff
-     function Ge(ee) {
-       return ee.str()
+     function zE(EE, mE) {
+       let XE = EE.charCodeAt(mE);
+       if (!((uE = XE) >= 55296 && uE < 56320) || mE + 1 == EE.length) return XE;
+       var uE;
+       let OE = EE.charCodeAt(mE + 1);
+       return function(EE) {
+         return EE >= 56320 && EE < 57344
+       }(OE) ? OE - 56320 + (XE - 55296 << 10) + 65536 : XE
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L776` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L460) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L776)

```diff
-       return ee.wx(Ge)
+       return EE <= 65535 ? String.fromCharCode(EE) : (EE -= 65536, String.fromCharCode(55296 + (EE >> 10), 56320 + (1023 & EE)))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L780` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L464) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L780)

```diff
-       return 0 === ee.index(2) ? null : re(ee)
+       return EE < 65536 ? 1 : 2
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L782-L790` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L466-L472) · [Before (L782-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L782-L790)

```diff
- 
-     function Ce(ee) {
-       return {
-         type: ee.str(),
-         progress: ee.float(),
-         width: Ae(ee),
-         height: Ae(ee),
-         colours: Be(ee),
-         backgroundColour: Ae(ee)
+     const iE = /\r\n?|\n/;
+     var sE = function(EE) {
+       return EE[EE.Simple = 0] = "Simple", EE[EE.TrackDel = 1] = "TrackDel", EE[EE.TrackBefore = 2] = "TrackBefore", EE[EE.TrackAfter = 3] = "TrackAfter", EE
+     }(sE || (sE = {}));
+     class RE {
+       constructor(EE) {
+         this.sections = EE
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L792-L798` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L474-L477) · [Before (L792-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L792-L798)

```diff
-     }
- 
-     function fe(ee) {
-       return {
-         type: ee.str(),
-         action: ee.str(),
-         style: oe(ee)
+       get length() {
+         let EE = 0;
+         for (let mE = 0; mE < this.sections.length; mE += 2) EE += this.sections[mE];
+         return EE
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L800-L817` → after: `L479-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L479-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L479-L564) · [Before (L800-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L800-L817)

```diff
-     }
- 
-     function Ie(ee) {
-       const Pe = ee.index(7);
-       return 0 === Pe ? {
-         string: ee.str()
-       } : 1 === Pe ? {
-         entityName: De(ee)
-       } : 2 === Pe ? {
-         translatedText: pe(ee)
-       } : 3 === Pe ? {
-         styledIcon: Ue(ee)
-       } : 4 === Pe ? {
-         LP: ge(ee)
-       } : 5 === Pe ? {
-         styledProgressBar: Ce(ee)
- ... (2 more removed lines; see GitHub link above)
+       get newLength() {
+         let EE = 0;
+         for (let mE = 0; mE < this.sections.length; mE += 2) {
+           let XE = this.sections[mE + 1];
+           EE += XE < 0 ? this.sections[mE] : XE
+         }
+         return EE
+       }
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       }
+       iterGaps(EE) {
+         for (let mE = 0, XE = 0, uE = 0; mE < this.sections.length;) {
+           let OE = this.sections[mE++],
+             pE = this.sections[mE++];
+           pE < 0 ? (EE(XE, uE, OE), uE += OE) : uE += pE, XE += OE
+ ... (70 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L820-L835` → after: `L567-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L567-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L567-L627) · [Before (L820-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L820-L835)

```diff
- 
-     function ie(ee) {
-       return ee.wx(Ie)
-     }
-     const Oe = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
- 
-     function ce(ee) {
-       return Oe[ee.index(5)]
-     }
- 
-     function ae(ee) {
-       return 0 === ee.index(2) ? null : ee.double()
-     }
- 
-     function be(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
+     class BE extends RE {
+       constructor(EE, mE) {
+         super(EE), this.inserted = mE
+       }
+       apply(EE) {
+         if (this.length != EE.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return gE(this, ((mE, XE, uE, OE, pE) => EE = EE.replace(uE, uE + (XE - mE), pE)), !1), EE
+       }
+       mapDesc(EE) {
+         return WE(this, EE, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+       }
+       invert(EE) {
+         let mE = this.sections.slice(),
+           XE = [];
+         for (let uE = 0, OE = 0; uE < mE.length; uE += 2) {
+           let pE = mE[uE],
+ ... (45 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L837-L844` → after: `L629-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L629-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L629-L691) · [Before (L837-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L837-L844)

```diff
-           ly: ae(ee),
-           Qy: ee.double(),
-           xy: ee.double(),
-           Ry: ee.bool(),
-           description: ie(ee),
-           Ly: ee.str(),
-           scale: ae(ee),
-           rotation: ae(ee)
+           changes: new BE(mE, XE),
+           filtered: RE.create(uE)
+         }
+       }
+       toJSON() {
+         let EE = [];
+         for (let mE = 0; mE < this.sections.length; mE += 2) {
+           let XE = this.sections[mE],
+             uE = this.sections[mE + 1];
+           uE < 0 ? EE.push(XE) : 0 == uE ? EE.push([XE]) : EE.push([XE].concat(this.inserted[mE >> 1].toJSON()))
+         }
+         return EE
+       }
+       static of (EE, mE, XE) {
+         let uE = [],
+           OE = [],
+ ... (47 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L846` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L693-L697) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L846)

```diff
-       }(ee)
+         return new BE(mE, XE)
+       }
+       static createSet(EE, mE) {
+         return new BE(EE, mE)
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L849-L850` → after: `L700-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L700-L704) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L849-L850)

```diff
-     function eP(ee) {
-       return 0 === ee.index(2) ? null : ee.bool()
+     function fE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == mE && XE <= 0) return;
+       let OE = EE.length - 2;
+       OE >= 0 && XE <= 0 && XE == EE[OE + 1] ? EE[OE] += mE : OE >= 0 && 0 == mE && 0 == EE[OE] ? EE[OE + 1] += XE : uE ? (EE[OE] += mE, EE[OE + 1] += XE) : EE.push(mE, XE)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L853-L864` → after: `L707-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L707-L714) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L853-L864)

```diff
-     function PP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           hy: ee.double(),
-           icon: ee.str(),
-           label: ie(ee),
-           uy: ee.bool(),
-           scale: ae(ee),
-           rotation: ae(ee),
-           Hy: eP(ee)
-         }
-       }(ee)
+     function KE(EE, mE, XE) {
+       if (0 == XE.length) return;
+       let uE = mE.length - 2 >> 1;
+       if (uE < EE.length) EE[EE.length - 1] = EE[EE.length - 1].append(XE);
+       else {
+         for (; EE.length < uE;) EE.push(eE.empty);
+         EE.push(XE)
+       }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L867-L880` → after: `L717-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L717-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L717-L728) · [Before (L867-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L867-L880)

```diff
-     function NP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           ly: ae(ee),
-           Vy: ee.double(),
-           Fy: ee.double(),
-           Sy: ee.double(),
-           gravity: ee.double(),
-           Zy: ee.double(),
-           jy: ee.double(),
-           Ky: ee.double(),
-           Ry: ee.bool(),
-           description: ie(ee),
-           icon: Ae(ee)
+     function gE(EE, mE, XE) {
+       let uE = EE.inserted;
+       for (let OE = 0, pE = 0, lE = 0; lE < EE.sections.length;) {
+         let UE = EE.sections[lE++],
+           DE = EE.sections[lE++];
+         if (DE < 0) OE += UE, pE += UE;
+         else {
+           let qE = OE,
+             CE = pE,
+             IE = eE.empty;
+           for (; qE += UE, CE += DE, DE && uE && (IE = IE.append(uE[lE - 2 >> 1])), !(XE || lE == EE.sections.length || EE.sections[lE + 1] < 0);) UE = EE.sections[lE++], DE = EE.sections[lE++];
+           mE(OE, qE, pE, CE, IE), OE = qE, pE = CE
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L882` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L730) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L882)

```diff
-       }(ee)
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L885-L893` → after: `L733-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L733-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L733-L771) · [Before (L885-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L885-L893)

```diff
-     function MP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           speed: ee.double(),
-           Wy: ee.double(),
-           label: ie(ee),
-           icon: Ae(ee),
-           scale: ae(ee),
-           rotation: ae(ee)
+     function WE(EE, mE, XE) {
+       let uE = [],
+         OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         pE = new NE(EE),
+         lE = new NE(mE),
+         UE = 0;
+       for (let DE = -1;;) {
+         if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (pE.done && lE.len || lE.done && pE.len) throw new Error("Mismatched change set lengths");
+         if (-1 == pE.ins && -1 == lE.ins) {
+           let EE = Math.min(pE.len, lE.len);
+           fE(uE, EE, -1), pE.forward(EE), lE.forward(EE)
+         } else if (lE.ins >= 0 && (pE.ins < 0 || DE == pE.i || 0 == pE.off && (lE.len < pE.len || lE.len == pE.len && !XE))) {
+           let EE = lE.len;
+           for (fE(uE, lE.ins, -1); EE;) {
+             if (++UE > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (23 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L895` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L773) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L895)

```diff
-       }(ee)
+       }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L898-L899` → after: `L776-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L776-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L776-L798) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L898-L899)

```diff
-     function qP(ee) {
-       return 0 === ee.index(2) ? null : ee.long()
+     function xE(EE, mE) {
+       let XE = [],
+         uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         OE = new NE(EE),
+         pE = new NE(mE),
+         lE = 0;
+       for (let UE = !1;;) {
+         if (++lE > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (OE.done && pE.done) return uE ? BE.createSet(XE, uE) : RE.create(XE);
+         if (0 == OE.ins) fE(XE, OE.len, 0, UE), OE.next();
+         else if (0 != pE.len || pE.done) {
+           if (OE.done || pE.done) throw new Error("Mismatched change set lengths");
+           {
+             let EE = Math.min(OE.len2, pE.len),
+               mE = XE.length;
+             if (-1 == OE.ins) {
+ ... (7 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L901-L910` → after: `L800-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L800-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L800-L877) · [Before (L901-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L901-L910)

```diff
- 
-     function yP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           Dy: ee.long(),
-           Jy: ee.double(),
-           vy: ee.double(),
-           py: qP(ee),
-           label: ie(ee),
-           icon: Ae(ee)
+     class NE {
+       constructor(EE) {
+         this.set = EE, this.i = 0, this.next()
+       }
+       next() {
+         let {
+           sections: EE
+         } = this.set;
+         this.i < EE.length ? (this.len = EE[this.i++], this.ins = EE[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
+       }
+       get done() {
+         return -2 == this.ins
+       }
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
+       }
+ ... (62 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L912` → after: `L879-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L879-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L879-L886) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L912)

```diff
-       }(ee)
+       }
+       static fromJSON(EE) {
+         if (!EE || "number" != typeof EE.anchor || "number" != typeof EE.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return wE.range(EE.anchor, EE.head)
+       }
+       static create(EE, mE, XE) {
+         return new FE(EE, mE, XE)
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L914-L922` → after: `L888-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L888-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L888-L965) · [Before (L914-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L914-L922)

```diff
- 
-     function YP(ee) {
-       return {
-         type: ce(ee),
-         progressBar: be(ee),
-         timedClick: PP(ee),
-         gravityBar: NP(ee),
-         precisionBar: MP(ee),
-         rhythmClick: yP(ee)
+     class wE {
+       constructor(EE, mE) {
+         this.Dc = EE, this.mainIndex = mE
+       }
+       map(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return EE.empty ? this : wE.create(this.Dc.map((XE => XE.map(EE, mE))), this.mainIndex)
+       }
+       eq(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.Dc.length != EE.Dc.length || this.mainIndex != EE.mainIndex) return !1;
+         for (let XE = 0; XE < this.Dc.length; XE++)
+           if (!this.Dc[XE].eq(EE.Dc[XE], mE)) return !1;
+         return !0
+       }
+       get main() {
+ ... (62 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L927-L930` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L969-L971) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L927-L930)

```diff
-     function lP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return tP[ee.index(2)]
-       }(ee)
+     function GE(EE, mE) {
+       for (let XE of EE.Dc)
+         if (XE.to > mE) throw new RangeError("Selection points outside of document")
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L932-L934` → after: `L973-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L973-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L973-L998) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L932-L934)

```diff
- 
-     function sP(ee) {
-       return ee.float()
+     let vE = 0;
+     class nE {
+       constructor(EE, mE, XE, uE, OE) {
+         this.combine = EE, this.compareInput = mE, this.compare = XE, this.isStatic = uE, this.id = vE++, this.default = EE([]), this.extensions = "function" == typeof OE ? OE(this) : OE
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new nE(EE.combine || (EE => EE), EE.compareInput || ((EE, mE) => EE === mE), EE.compare || (EE.combine ? (EE, mE) => EE === mE : VE), !!EE.static, EE.enables)
+       }
+       of(EE) {
+         return new YE([], this, 0, EE)
+       }
+       compute(EE, mE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L937-L938` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1001-L1002) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L937-L938)

```diff
-     function QP(ee) {
-       return ee.wx(sP)
+     function VE(EE, mE) {
+       return EE == mE || EE.length == mE.length && EE.every(((EE, XE) => EE === mE[XE]))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L940-L942` → after: `L1004-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1004-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1004-L1037) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L940-L942)

```diff
- 
-     function xP(ee) {
-       return 0 === ee.index(2) ? null : QP(ee)
+     class YE {
+       constructor(EE, mE, XE, uE) {
+         this.dependencies = EE, this.facet = mE, this.type = XE, this.value = uE, this.id = vE++
+       }
+       dynamicSlot(EE) {
+         var mE;
+         let XE = this.value,
+           uE = this.facet.compareInput,
+           OE = this.id,
+           pE = EE[OE] >> 1,
+           lE = 2 == this.type,
+           UE = !1,
+           DE = !1,
+           qE = [];
+         for (let CE of this.dependencies) "doc" == CE ? UE = !0 : "selection" == CE ? DE = !0 : 0 == (1 & (null !== (mE = EE[CE.id]) && void 0 !== mE ? mE : 1)) && qE.push(EE[CE.id]);
+         return {
+ ... (18 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L945-L946` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1040-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1040-L1044) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L945-L946)

```diff
-     function RP(ee) {
-       return 0 === ee.index(2) ? null : ie(ee)
+     function kE(EE, mE, XE) {
+       if (EE.length != mE.length) return !1;
+       for (let uE = 0; uE < EE.length; uE++)
+         if (!XE(EE[uE], mE[uE])) return !1;
+       return !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L949-L950` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1047-L1050) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L949-L950)

```diff
-     function LP(ee) {
-       return ee.long()
+     function rE(EE, mE) {
+       let XE = !1;
+       for (let uE of mE) 1 & qm(EE, uE) && (XE = !0);
+       return XE
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L953-L957` → after: `L1053-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1053-L1057) · [Before (L953-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L953-L957)

```diff
-     function mP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.wx(LP)
-       }(ee)
-     }
+     function ZE(EE, mE, XE) {
+       let uE = XE.map((mE => EE[mE.id])),
+         OE = XE.map((EE => EE.type)),
+         pE = uE.filter((EE => !(1 & EE))),
+         lE = EE[mE.id] >> 1;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L959-L960` → after: `L1059-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1059-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1059-L1105) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L959-L960)

```diff
-     function hP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
+       function UE(EE) {
+         let XE = [];
+         for (let mE = 0; mE < uE.length; mE++) {
+           let pE = Cm(EE, uE[mE]);
+           if (2 == OE[mE])
+             for (let EE of pE) XE.push(EE);
+           else XE.push(pE)
+         }
+         return mE.combine(XE)
+       }
+       return {
+         create(EE) {
+           for (let mE of uE) qm(EE, mE);
+           return EE.values[lE] = UE(EE), 1
+         },
+         update(EE, XE) {
+ ... (31 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L962-L963` → after: `L1107-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1107-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1107-L1117) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L962-L963)

```diff
-           JP: ee.str(),
-           vP: ee.long()
+           create: EE => (EE.values[mE] = this.create(EE), 1),
+           update: (EE, XE) => {
+             let uE = EE.values[mE],
+               OE = this.updateF(uE, XE);
+             return this.compareF(uE, OE) ? 0 : (EE.values[mE] = OE, 1)
+           },
+           reconfigure: (EE, XE) => {
+             let uE, OE = EE.facet(dE),
+               pE = XE.facet(dE);
+             return (uE = OE.find((EE => EE.field == this))) && uE != pE.find((EE => EE.field == this)) ? (EE.values[mE] = uE.create(EE), 1) : null != XE.config.address[this.id] ? (EE.values[mE] = XE.field(this), 0) : (EE.values[mE] = this.create(EE), 1)
+           }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L965` → after: `L1119-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1119-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1119-L1128) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L965)

```diff
-       }(ee)
+       }
+       init(EE) {
+         return [this, dE.of({
+           field: this,
+           create: EE
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L969-L970` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1136) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L969-L970)

```diff
-       const Pe = ee.index(3);
-       return 0 === Pe ? null : 1 === Pe ? ee.str() : pe(ee)
+       return mE => new pm(mE, EE)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L972-L977` → after: `L1138-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1138-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1138-L1147) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L972-L977)

```diff
- 
-     function HP(ee) {
-       return {
-         jN: ee.str(),
-         KN: ee.str(),
-         zN: ee.str()
+     const Om = {
+       highest: um(0),
+       high: um(Xm),
+       default: um(mm),
+       low: um(Em),
+       lowest: um(tE)
+     };
+     class pm {
+       constructor(EE, mE) {
+         this.inner = EE, this.prec = mE
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L980-L986` → after: `L1150-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1150-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1150-L1236) · [Before (L980-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L980-L986)

```diff
- 
-     function XP(ee) {
-       return {
-         Ge: ee.str(),
-         Be: Ae(ee),
-         Ce: Ae(ee),
-         fe: re(ee)
+     class lm {
+       of(EE) {
+         return new Um(this, EE)
+       }
+       reconfigure(EE) {
+         return lm.reconfigure.of({
+           compartment: this,
+           extension: EE
+         })
+       }
+       get(EE) {
+         return EE.config.compartments.get(this)
+       }
+     }
+     class Um {
+       constructor(EE, mE) {
+ ... (71 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L990-L991` → after: `L1240-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1240-L1248) · [Before (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L990-L991)

```diff
-     function dP(ee) {
-       return ee.wx(XP)
+     function qm(EE, mE) {
+       if (1 & mE) return 2;
+       let XE = mE >> 1,
+         uE = EE.status[XE];
+       if (4 == uE) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & uE) return uE;
+       EE.status[XE] = 4;
+       let OE = EE.computeSlot(EE, EE.config.dynamicSlots[XE]);
+       return EE.status[XE] = 2 | OE
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L994-L999` → after: `L1251-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1251-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1251-L1343) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L994-L999)

```diff
-     function VP(ee) {
-       return {
-         UP: ee.str(),
-         x: ee.long(),
-         y: ee.long(),
-         z: ee.long()
+     function Cm(EE, mE) {
+       return 1 & mE ? EE.config.staticValues[mE >> 1] : EE.values[mE >> 1]
+     }
+     const Im = nE.define(),
+       cm = nE.define({
+         combine: EE => EE.some((EE => EE)),
+         static: !0
+       }),
+       Lm = nE.define({
+         combine: EE => EE.length ? EE[0] : void 0,
+         static: !0
+       }),
+       Mm = nE.define(),
+       em = nE.define(),
+       Am = nE.define(),
+       Pm = nE.define({
+ ... (77 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1004` → after: `L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1433) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1004)

```diff
-       return ee.wx(VP)
+       return null == EE ? Qm : Array.isArray(EE) ? EE : [EE]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1008` → after: `L1445-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1445-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1445-L1513) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1008)

```diff
-       return 0 === ee.index(2) ? null : function(ee) {
+       return mE => {
+         if (!/\S/.test(mE)) return im.Space;
+         if (function(EE) {
+             if (Rm) return Rm.test(EE);
+             for (let mE = 0; mE < EE.length; mE++) {
+               let XE = EE[mE];
+               if (/\w/.test(XE) || XE > "\x80" && (XE.toUpperCase() != XE.toLowerCase() || sm.test(XE))) return !0
+             }
+             return !1
+           }(mE)) return im.Word;
+         for (let XE = 0; XE < EE.length; XE++)
+           if (mE.indexOf(EE[XE]) > -1) return im.Word;
+         return im.Other
+       }
+     }
+     class fm {
+ ... (53 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1010-L1012` → after: `L1515-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1515-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1515-L1517) · [Before (L1010-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1010-L1012)

```diff
-           qN: ee.float(),
-           yN: ee.long(),
-           YN: ee.long()
+           changes: uE,
+           selection: wE.create(OE, mE.mainIndex),
+           effects: pE
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1014` → after: `L1519-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1519-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1519-L1621) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1014)

```diff
-       }(ee)
+       }
+       changes() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return EE instanceof BE ? EE : BE.of(EE, this.doc.length, this.facet(fm.lineSeparator))
+       }
+       toText(EE) {
+         return eE.of(EE.split(this.facet(fm.lineSeparator) || iE))
+       }
+       sliceDoc() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(EE, mE, this.lineBreak)
+       }
+       facet(EE) {
+         let mE = this.config.address[EE.id];
+         return null == mE ? EE.default : (qm(this, mE), Cm(this, mE))
+ ... (87 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1017-L1026` → after: `L1624-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1624-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1624-L1656) · [Before (L1017-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1017-L1026)

```diff
-     function ZP(ee) {
-       return {
-         blockName: ee.str(),
-         OP: ee.bool(),
-         cP: ee.bool(),
-         aP: ee.bool(),
-         bP: ee.float(),
-         eN: ee.float(),
-         PN: ee.long(),
-         NN: SP(ee)
+     function Km(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         uE = {};
+       for (let OE of EE)
+         for (let EE of Object.keys(OE)) {
+           let mE = OE[EE],
+             pE = uE[EE];
+           if (void 0 === pE) uE[EE] = mE;
+           else if (pE === mE || void 0 === mE);
+           else {
+             if (!Object.hasOwnProperty.call(XE, EE)) throw new Error("Config merge conflict for field " + EE);
+             uE[EE] = XE[EE](pE, mE)
+           }
+         }
+       for (let OE in mE) void 0 === uE[OE] && (uE[OE] = mE[OE]);
+       return uE
+ ... (17 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1030-L1033` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1660-L1661) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1030-L1033)

```diff
-     function jP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return ee.wx(ZP)
-       }(ee)
+     function Wm(EE, mE) {
+       return EE == mE || EE.constructor == mE.constructor && EE.eq(mE)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1035-L1039` → after: `L1663-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1663-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1663-L1669) · [Before (L1035-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1035-L1039)

```diff
- 
-     function KP(ee) {
-       return {
-         fP: ee.str(),
-         IP: jP(ee)
+     gm.prototype.startSide = gm.prototype.endSide = 0, gm.prototype.point = !1, gm.prototype.mapMode = sE.TrackDel;
+     class xm {
+       constructor(EE, mE, XE) {
+         this.from = EE, this.to = mE, this.value = XE
+       }
+       static create(EE, mE, XE) {
+         return new xm(EE, mE, XE)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1043-L1046` → after: `L1673-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1673-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1673-L1718) · [Before (L1043-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1043-L1046)

```diff
-     function zP(ee) {
-       return {
-         blockName: ee.str(),
-         frequency: ee.float()
+     function Nm(EE, mE) {
+       return EE.from - mE.from || EE.value.startSide - mE.value.startSide
+     }
+     class Fm {
+       constructor(EE, mE, XE, uE) {
+         this.from = EE, this.to = mE, this.value = XE, this.bXE = uE
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           OE = XE ? this.to : this.from;
+         for (let pE = uE, lE = OE.length;;) {
+           if (pE == lE) return pE;
+           let uE = pE + lE >> 1,
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1049-L1051` → after: `L1721-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1721-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1721-L1900) · [Before (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1049-L1051)

```diff
- 
-     function WP(ee) {
-       return ee.wx(zP)
+     class wm {
+       constructor(EE, mE, XE, uE) {
+         this.chunkPos = EE, this.chunk = mE, this.nextLayer = XE, this.bXE = uE
+       }
+       static create(EE, mE, XE, uE) {
+         return new wm(EE, mE, XE, uE)
+       }
+       get length() {
+         let EE = this.chunk.length - 1;
+         return EE < 0 ? 0 : Math.max(this.chunkEnd(EE), this.nextLayer.length)
+       }
+       get size() {
+         if (this.isEmpty) return 0;
+         let EE = this.nextLayer.size;
+         for (let mE of this.chunk) EE += mE.value.length;
+         return EE
+ ... (164 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1054-L1059` → after: `L1903-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L1903-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L1903-L2003) · [Before (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1054-L1059)

```diff
-     function kP(ee) {
-       return {
-         sN: ee.str(),
-         QN: ee.str(),
-         frequency: ee.float(),
-         xN: WP(ee)
+     function nm(EE, mE, XE) {
+       let uE = new Map;
+       for (let pE of EE)
+         for (let EE = 0; EE < pE.chunk.length; EE++) pE.chunk[EE].bXE <= 0 && uE.set(pE.chunk[EE], pE.chunkPos[EE]);
+       let OE = new Set;
+       for (let pE of mE)
+         for (let EE = 0; EE < pE.chunk.length; EE++) {
+           let mE = uE.get(pE.chunk[EE]);
+           null == mE || (XE ? XE.mapPos(mE) : mE) != pE.chunkPos[EE] || (null === XE || void 0 === XE ? void 0 : XE.touchesRange(mE, mE + pE.chunk[EE].length)) || OE.add(pE.chunk[EE])
+         }
+       return OE
+     }
+     class Vm {
+       constructor(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = EE, this.skip = mE, this.HXE = XE, this.rank = uE
+ ... (85 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1063-L1064` → after: `L2007-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2007-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2007-L2089) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1063-L1064)

```diff
-     function DP(ee) {
-       return ee.wx(kP)
+     function km(EE, mE) {
+       for (let XE = EE[mE];;) {
+         let uE = 1 + (mE << 1);
+         if (uE >= EE.length) break;
+         let OE = EE[uE];
+         if (uE + 1 < EE.length && OE.compare(EE[uE + 1]) >= 0 && (OE = EE[uE + 1], uE++), XE.compare(OE) < 0) break;
+         EE[uE] = XE, EE[mE] = OE, mE = uE
+       }
+     }
+     class rm {
+       constructor(EE, mE, XE) {
+         this.HXE = XE, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ym.from(EE, mE, XE)
+       }
+       goto(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(EE, mE), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = EE, this.endSide = mE, this.openStart = -1, this.next(), this
+ ... (67 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1067-L1074` → after: `L2092-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2092-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2092-L2104) · [Before (L1067-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1067-L1074)

```diff
-     function JP(ee) {
-       return {
-         blockName: ee.str(),
-         radius: ee.long(),
-         hN: ee.long(),
-         oP: ee.long(),
-         gP: ee.long(),
-         uN: ee.float()
+     function Zm(EE, mE, XE, uE, OE, pE) {
+       EE.goto(mE), XE.goto(uE);
+       let lE = uE + OE,
+         UE = uE,
+         DE = uE - mE,
+         qE = !!pE.boundChange;
+       for (let CE = !1;;) {
+         let mE = EE.to + DE - XE.to,
+           uE = mE || EE.endSide - XE.endSide,
+           OE = uE < 0 ? EE.to + DE : XE.to,
+           IE = Math.min(OE, lE);
+         if (EE.point || XE.point ? (EE.point && XE.point && Wm(EE.point, XE.point) && dm(EE.activeForPoint(EE.to), XE.activeForPoint(XE.to)) || pE.comparePoint(UE, IE, EE.point, XE.point), CE = !1) : (CE && pE.boundChange(UE), IE > UE && !dm(EE.active, XE.active) && pE.compareRan … [truncated]
+         UE = OE, uE <= 0 && EE.next(), uE >= 0 && XE.next()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1078-L1079` → after: `L2108-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2108-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2108-L2112) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1078-L1079)

```diff
-     function vP(ee) {
-       return ee.wx(JP)
+     function dm(EE, mE) {
+       if (EE.length != mE.length) return !1;
+       for (let XE = 0; XE < EE.length; XE++)
+         if (EE[XE] != mE[XE] && !Wm(EE[XE], mE[XE])) return !1;
+       return !0
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1082-L1091` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2115-L2117) · [Before (L1082-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1082-L1091)

```diff
-     function pP(ee) {
-       return {
-         oP: ee.long(),
-         gP: ee.long(),
-         GP: ee.long(),
-         rP: ee.bool(),
-         BP: KP(ee),
-         tN: DP(ee),
-         LN: vP(ee)
-       }
+     function am(EE, mE) {
+       for (let XE = mE, uE = EE.length - 1; XE < uE; XE++) EE[XE] = EE[XE + 1];
+       EE.pop()
```
