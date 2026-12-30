# Changed — Bundle Modifications Report (Part 013 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `13 / 85` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 27. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L785-L819` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L453-L454) · [Before (L785-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L785-L819)

```diff
-     function aH(mm) {
-       let {
-         status: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), [Am, Bm] = (0, dm.useState)(!1), Pm = (0, mH.k)(), bm = (0, am.w)(Hm, !Pm).canAccept, km = (0, tm.jsxs)(tm.Fragment, {
-         children: [(0, tm.jsx)(Dm.d, {
-           name: am.t.icon
-         }), Um(am.t.labelKey)]
-       });
-       return (0, tm.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, tm.jsx)("p", {
-           children: Um(null !== Hm.agreement ? "creatorMonetise:reacceptLine" : am.t.lineKey)
-         }), bm && (0, tm.jsx)(Lm.h, {
- ... (19 more removed lines; see GitHub link above)
+     function gm() {
+       return [...am.keys()]
```

#### 28. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L823-L899` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L458) · [Before (L823-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L823-L899)

```diff
-       let {
-         schematicId: Hm,
-         gameName: Um,
-         published: Pm,
-         earnings: Lm,
-         isOwner: Fm,
-         isDeveloper: hm,
-         load: bm
-       } = mm;
-       const {
-         t: am
-       } = (0, xm.I)(), {
-         state: km,
-         onProduct: Rm,
-         onDeleted: lm
-       } = bm, Im = (0, Ym.N)(Hm), Nm = (0, dm.useMemo)((() => "loaded" === Im.status ? new Map(Im.data.bySku.map((mm => {
- ... (61 more removed lines; see GitHub link above)
+       Xm.push(mm)
```

#### 29. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L903-L915` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L485-L489) · [Before (L903-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L903-L915)

```diff
-       let {
-         ownerDbId: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)();
-       return (0, tm.jsxs)(Pm.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, rm.e)(Hm),
-         children: [Um("creatorMonetise:creatorDashboard"), (0, tm.jsx)(Dm.d, {
-           name: "arrow-right"
-         })]
-       })
+       Om = mm
+     }
+ 
+     function Km() {
+       return Om
```

#### 30. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L919-L922` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L493-L497) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L919-L922)

```diff
-       return (0, tm.jsx)(kH, {
-         ...mm,
-         load: (0, Ym.F)(mm.schematicId)
-       })
+       nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
+     }
+ 
+     function em() {
+       return nm
```

#### 31. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L926-L962` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L501-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L501-L510) · [Before (L926-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L926-L962)

```diff
-       let {
-         isDeveloper: Hm,
-         viewed: Um,
-         ...dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Dm = (0, am.y)(null === Um || void 0 === Um ? void 0 : Um.owner, {
-         refresh: !0
-       });
-       if ("loading" === Dm.kind) return (0, tm.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, tm.jsx)(Bm.e, {})
-       });
-       if ("error" === Dm.kind) return (0, tm.jsx)("div", {
-         className: "StudioPageMessage",
- ... (21 more removed lines; see GitHub link above)
+       gm = mm
+     }
+ 
+     function bm() {
+       return gm
+     }
+ 
+     function Vm() {
+       var mm, xm;
+       return !0 === (null === (mm = nm) || void 0 === mm || null === (xm = mm.currentViewer) || void 0 === xm ? void 0 : xm.inPlayback)
```

#### 32. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L966-L988` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L540) · [Before (L966-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L966-L988)

```diff
-       let {
-         onOwnerKnown: Hm,
-         ...Um
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Dm = (0, Ym.F)(Um.schematicId), Pm = "loaded" === Dm.state.status ? Dm.state.data.ownerDbId : null;
-       return (0, dm.useEffect)((() => {
-         null !== Pm && (null === Hm || void 0 === Hm || Hm(Pm))
-       }), [Pm, Hm]), "loading" === Dm.state.status ? (0, tm.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, tm.jsx)(Bm.e, {})
-       }) : "error" === Dm.state.status ? (0, tm.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Am("creatorMonetise:productsFailed")
-       }) : (0, tm.jsx)(IH, {
- ... (7 more removed lines; see GitHub link above)
+       return (mm / Xm).toFixed(1)
```

#### 33. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L992-L1012` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L558-L562) · [Before (L992-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L992-L1012)

```diff
-       let {
-         isOwner: Hm,
-         isDeveloper: Um,
-         onOwnerKnown: dm,
-         ...xm
-       } = mm;
-       const Am = (0, mH.k)();
-       return (0, tm.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [Am && (0, tm.jsx)(NH, {
-           ...xm,
-           onOwnerKnown: dm
-         }), !Am && Hm && (0, tm.jsx)(IH, {
-           ...xm,
-           isDeveloper: Um
-         }), !Am && !Hm && (0, tm.jsx)(lH, {
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === mm ? -1 : Xm.indexOf(mm)
+     }
+ 
+     function Ym(mm, xm) {
+       return gm(xm) > gm(mm) ? xm : mm
```

#### 34. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1015` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L565) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1015)

```diff
-   10385: (mm, Hm, Um) => {
+   10308: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1019` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L570) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1019)

```diff
-       h: () => Lm
+       g: () => cm
```

#### 36. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1021-L1026` → after: `L572-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L572-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L572-L585) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1021-L1026)

```diff
-     var dm = Um(10380),
-       xm = Um(780),
-       Am = Um(1471),
-       Dm = Um(4911),
-       Bm = Um(1822),
-       Pm = Um(1361);
+     const am = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
+         length: 10
+       }, ((mm, xm) => `Digit${xm}`)), ...Array.from({
+         length: 12
+       }, ((mm, xm) => `F${xm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((mm, xm) => `Numpad${xm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Xm = new Map(am.map(((mm, xm) => [mm, xm])));
+ 
+     function Om(mm) {
+       var xm;
+       return null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : 0
+     }
+     const nm = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 37. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1029-L1033` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L588) · [Before (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1029-L1033)

```diff
-       const Hm = (0, dm.d)(mm);
-       return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
-         minimumFractionDigits: Hm,
-         maximumFractionDigits: Hm
-       })
+       return /^Key[A-Z]$/.test(mm) ? "letter" : /^(Digit|Numpad)\d$/.test(mm) ? "digit" : nm.has(mm) ? "symbol" : null
```

#### 38. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1035-L1041` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L590) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1035-L1041)

```diff
-     const Fm = [{
-       id: "superGems",
-       icon: (0, Pm.jsx)(Dm.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Pm.jsx)(Dm.c, {})
-     }];
+     const Ym = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 39. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1044-L1078` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L593) · [Before (L1044-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/175.js#L1044-L1078)

```diff
-       let {
-         earnings: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Am.I)();
-       return null === Hm ? (0, Pm.jsx)("td", {
-         children: "-"
-       }) : (0, Pm.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Pm.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: Lm(Hm.total)
-         }), (0, Pm.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: Fm.map((mm => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << Ym.indexOf(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   55749: (mm, Hm, Um) => {
+   44286: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => EH
+       default: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L21` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L8-L25) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L8-L21)

```diff
-     var dm = Um(2704),
-       xm = Um(43067),
-       Am = Um(1814),
-       Dm = Um(1972),
-       Bm = Um(5626),
-       Pm = Um(4052),
-       Lm = Um(6234);
-     Um(5400);
-     var Fm = Um(2803),
-       hm = Um(1471),
-       bm = Um(5352),
-       am = Um(4911),
-       km = Um(50),
-       Rm = Um(1319),
+     Qm(8625), Qm(10323), Qm(10329);
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(8555),
+       nm = Qm(1835),
+       gm = Qm(1949),
+       Ym = Qm(2007),
+       cm = Qm(1934),
+       Km = Qm(2033),
+       ym = Qm(10361),
+       em = Qm(10365),
+       Fm = Qm(7984),
+       bm = Qm(10392),
+       Vm = Qm(1523),
+       Dm = Qm(1807),
+       um = Qm(1394),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L23-L58` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L27-L52) · [Before (L23-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L23-L58)

```diff
-       Im = Um(1946);
-     class Nm {
-       constructor(mm, Hm) {
-         this.delayMs = mm, this.now = Hm, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const mm = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       Am = Qm(10417),
+       Zm = Qm(5911),
+       km = Qm(2307),
+       om = Qm(7848),
+       Sm = Qm(10645),
+       Tm = Qm(10408),
+       rm = Qm(1375);
+     const dm = 40,
+       sm = (0, am.memo)((function(mm) {
+         let {
+           name: xm,
+           assets: Qm,
+           picked: am,
+           onPick: Xm
+         } = mm;
+         const Om = (0, Am.h)(xm) ? (0, Tm.h)(xm) : xm;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L60-L67` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L54-L59) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L60-L67)

```diff
-           onKeyDownCapture: Hm => {
-             if ("Enter" === Hm.key || " " === Hm.key) return Hm.repeat || !mm.isReady() ? (Hm.preventDefault(), void Hm.stopPropagation()) : void mm.pressStarted()
-           }
-         }
-       }
-     }
-     var pm = Um(1361);
-     const Mm = 2100;
+           children: (0, rm.jsx)(Sm.e, {
+             name: xm,
+             assets: Qm
+           })
+         })
+       }));
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L71-L75` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L63-L66) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L71-L75)

```diff
-         disabled: Hm = !1,
-         loading: Um = !1,
-         onBuy: dm,
-         analyticsClick: xm,
-         children: Am
+         names: xm,
+         assets: Qm,
+         picked: am,
+         onPick: Xm
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L77-L99` → after: `L68-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L68-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L68-L76) · [Before (L77-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L77-L99)

```diff
-       const [Bm] = (0, km.useState)((() => new Nm(Mm, (() => performance.now())))), {
-         ready: Pm,
-         wrapperProps: Lm
-       } = sm(Bm);
-       return (0, pm.jsxs)("div", {
-         className: lm()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !Pm
-         }),
-         ...Lm,
-         children: [(0, pm.jsx)(Im.h, {
-           disabled: Hm,
-           loading: Um,
-           padDefaultFocus: !0,
-           onClick: () => {
-             Bm.takeClick() && null === document.pointerLockElement && (xm && (0, Dm.reportAnalyticsClick)(xm), dm())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const Om = (0, om.e)();
+       return (0, rm.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (Om ? xm : xm.slice(0, dm)).map((mm => (0, rm.jsx)(sm, {
+           name: mm,
+           assets: Qm,
+           picked: mm === am,
+           onPick: Xm
+         }, mm)))
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L115-L116` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L82-L84) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L115-L116)

```diff
-         title: Hm,
-         aside: Um
+         picked: xm,
+         assets: Qm,
+         onPick: Om
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L118-L123` → after: `L86-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L86-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L86-L127) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L118-L123)

```diff
-       return (0, pm.jsxs)(Zm.b, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, pm.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: Hm
-         }), Um]
+       const {
+         t: nm
+       } = (0, Xm.A)(), [gm, Ym] = (0, am.useState)((() => (0, Am.h)(xm) ? "symbols" : "items")), [cm, Km] = (0, am.useState)(""), ym = (0, Tm.j)(cm), em = "" !== ym, {
+         shown: Fm,
+         total: bm
+       } = (0, am.useMemo)((() => (0, Tm.c)(gm, ym)), [gm, ym]), Vm = (0, am.useMemo)((() => [{
+         value: "items",
+         label: nm("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: nm("creatorMonetise:iconKind_symbols")
+       }]), [nm]);
+       return (0, rm.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, rm.jsx)(km.b, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L129` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L139) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L129)

```diff
-         kind: Hm
+         code: xm
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L133` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L143) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L133)

```diff
-       } = (0, hm.I)();
+       } = (0, Xm.A)(), [Om, gm] = (0, Em.m)(), Ym = (0, am.useRef)(null), cm = Qm(Om ? "general:copied" : "general:copy");
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L135-L139` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L145-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L145-L164) · [Before (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L135-L139)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, pm.jsx)("div", {
-           children: Um("creatorPurchase:testFree")
-         }), "membership" === Hm && (0, pm.jsx)("div", {
-           children: Um("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, rm.jsx)("pre", {
+           ref: Ym,
+           className: "CodeSnippetText",
+           children: xm
+         }), (0, rm.jsx)("button", {
+           type: "button",
+           className: Jm()("CodeSnippetCopy", {
+             CodeSnippetCopied: Om
+           }),
+           title: cm,
+           "aria-label": cm,
+           onClick: () => {
+             (0, Im.i)(xm).then(gm, (mm => {
+               console.error("Failed to copy a code snippet", mm), document.getSelection().selectAllChildren(Ym.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L146-L147` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L194-L195) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L146-L147)

```diff
-         icon: Hm,
-         className: Um
+         kind: xm,
+         sku: Qm
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L149-L155` → after: `L197-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L197-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L197-L216) · [Before (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L149-L155)

```diff
-       return (0, pm.jsxs)("div", {
-         className: Um,
-         children: [(0, jm.m)(Hm) && (0, pm.jsx)(Cm.d, {
-           name: Hm
-         }), !(0, jm.m)(Hm) && (0, pm.jsx)(nm.c, {
-           itemName: Hm,
-           amount: 0
+       const {
+         t: am
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: [(0, rm.jsx)(Bm, {
+           code: Mm(xm, Qm, {
+             prompt: am(`creatorMonetise:codePrompt_${xm}`),
+             grant: am(`creatorMonetise:codeGrant_${xm}`)
+           })
+         }), (0, rm.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: pm.j,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: mm => {
+             (0, wm.d)(mm, `${Nm.c}${pm.j}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L162-L163` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L225-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L225-L237) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L162-L163)

```diff
-         prompt: Hm,
-         price: Um
+         kind: xm,
+         product: Qm,
+         statusAction: Om,
+         form: gm,
+         assets: Ym,
+         skuFollowsName: Km,
+         iconFollowsName: ym,
+         showCode: em,
+         problemOf: Fm,
+         update: Vm,
+         showProblem: Dm,
+         onSkuTyped: um,
+         onPickIcon: Pm
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L166-L171` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L243-L246) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L166-L171)

```diff
-         className: lm()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(Um)
-         }),
-         children: [(0, pm.jsx)(um, {
-           icon: Hm.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== Qm && (0, rm.jsx)(Wm.i, {
+           product: Qm,
+           action: Om
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L173-L178` → after: `L248-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L248-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L248-L347) · [Before (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L173-L178)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, pm.jsx)("b", {
-             children: Hm.name
-           }), "" !== Hm.description && (0, pm.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: Hm.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, rm.jsxs)(cm._, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: tm("creatorMonetise:iconChange"),
+             onClick: Pm,
+             children: [(0, rm.jsx)(Sm.e, {
+               name: gm.icon,
+               assets: Ym
+             }), (0, rm.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, rm.jsx)(nm.d, {
+                 name: "pen"
+               })
+             })]
+           }), (0, rm.jsx)(Um.g, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L180` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L349-L355) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L180)

```diff
-         }), Um]
+         }), em && (0, rm.jsx)(Um.g, {
+           label: tm("creatorMonetise:codeLabel"),
+           children: (0, rm.jsx)(im, {
+             kind: xm,
+             sku: gm.sku
+           })
+         })]
```

#### 19. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L186-L187` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L361-L366) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L186-L187)

```diff
-         hint: Hm,
-         label: Um
+         kind: xm,
+         price: Qm,
+         locked: am,
+         problem: Om,
+         onChange: nm,
+         onBlur: gm
```

#### 20. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L189-L197` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L368-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L368-L391) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L189-L197)

```diff
-       return (0, pm.jsxs)(pm.Fragment, {
-         children: [(0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Hm
-         }), (0, pm.jsx)(Im.h, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: Um
-         })]
+       const {
+         t: Ym
+       } = (0, Xm.A)();
+       return (0, rm.jsx)(Um.g, {
+         label: Ym(`creatorMonetise:priceLabel_${xm}`),
+         caption: Ym(am ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${xm}`, hm.d),
+         problem: Om,
+         children: (0, rm.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, rm.jsx)(jm.b, {
+             kind: xm
+           }), am && (0, rm.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Qm
+           }), !am && (0, rm.jsx)(km.b, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L203-L204` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L400-L405) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L203-L204)

```diff
-         messageKey: Hm,
-         onRetry: Um
+         kind: xm,
+         game: Qm,
+         product: Om,
+         assets: nm,
+         onSaved: gm,
+         close: Ym
```

#### 22. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L206-L219` → after: `L407-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L407-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L407-L556) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L206-L219)

```diff
-       return (0, pm.jsx)(Xm.d, {
-         messageKey: Hm,
-         retry: Um,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function rm() {
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, pm.jsx)(om.e, {})
+       const {
+         t: Km
+       } = (0, Xm.A)(), {
+         userContext: ym
+       } = (0, um.d)(), em = null === Om, [Fm, bm] = (0, am.useState)((() => null === Om ? (0, hm.v)(xm) : (0, hm.c)(Om))), [Vm, tm] = (0, am.useState)(new Set), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [dm, sm] = (0, am.us … [truncated]
+       (0, am.useEffect)((() => {
+         if (em) return (0, Pm.d)((() => {
+           (0, Tm.e)()
+         }))
+       }), [em]);
+       const Im = (0, hm.g)(xm, Fm, em ? Qm.products : null),
+         Em = Object.keys(Im).length > 0,
+         Bm = (0, hm.q)(Om, Fm),
+         pm = mm => {
+           wm(null), bm((xm => ({
+             ...xm,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L229` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L565) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L225-L229)

```diff
-         ending: {
-           messageKey: Hm,
-           tone: Um
-         },
-         item: dm
+         hG: xm
```

#### 24. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L233-L240` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L569-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L569-L589) · [Before (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L233-L240)

```diff
-       } = (0, hm.I)();
-       return (0, pm.jsx)("div", {
-         className: lm()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === Um
-         }),
-         children: xm(Hm, {
-           item: dm
-         })
+       } = (0, Xm.A)(), am = (0, mx.p)();
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, rm.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: Qx.map(((mm, xm) => (0, rm.jsxs)("li", {
+             children: [(0, rm.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: xm + 1
+             }), Qm(`creatorMonetise:${mm}`)]
+           }, mm)))
+         }), (0, rm.jsxs)(cm.l, {
+           className: "CreatorProductEmptyAdd",
+           disabled: am,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L247-L251` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L596-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L596-L603) · [Before (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L247-L251)

```diff
-         shortBy: Um,
-         source: dm,
-         onPaid: xm,
-         onLogIn: Am,
-         onOpenStore: Dm
+         kind: Qm,
+         game: Om,
+         countBySku: gm,
+         assets: Ym,
+         canEdit: Km,
+         isDeveloper: ym,
+         onProduct: em,
+         onDeleted: Fm
```

#### 26. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L255-L276` → after: `L607-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L607-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L607-L648) · [Before (L255-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L255-L276)

```diff
-       } = (0, hm.I)(), {
-         bundles: Pm,
-         loadFailed: Lm,
-         retry: Fm,
-         purchaseUnderWay: bm,
-         notice: Rm,
-         buyBundle: Im
-       } = (0, Qm.e)(Um, Am, {
-         tagsShown: !1
-       }), [Nm, sm] = (0, km.useState)(null);
-       if (Lm) return (0, pm.jsx)(Sm, {
-         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
-         onRetry: Fm
-       });
-       if (!Pm) return (0, pm.jsx)(rm, {});
-       const {
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), Dm = (0, mx.p)(), [um, Pm] = (0, am.useState)(void 0), tm = (0, am.useMemo)((() => (0, Cm.D)(Om.products.filter((mm => mm.kind === Qm)))), [Om.products, Qm]), Jm = tm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= bm.q[Q … [truncated]
+         Pm(mm)
+       }), []), km = (0, am.useCallback)((() => {
+         Pm(null)
+       }), []), om = (0, am.useCallback)((() => {
+         Pm(void 0)
+       }), []), Sm = void 0 === um || null === um ? null : null !== (xm = tm.find((mm => mm.sku === um))) && void 0 !== xm ? xm : null;
+       return (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, rm.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, rm.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, rm.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, rm.jsx)(jm.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L278-L301` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L650-L658) · [Before (L278-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L278-L301)

```diff
-             const Hm = mm === Zm;
-             return (0, pm.jsxs)("button", {
-               type: "button",
-               className: lm()("CreatorPurchaseBundle", {
-                 Selected: Hm
-               }),
-               "aria-pressed": Hm,
-               disabled: bm,
-               onClick: () => {
-                 sm(mm.sku)
-               },
-               children: [(0, pm.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, pm.jsx)(am.d, {
-                   amount: mm.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var xm;
+             return (0, rm.jsx)(xx.b, {
+               product: mm,
+               count: null === gm ? null : null !== (xm = gm.get(mm.sku)) && void 0 !== xm ? xm : 0,
+               assets: Ym,
+               isDeveloper: ym,
+               onEdit: Km ? Zm : void 0,
+               onProduct: em,
+               onDeleted: Fm
```

#### 28. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L304-L328` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L661-L667) · [Before (L304-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L304-L328)

```diff
-         }), jm && Cm > 0 && (0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Bm("creatorPurchase:leftOver", {
-             amount: Cm.toLocaleString()
-           })
-         }), !jm && (0, pm.jsx)(tm.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: Dm,
-           children: Bm("creatorPurchase:getMoreGems")
-         }), (0, pm.jsx)(Xm.b, {
-           notice: Rm,
-           className: "CreatorPurchaseNotice"
-         }), (0, pm.jsx)(Km, {
-           loading: bm,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== um && (null === um || null !== Sm) && (0, rm.jsx)(Hm, {
+           kind: Qm,
+           game: Om,
+           product: Sm,
+           assets: Ym,
+           onSaved: em,
+           close: om
```

#### 29. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L332-L333` → after: `L671-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L671-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L671-L693) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L332-L333)

```diff
-     var Em = Um(3135),
-       Vm = Um(40141);
+     var Ox = Qm(454),
+       nx = Qm(4998),
+       gx = Qm(10351);
+     const Yx = [{
+         id: "superGems",
+         icon: (0, rm.jsx)(nx.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, rm.jsx)(nm.d, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, rm.jsx)(nx.g, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L337-L345` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L697-L700) · [Before (L337-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L337-L345)

```diff
-         prompt: Hm,
-         buy: Um,
-         store: dm,
-         data: xm,
-         spendable: Am,
-         shortOutcome: Dm,
-         endings: Bm,
-         gaveUp: Pm,
-         onShort: Lm
+         label: xm,
+         icon: Qm,
+         value: am,
+         lead: Xm
```

#### 31. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L347-L349` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L702-L707) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L347-L349)

```diff
-       const Fm = (0, Em.b)(),
-         [hm, bm] = (0, km.useState)({
-           kind: "choose"
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: Jm()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Xm
```

#### 32. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L351-L434` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L709-L716) · [Before (L351-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L351-L434)

```diff
-         am = (0, km.useCallback)((() => {
-           (async () => {
-             let mm;
-             bm({
-               kind: "buying"
-             });
-             try {
-               mm = await Um(Hm.price)
-             } catch (xm) {
-               console.error("Creator purchase: sending failed", Hm.sku, xm), mm = "failed"
-             }
-             if ("purchased" !== mm) {
-               if (Fm.current) mm === Dm ? (await Lm(), Fm.current && bm({
-                 kind: "choose"
-               })) : bm({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, rm.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Qm, xm]
+         }), (0, rm.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: am
+         })]
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L440-L443` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L721-L723) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L440-L443)

```diff
-         prompt: dm,
-         buy: xm,
-         onLogIn: Am,
-         onOpenStore: Dm
+         state: xm,
+         hasApproved: Qm,
+         earnings: am
```

#### 34. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L447-L494` → after: `L727-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L727-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L727-L772) · [Before (L447-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L447-L494)

```diff
-       } = (0, hm.I)(), Pm = (0, Fm.usePurchasesAllowed)(), Lm = (0, bm.usePremiumCurrencyWalletState)(), km = null !== (Hm = null === (Um = Lm.data) || void 0 === Um ? void 0 : Um.balance) && void 0 !== Hm ? Hm : null, Rm = Om(bm.premiumCurrencyWalletStore, {
-         skip: dm.isTest
-       }), {
-         step: lm,
-         purchase: Im,
-         onPaid: Nm
-       } = Wm({
-         prompt: dm,
-         buy: xm,
-         store: bm.premiumCurrencyWalletStore,
-         data: Lm.data,
-         spendable: mm => mm.balance,
-         shortOutcome: "notEnough",
-         endings: fm,
-         gaveUp: Gm,
-         onShort: wm
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), gm = "loaded" === xm.status && (xm.data.superGems > 0 || xm.data.bySku.length > 0);
+       return Qm || gm || "error" === xm.status ? (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, rm.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "coins"
+           }), Om("creatorMonetise:salesTitle")]
+         }), (0, rm.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: Yx.map((mm => {
+             let {
+               id: Qm,
+               icon: am,
+               lead: Xm
+             } = mm;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L503-L517` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L775-L778) · [Before (L503-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L503-L517)

```diff
-         }), cm && (0, pm.jsx)(Km, {
-           disabled: Mm,
-           loading: Mm,
-           analyticsClick: {
-             id: "creator_purchase.confirm",
-             value: dm.sku
-           },
-           onBuy: Im,
-           children: (0, pm.jsxs)("span", {
-             className: "PremiumCurrencyPurchaseBuy",
-             children: [Bm("general:buy"), (0, pm.jsx)("span", {
-               children: "\xb7"
-             }), (0, pm.jsx)(am.d, {
-               amount: dm.price
-             })]
+         }), null === am && (0, rm.jsx)("p", {
+           className: "StudioMonetiseSalesNote",
+           children: Om("creatorMonetise:earningsPerPlayerNone", {
+             days: Ox.qb
```

#### 36. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L528-L529` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L781) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L528-L529)

```diff
-       });
-       var tm
+       }) : null
```

#### 37. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L531-L547` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L783) · [Before (L531-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L531-L547)

```diff
-     var im = Um(2829),
-       mH = Um(10725),
-       HH = Um(3393),
-       UH = Um(6299),
-       dH = Um(10775),
-       xH = Um(2838),
-       AH = Um(3338),
-       DH = Um(10792),
-       BH = Um(151),
-       PH = Um(5790),
-       LH = Um(5815),
-       FH = Um(10733),
-       hH = Um(10738),
-       bH = Um(10740),
-       aH = Um(4875),
-       kH = Um(6017),
- ... (1 more removed lines; see GitHub link above)
+     const yx = [];
```

#### 38. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L551-L559` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L787) · [Before (L551-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L551-L559)

```diff
-         item: Hm,
-         coresNeeded: Um,
-         sku: dm,
-         upgrading: xm,
-         heldPlan: Am,
-         noPlan: Dm,
-         tooFewSold: Bm,
-         onPaid: Pm,
-         onLogIn: Lm
+         status: xm
```

#### 39. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L563-L577` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L791-L794) · [Before (L563-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L563-L577)

```diff
-       } = (0, hm.I)(), {
-         plans: bm,
-         loadFailed: am,
-         retry: km,
-         purchaseUnderWay: Rm,
-         subscribeHeld: lm,
-         notice: Im,
-         subscribePlan: Nm,
-         changePlan: sm
-       } = (0, hH.c)(Lm, {
-         inPopup: !0
-       }), Mm = (0, bH.g)(FH.p, null !== Am), Qm = null !== Mm.subscription && Mm.subscription.info.currentPeriodEnd <= Date.now();
-       if (am) return (0, pm.jsx)(Sm, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: km
+       } = (0, Xm.A)(), [Om, gm] = (0, am.useState)(!1), Ym = (0, mx.p)(), em = (0, Fm.q)(xm, !Ym).canAccept, bm = (0, rm.jsxs)(rm.Fragment, {
+         children: [(0, rm.jsx)(nm.d, {
+           name: Fm.o.icon
+         }), Qm(Fm.o.labelKey)]
```

#### 40. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L579-L604` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L796-L802) · [Before (L579-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L579-L604)

```diff
-       if (null === bm || Mm.loading) return (0, pm.jsx)(rm, {});
-       if (null !== Am && Qm) return Am;
-       const qm = null === xm ? (0, FH.r)(bm, Um) : (0, FH.r)((0, FH.h)(bm, xm.from.levels), xm.cores);
-       if (null === qm) return 0 === bm.length ? Dm : Bm;
-       const cm = (0, PH.e)(Fm, qm.pkg, "long"),
-         tm = 1 === Um;
-       let jm = "creatorPurchase:planNeedsBigger";
-       return qm.cores === Um && (jm = tm ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pm.jsxs)(pm.Fragment, {
-         children: [null === xm && (0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Fm(jm, {
-             item: Hm,
-             count: Um,
-             cores: qm.cores,
-             price: cm,
-             lock: (0, BH.T)(im.i)
- ... (10 more removed lines; see GitHub link above)
+       return (0, rm.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, rm.jsx)("p", {
+           children: Qm(null !== xm.agreement ? "creatorMonetise:reacceptLine" : Fm.o.lineKey)
+         }), em && (0, rm.jsx)(cm.l, {
+           onClick: () => {
+             gm(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L606-L613` → after: `L804-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L804-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L804-L813) · [Before (L606-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L606-L613)

```diff
-           onBuy: () => {
-             !async function() {
-               const mm = function(mm) {
-                   return `creatorMembership:${mm}`
-                 }(dm),
-                 Hm = await (null === xm ? Nm(qm, mm) : sm(xm.from, qm, mm));
-               "completed" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && Pm()
-             }()
+           children: bm
+         }), !em && !Ym && (0, rm.jsx)(cm.l, {
+           to: Km.z.monetise,
+           children: bm
+         }), Ym && (0, rm.jsx)(cm.l, {
+           disabled: !0,
+           children: bm
+         }), Om && (0, rm.jsx)(ym.b, {
+           close: () => {
+             gm(!1)
```

#### 42. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L615-L617` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L815-L817) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L615-L617)

```diff
-           children: Fm(null === xm ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, RH.d)() && (0, pm.jsx)(RH.c, {
-           pkg: qm.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 43. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L625-L628` → after: `L824-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L824-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L824-L830) · [Before (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L625-L628)

```diff
-         cores: dm,
-         appStorePlanChange: xm,
-         tooFewSold: Am,
-         ...Dm
+         schematicId: xm,
+         gameName: Qm,
+         published: Ym,
+         earnings: cm,
+         isOwner: Km,
+         isDeveloper: ym,
+         load: em
```

#### 44. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L630-L636` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L832-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L832-L852) · [Before (L630-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L630-L636)

```diff
-       const Bm = (0, bH.g)(FH.p, !0),
-         Pm = (0, hH.h)(Bm),
-         Lm = null !== (Hm = null === (Um = Bm.subscription) || void 0 === Um ? void 0 : Um.storePage) && void 0 !== Hm ? Hm : null;
-       if (Bm.loading) return (0, pm.jsx)(rm, {});
-       if (Bm.loadFailed && !Bm.loaded) return (0, pm.jsx)(Sm, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: Bm.reload
+       const {
+         t: Fm
+       } = (0, Xm.A)(), {
+         state: bm,
+         onProduct: Vm,
+         onDeleted: Dm
+       } = em, um = (0, Rm.L)(xm), Pm = (0, am.useMemo)((() => "loaded" === um.status ? new Map(um.data.bySku.map((mm => {
+         let {
+           sku: xm,
+           count: Qm
+         } = mm;
+         return [xm, Qm]
+       }))) : null), [um]), tm = (0, Om.d)(), Jm = "loaded" === bm.status ? bm.data.products : yx, Am = (0, am.useMemo)((() => ({
+         schematicId: xm,
+         name: Qm,
+         published: Ym,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L638-L654` → after: `L854-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L854-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L854-L898) · [Before (L638-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L638-L654)

```diff
-       if (null === Pm) {
-         const mm = xm && (0, RH.d)() && "appStore" === (null === Lm || void 0 === Lm ? void 0 : Lm.store) ? Lm.url : null;
-         return null === mm ? Dm.noPlan : (0, pm.jsx)(NH, {
-           url: mm,
-           cores: dm,
-           sku: Dm.sku,
-           tooFewSold: Am
-         })
-       }
-       return (0, pm.jsx)(lH, {
-         ...Dm,
-         upgrading: {
-           from: Pm,
-           cores: dm
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === bm.status) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Fm("creatorMonetise:productsFailed")
+       });
+       const Zm = Jm.some((mm => "approved" === mm.status)),
+         km = ym && !Km && Jm.some((mm => (0, Cm.n)(mm)));
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: [km && (0, rm.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Fm("creatorMonetise:devOnly")
+         }), Zm && !Ym && (0, rm.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "lock"
+           }), Fm("creatorMonetise:gameUnpublished")]
+         }), (0, rm.jsx)(Kx, {
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L660-L663` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L904) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L660-L663)

```diff
-         url: Hm,
-         cores: Um,
-         sku: dm,
-         tooFewSold: xm
+         ownerDbId: xm
```

#### 47. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L667-L688` → after: `L908-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L908-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L908-L914) · [Before (L667-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L667-L688)

```diff
-       } = (0, hm.I)(), {
-         plans: Dm,
-         loadFailed: Pm,
-         retry: Lm
-       } = (0, hH.c)(Bm.e, {
-         inPopup: !0
-       });
-       return Pm ? (0, pm.jsx)(Sm, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: Lm
-       }) : null === Dm ? (0, pm.jsx)(rm, {}) : null === (0, FH.r)(Dm, Um) ? xm : (0, pm.jsx)(Im.X, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: dm
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(Ym.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, pm.c)(xm),
+         children: [Qm("creatorMonetise:creatorDashboard"), (0, rm.jsx)(nm.d, {
+           name: "arrow-right"
+         })]
```

#### 48. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L712-L725` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L919-L921) · [Before (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L712-L725)

```diff
-       let {
-         shortfall: Hm,
-         plural: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, hm.I)(), Am = pH.freeFrom[Um];
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: dm(Am, {
-           memberships: (0, DH.d)(xm.code, Am, Hm.toEnd),
-           date: (0, dH.e)(xm.code, Am, Hm.until)
-         })
+       return (0, rm.jsx)(Fx, {
+         ...mm,
+         load: (0, Rm.H)(mm.schematicId)
```

#### 49. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L731-L737` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L927-L929) · [Before (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L731-L737)

```diff
-         shortfall: Hm,
-         price: Um,
-         item: dm,
-         sku: xm,
-         onOpenMemberCores: Am,
-         onPaid: Dm,
-         onLogIn: Bm
+         isDeveloper: xm,
+         viewed: Qm,
+         ...am
```

#### 50. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L741-L779` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L933-L934) · [Before (L741-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L741-L779)

```diff
-       } = (0, hm.I)(), Lm = (0, Fm.useMemberCorePlansSold)(), bm = 1 === Hm.shortBy ? "one" : "other", am = pH["ownTooFew" === Hm.kind ? "more" : "free"][bm], km = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Pm(am, {
-           count: Hm.shortBy
-         })
-       }), Rm = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:coresNotSoldHere")
-       }), lm = Lm && (0, sH.f)(Hm), Nm = mm => (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:noPlanGivesCores", {
-           cores: String(mm)
-         })
-       }), sm = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:coresRanOutHint")
- ... (23 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), nm = (0, Fm.s)(null === Qm || void 0 === Qm ? void 0 : Qm.owner, {
+         refresh: !0
```

#### 51. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L781-L809` → after: `L936-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L936-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L936-L960) · [Before (L781-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L781-L809)

```diff
-       return (0, sH.k)(Hm, Lm) ? (0, pm.jsx)(lH, {
-         item: dm,
-         coresNeeded: Um,
-         sku: xm,
-         upgrading: null,
-         heldPlan: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, sm, Km]
-         }),
-         noPlan: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, Rm]
-         }),
-         tooFewSold: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, Nm(Um)]
-         }),
-         onPaid: Dm,
-         onLogIn: Bm
- ... (13 more removed lines; see GitHub link above)
+       if ("loading" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       });
+       if ("error" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: Ym
+       } = nm.status;
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: ["monetiseManage" === Ym && void 0 === Qm && (0, rm.jsx)(Vx, {
+           ...am,
+           isOwner: !0,
+           isDeveloper: xm
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L846-L880` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L967) · [Before (L846-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L846-L880)

```diff
-         price: Hm,
-         item: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, hm.I)(), Am = (0, UH.d)(6e4), Dm = 1 === Hm ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: dm(Dm, {
-           count: Hm,
-           item: Um,
-           date: (0, dH.e)(xm.code, Dm, Am + im.i)
-         })
-       })
-     }
- ... (19 more removed lines; see GitHub link above)
+         onOwnerKnown: xm,
```

#### 53. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L922-L1005` → after: `L972-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L972-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L972-L987) · [Before (L922-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L922-L1005)

```diff
-       } = (0, hm.I)(), Pm = (0, HH.f)(mH.d, !1), {
-         reading: Lm,
-         read: Fm
-       } = Om(mH.d, {
-         skip: dm.isTest,
-         watch: vH
-       }), bm = (0, km.useCallback)((() => {
-         Fm()
-       }), [Fm]), {
-         step: Rm,
-         purchase: lm,
-         onPaid: Im
-       } = Wm({
-         prompt: dm,
-         buy: xm,
-         store: mH.d,
- ... (68 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), nm = (0, Rm.H)(Qm.schematicId), Ym = "loaded" === nm.state.status ? nm.state.data.ownerDbId : null;
+       return (0, am.useEffect)((() => {
+         null !== Ym && (null === xm || void 0 === xm || xm(Ym))
+       }), [Ym, xm]), "loading" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       }) : "error" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:productsFailed")
+       }) : (0, rm.jsx)(Dx, {
+         ...Qm,
+         isDeveloper: !1,
+         viewed: {
+           owner: nm.state.data.ownerDbId,
+           load: nm
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1125-L1127` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L993-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L993-L996) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1125-L1127)

```diff
-         prompt: Hm,
-         gate: Um,
-         close: dm
+         isOwner: xm,
+         isDeveloper: Qm,
+         onOwnerKnown: am,
+         ...Xm
```

#### 55. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1129-L1133` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L998) · [Before (L1129-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1129-L1133)

```diff
-       const {
-         t: xm
-       } = (0, hm.I)(), {
-         wrapperProps: Am
-       } = sm(Um);
+       const Om = (0, mx.p)();
```

#### 56. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1135-L1198` → after: `L1000-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1000-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1000-L1010) · [Before (L1135-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1135-L1198)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${CH}ms`
-         },
-         children: [(0, pm.jsx)(zm, {
-           title: xm("creatorPurchase:got", {
-             item: Hm.name
-           }),
-           aside: Hm.isTest && (0, pm.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: xm("creatorPurchase:testBadge")
-           })
-         }), (0, pm.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, pm.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [Om && (0, rm.jsx)(ux, {
+           ...Xm,
+           onOwnerKnown: am
+         }), !Om && xm && (0, rm.jsx)(Dx, {
+           ...Xm,
+           isDeveloper: Qm
+         }), !Om && !xm && (0, rm.jsx)(Vx, {
+           ...Xm,
+           isOwner: !1,
+           isDeveloper: Qm
```

#### 57. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1495-L1646` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1015) · [Before (L1495-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1495-L1646)

```diff
-   10775: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm
-     });
-     var dm = Um(1471);
- 
-     function xm(mm, Hm, Um) {
-       return (0, dm.h)(mm, Hm, function(mm) {
-         return 6e4 * Math.ceil(mm / 6e4)
-       }(Um), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10792: (mm, Hm, Um) => {
- ... (136 more removed lines; see GitHub link above)
+   10351: (mm, xm, Qm) => {
```

#### 58. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1650` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1019) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1650)

```diff
-       h: () => bm
+       i: () => cm
```

#### 59. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1652-L1662` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1021-L1026) · [Before (L1652-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1652-L1662)

```diff
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(5787),
-       Dm = Um(2803),
-       Bm = Um(10725),
-       Pm = Um(10733),
-       Lm = Um(6012);
- 
-     function Fm(mm) {
-       return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
-     }
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 60. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1665-L1693` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1029-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1029-L1033) · [Before (L1665-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1665-L1693)

```diff
-       return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
-     }
- 
-     function bm(mm) {
-       let {
-         subscription: Hm,
-         reload: Um
-       } = mm;
-       const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
-       return null === Hm || 0 === dm.length ? null : {
-         subscription: Hm,
-         levels: dm,
-         reload: Um
-       }
-     }
- 
- ... (13 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
+       })
```

#### 61. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1695-L1701` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1035-L1041) · [Before (L1695-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1695-L1701)

```diff
-     const km = {
-       placementId: xm.R,
-       plan: {
-         item: xm.R
-       },
-       loadPreview: null
-     };
+     const Km = [{
+       id: "superGems",
+       icon: (0, Ym.jsx)(nm.l, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Ym.jsx)(nm.g, {})
+     }];
```

#### 62. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1705-L1766` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1045) · [Before (L1705-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1705-L1766)

```diff
-         inPopup: Hm = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = (0, Dm.useMemberCorePlansSold)(),
-         {
-           offer: Fm,
-           purchaseUnderWay: hm,
-           notice: bm,
-           subscribeHeld: am,
-           mountedRef: Rm,
-           checkOut: lm,
-           retry: Im
-         } = (0, Lm.e)(km, mm),
-         [Nm, sm] = (0, dm.useState)(!1);
-       let pm = null;
-       async function Mm(mm) {
-         if (!(0, Am.d)() || Hm) return !0;
- ... (46 more removed lines; see GitHub link above)
+         earnings: xm
```

#### 63. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1783-L1803` → after: `L1048-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1048-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1048-L1075) · [Before (L1783-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1783-L1803)

```diff
-         userContext: xm
-       } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
-       Mm.current = mm;
-       const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
-       (0, dm.useEffect)((() => {
-         if (!sm) return;
-         let mm = !1;
-         const Hm = () => {
-           (async function(mm) {
-             var Hm, Um;
-             const [dm, xm] = await Promise.all([(0, Rm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, km.l)(mm.placementId)]), Am = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : lm(dm, mm.entitlementId), Dm = void 0 === Am … [truncated]
-             return [dm, null === Dm ? xm : await (0, km.l)(Dm)]
-           })(Mm.current).then((Hm => {
-             let [Um, dm] = Hm;
-             mm || (Qm({
-               for: xm,
- ... (5 more removed lines; see GitHub link above)
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
+         }), (0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+ ... (12 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1805-L2147` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1077-L1078) · [Before (L1805-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/176.js#L1805-L2147)

```diff
-         };
-         Hm();
-         const Um = Pm.d.addRefetchListener("billing", Hm);
-         return () => {
-           mm = !0, Um()
-         }
-       }), [sm, xm, pm, Cm]);
-       const om = sm && null !== mm && null !== Km && Km.for === xm,
-         zm = om ? function(mm, Hm, Um, dm) {
-           var xm, Bm;
-           const Pm = (0, am.b)(mm.customerInfo, Hm, dm),
-             Fm = null === Pm ? void 0 : lm(mm, Hm);
-           if (null === Pm || void 0 === Fm) return null;
-           const [bm, km] = Fm, Rm = (0, Lm.getBillingStore)(), Nm = (0, Lm.getBillingSurface)(), sm = Im(km), pm = km.store === Rm && null !== (xm = Um.find((mm => mm.productId === sm))) && void 0 !== xm ? xm : null;
-           return {
-             key: bm,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   44035: (mm, Hm, Um) => {
+   55472: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       emptyColumnHeight: () => sm,
-       loadHeatmapSchematic: () => pm,
-       readSchematicBlocks: () => Mm
+       onCreatorPurchaseGameMessage: () => ix
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L8-L21) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L10)

```diff
-     var dm = Um(4223),
+     var am = Qm(2695),
+       Xm = Qm(42654),
+       Om = Qm(1805),
+       nm = Qm(1969),
+       gm = Qm(5811),
+       Ym = Qm(4068),
+       cm = Qm(6334);
+     Qm(5567);
+     var Km = Qm(2798),
+       ym = Qm(1469),
+       em = Qm(5522),
+       Fm = Qm(4998),
+       bm = Qm(54),
+       Vm = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L23-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L23-L1015) · [Before (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L12-L19)

```diff
-       Am = Um(4191),
-       Dm = Um(44039),
-       Bm = Um(911),
-       Pm = Um(10466),
-       Lm = Um(44052);
-     const Fm = [{
-         name: "x",
-         type: "int"
+       um = Qm(1934);
+     class Pm {
+       constructor(mm, xm) {
+         this.delayMs = mm, this.now = xm, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const mm = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1017-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1017-L1022) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1024-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1024-L1029) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       hm = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1031-L1036) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: Fm
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L37-L41` → after: `L1038-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1038-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1038-L1099) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: Fm
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L43-L51` → after: `L1101-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1101-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1101-L1242) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...Fm, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: 125,
+         reach: .6,
+         delayMs: 40,
+         colour: 4,
+         size: 1.1,
+         spin: -360
+       }, {
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1245-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1245-L1268) · [Before (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L54-L70)

```diff
-       }],
-       bm = xm().Type.forSchema({
-         type: "record",
-         fields: hm
-       }),
-       am = xm().Type.forSchema({
-         type: "record",
-         fields: [...hm, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...Fm, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const bm = Om.NotificationProvider.showCustomPopup({
+         body: xm => {
+           Xm = xm;
+           const Qm = () => {
+             xm(), (0, gm.c)()
+           };
+           return "membership" === mm.kind ? (0, Jm.jsx)(rx, {
+             prompt: mm.prompt,
+             buy: Fm(mm.buy),
+             onOpenMemberCores: () => {
+               xm(), (0, cm.b)(mm.prompt)
+             },
+             onLogIn: Qm,
+             onClose: xm
+           }) : (0, Jm.jsx)(Rm, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1270-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1270-L1276) · [Before (L72-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: Fm
-           }
-         }]
-       }),
-       km = 2,
-       Rm = 6,
-       lm = 16,
-       Im = 4096,
-       Nm = Bm.h.Bb,
-       sm = -2147483648;
-     async function pm(mm) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: em,
+         onExitButton: em,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1278-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1278-L1286) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L91-L92)

```diff
-         surface: Um.surface,
-         topDown: Qm(Um.columnTops)
+         result: bm.getResult().then((() => (Qm || xm.isHeld || (0, nm.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: xm.sku
+         }), Qm ? "purchased" : "declined"))),
+         showSuccess: ym,
+         close: () => {
+           var mm;
+           bm.tearDownNotification(), null === (mm = Km) || void 0 === mm || mm()
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1289-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1289-L1330) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L95-L106)

```diff
-     async function Mm(mm, Hm) {
-       var Um;
-       if (mm.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const dm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength).getUint32(0, !0);
-       if (dm > Rm) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const xm = (dm >= km ? am : bm).decode(Am.fh.from(mm.subarray(4)), 0).value;
-       if (!xm) throw new Error("The file isn't a schematic.");
-       if (0 === xm.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const Bm = null !== (Um = xm.pasteOffset) && void 0 !== Um ? Um : {
-           x: 0,
-           y: 0,
-           z: 0
+     const Nx = 24e4;
+     let wx = null;
+ 
+     function Ix(mm, xm) {
+       const Qm = mm.waitingBuy;
+       mm.waitingBuy = null, null === Qm || void 0 === Qm || Qm.settle(xm)
+     }
+ 
+     function Ex(mm, xm) {
+       am.gameBridge.send("answerCreatorPurchase", {
+         XY: mm,
+         accepted: !0,
+         OY: xm
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1332-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1332-L1352) · [Before (L108-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L108-L118)

```diff
-         Pm = [Bm.x, Bm.y, Bm.z].map((mm => Math.floor(mm / Nm))),
-         Lm = xm.chunkData.map((mm => ({
-           x: mm.x + Pm[0],
-           y: mm.y + Pm[1],
-           z: mm.z + Pm[2],
-           rle: mm.rle
-         }))),
-         Fm = new Map;
-       for (const [Am, bm] of Lm.entries()) {
-         const mm = new Uint16Array(Nm ** 3);
-         Dm.decode(bm.rle, mm), Fm.set(`${bm.x},${bm.y},${bm.z}`, mm), Am % lm === lm - 1 && await qm()
+         am = mm => Qm => function(mm, xm, Qm) {
+           return new Promise((am => {
+             const Xm = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${mm.XY}`), Ix(mm, "failed")
+             }), Nx);
+             mm.waitingBuy = {
+               OY: xm,
+               settle: mm => {
+                 clearTimeout(Xm), am(Qm(mm))
+               }
+             }, Ex(mm.XY, xm)
+           }))
+         }(xm, Qm, mm);
+       return "product" === mm.cpProductKind ? {
+         kind: "product",
+         prompt: Qm,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1354-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1354-L1402) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L120-L129)

```diff
-       const hm = (mm, Hm, Um) => mm * Nm * Nm + Hm * Nm + Um,
-         Im = (mm, Hm, Um) => {
-           var dm, xm;
-           const Am = Math.floor(mm / Nm),
-             Dm = Math.floor(Hm / Nm),
-             Bm = Math.floor(Um / Nm);
-           return null !== (dm = null === (xm = Fm.get(`${Am},${Dm},${Bm}`)) || void 0 === xm ? void 0 : xm[hm(mm - Am * Nm, Hm - Dm * Nm, Um - Bm * Nm)]) && void 0 !== dm ? dm : 0
-         },
-         pm = new Map,
-         Mm = [],
+     }
+ 
+     function ix(mm) {
+       const xm = mm;
+       "prompt" === xm.cpMsg ? function(mm) {
+         var xm;
+         if ((null === (xm = wx) || void 0 === xm ? void 0 : xm.XY) === mm.cpPromptId) return void(wx.declined ? Bx(wx.XY) : null !== wx.waitingBuy && Ex(wx.XY, wx.waitingBuy.OY));
+         const Qm = {
+             XY: mm.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           am = Ux(Mx(mm, Qm));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1421-L1422) · [Before (L132-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L132-L157)

```diff
-         const mm = Fm.get(`${Dm.x},${Dm.y},${Dm.z}`),
-           Um = [Dm.x * Nm, Dm.y * Nm, Dm.z * Nm],
-           dm = (Hm, dm, xm) => Hm < 0 || dm < 0 || xm < 0 || Hm >= Nm || dm >= Nm || xm >= Nm ? Im(Um[0] + Hm, Um[1] + dm, Um[2] + xm) : mm[hm(Hm, dm, xm)],
-           xm = `${Dm.x},${Dm.z}`;
-         let Bm = pm.get(xm);
-         void 0 === Bm && (Bm = {
-           chunkX: Dm.x,
-           chunkZ: Dm.z,
-           heights: new Int32Array(Nm * Nm).fill(sm),
-           colours: new Uint8Array(Nm * Nm * 3)
-         }, pm.set(xm, Bm));
-         for (let Am = 0; Am < Nm; Am++)
-           for (let xm = 0; xm < Nm; xm++)
-             for (let Dm = 0; Dm < Nm; Dm++) {
-               const Pm = mm[hm(Am, xm, Dm)];
-               if (0 === Pm) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (em >= nm) break;
+         ym.push(Dm), em += Dm.cores, Fm = am
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1424-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1424-L1431) · [Before (L159-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L159-L167)

```diff
-       if (0 === Mm.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: xm.name,
-         surface: {
-           positions: Int32Array.from(Mm),
-           colours: Uint8Array.from(Qm),
-           count: Mm.length / 3
-         },
-         columnTops: [...pm.values()]
+       const bm = ym[ym.length - 1],
+         Vm = Ym.findLast(((mm, xm) => xm > Fm && em - bm.cores + mm.cores >= nm));
+       return void 0 !== Vm && (ym[ym.length - 1] = Vm), {
+         shortBy: Xm,
+         kind: "locked",
+         until: Km,
+         toEnd: ym,
+         upgradeTo: Om
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1440) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L172-L174)

```diff
-       if (0 === mm) return !0;
-       const Hm = Pm.k[mm];
-       return void 0 === Hm || Hm.zb || Hm.transTex || !1 === Hm.solid
+       return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L178-L208` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1458-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1458-L1490) · [Before (L178-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L178-L208)

```diff
-       let Hm = 1 / 0,
-         Um = -1 / 0,
-         dm = 1 / 0,
-         xm = -1 / 0;
-       for (const {
-           chunkX: km,
-           chunkZ: Rm,
-           heights: lm
-         }
-         of mm) lm.forEach(((mm, Am) => {
-         if (mm === sm) return;
-         const Dm = km * Nm + Am % Nm,
-           Bm = Rm * Nm + Math.floor(Am / Nm);
-         Hm = Math.min(Hm, Dm), Um = Math.max(Um, Dm), dm = Math.min(dm, Bm), xm = Math.max(xm, Bm)
-       }));
-       const Am = Um - Hm + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       });
+       Km.current = {
+         arrived: gm,
+         onArrived: Ym,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L210-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1492) · [Before (L210-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L210-L222)

```diff
-         of mm) lm.forEach(((mm, Hm) => {
-         const xm = km * Nm + Hm % Nm,
-           Am = Rm * Nm + Math.floor(Hm / Nm),
-           Dm = Math.floor((Am - dm) / Bm) * Pm + Math.floor((Um - xm) / Bm);
-         mm === sm || mm <= am[Dm] || (am[Dm] = mm, bm.data.set(Im.subarray(3 * Hm, 3 * Hm + 3), 4 * Dm), bm.data[4 * Dm + 3] = 255)
-       }));
-       return hm.putImageData(bm, 0, 0), {
-         maxX: Um,
-         minZ: dm,
-         width: Pm * Bm,
-         depth: Lm * Bm,
-         canvas: Fm
-       }
+       }), [xm, Qm])
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1501-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1501-L1507) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L225-L228)

```diff
-     function qm() {
-       return new Promise((mm => {
-         setTimeout(mm, 0)
-       }))
+     function Xm(mm, xm, Qm) {
+       return (0, am.f)(mm, xm, function(mm) {
+         return 6e4 * Math.ceil(mm / 6e4)
+       }(Qm), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1510) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L231)

```diff
-   44052: (mm, Hm, Um) => {
+   10770: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L233` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1512) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L233)

```diff
-       b: () => xm
+       c: () => Xm
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L235-L240` → after: `L1514-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1514-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1514-L1530) · [Before (L235-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L235-L240)

```diff
-     var dm = Um(44058);
-     async function xm() {
-       const {
-         averageColors: mm
-       } = await Um.e(9).then((() => Um(40298)));
-       return new dm.c(mm)
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm, Qm) {
+       const Xm = (0, am.n)(mm, xm),
+         Om = Qm.map((mm => {
+           let {
+             membershipName: xm,
+             game: Qm
+           } = mm;
+           return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
+             membership: xm,
+             game: Qm.name
+           })
+         }));
+       return new Intl.ListFormat(Xm, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L243` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1533) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L243)

```diff
-   44058: (mm, Hm, Um) => {
+   10707: (mm, xm, Qm) => {
```

#### 26. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L248-L257` → after: `L1539-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1539-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1539-L1550) · [Before (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L248-L257)

```diff
-     var dm = Um(10466);
-     const xm = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Am = [150, 150, 150],
-       Dm = -2147483648;
-     class Bm {
-       constructor(mm) {
-         this.averages = mm, this.byId = new Map
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
+     class cm extends Xm.b {
+       constructor() {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
+           retries: xm ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 27. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L259-L267` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1552-L1553) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L259-L267)

```diff
-       get(mm) {
-         var Hm, Um, Dm, Bm, Pm;
-         const Lm = this.byId.get(mm);
-         if (void 0 !== Lm) return Lm;
-         const Fm = null !== (Hm = null === (Um = dm.k[mm]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : "",
-           hm = Fm.split("|")[0],
-           bm = null !== (Dm = this.averages[Fm]) && void 0 !== Dm ? Dm : this.averages[hm],
-           am = null !== (Bm = null !== (Pm = null === bm || void 0 === bm ? void 0 : bm[0]) && void 0 !== Pm ? Pm : xm[hm]) && void 0 !== Bm ? Bm : 0 === (null === bm || void 0 === bm ? void 0 : bm.length) ? null : Am;
-         return this.byId.set(mm, am), am
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
```

#### 28. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L269-L272` → after: `L1555-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1555-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1555-L1560) · [Before (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L269-L272)

```diff
-       getDrawnIds() {
-         const mm = new Uint8Array(65536);
-         for (let Hm = 1; Hm < 65536; Hm++) void 0 !== dm.k[Hm] && null !== this.get(Hm) && (mm[Hm] = 1);
-         return mm
+       async end(mm) {
+         const xm = {
+             delegationId: mm
+           },
+           Qm = await this.send("/social/membercores/end", xm);
+         return "ended" === Qm.outcome && this.refresh(), Qm
```

#### 29. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L274-L280` → after: `L1562-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1562-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1562-L1585) · [Before (L274-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L274-L280)

```diff
-       drawPixel(mm, Hm, Um, dm, xm, Am) {
-         const Bm = function(mm, Hm, Um) {
-             const dm = mm - Hm + (mm - Um);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * dm))
-           }(dm, xm === Dm ? dm : xm, Am === Dm ? dm : Am),
-           Pm = this.get(Um);
-         mm[Hm] = Pm[0] * Bm, mm[Hm + 1] = Pm[1] * Bm, mm[Hm + 2] = Pm[2] * Bm, mm[Hm + 3] = 255
+       async endLockNow(mm) {
+         const xm = {
+           delegationId: mm
+         };
+         await this.send("/social/membercores/end-lock-now", xm), this.refresh()
+       }
+       async send(mm, xm) {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
+           retries: 0,
+           minTimeout: 3e3
+         })
+       }
+     }
+     const Km = new cm;
+ 
+     function ym() {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L284` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1593) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L284)

```diff
-   10594: (mm, Hm, Um) => {
+   10712: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L287` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1596-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1596-L1600) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L287)

```diff
-       e: () => Am
+       f: () => cm,
+       h: () => nm,
+       j: () => Km,
+       n: () => gm,
+       r: () => Om
```

#### 32. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L289-L291` → after: `L1602-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1602-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1602-L1644) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L289-L291)

```diff
-     var dm = Um(10508);
-     const xm = "Air",
-       Am = new dm.h(xm, 0, "", (0, dm.t)(""))
+     var am = Qm(2833),
+       Xm = Qm(10716);
+ 
+     function Om(mm, xm) {
+       var Qm;
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
+     }
+ 
+     function nm(mm) {
+       return mm.flatMap((mm => {
+         const xm = (0, am.M)(mm.productId);
+         return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
+           cores: xm,
+           pkg: mm
+         }]
+       })).sort(((mm, xm) => mm.cores - xm.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L293-L294` → after: `L1646-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1646-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1646-L1666) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L293-L294)

```diff
-   44039: (mm, Hm, Um) => {
-     var dm = Um(44047);
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
+ 
+     function Km(mm) {
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L297-L299` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1669-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1669-L1677) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L297-L299)

```diff
-       for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
-         for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
-         xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
+       let {
+         subscription: xm,
+         reload: Qm
+       } = mm;
+       const am = ym(Km(xm) && (0, nm.storeChangesPlansHere)() ? xm.actions.changeTo : null);
+       return null === xm || 0 === am.length ? null : {
+         subscription: xm,
+         levels: am,
+         reload: Qm
```

#### 35. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L303-L311` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1680-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1680-L1692) · [Before (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L303-L311)

```diff
-     Hm.size = xm, Hm.encode = function(mm, Hm) {
-       Hm || (Hm = new Uint8Array(xm(mm)));
-       for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
-         for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
-         for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
-         if (Am >= Dm) throw new Error("RLE buffer overflow");
-         for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
-         if (Am >= Dm) throw new Error("RLE buffer overflow");
-         Hm[Am++] = Um
+ 
+     function Fm(mm) {
+       let {
+         subscription: xm
+       } = mm;
+       const Qm = Km(xm),
+         am = ym(Qm ? xm.actions.changeAtRenewalTo : null),
+         Om = Qm ? xm.info.pendingProductId : null,
+         nm = null === Om ? null : (0, Xm.M)(Om);
+       return null === xm || 0 === am.length && null === nm ? null : {
+         subscription: xm,
+         levels: am,
+         movingTo: nm
```

#### 36. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L313-L321` → after: `L1694-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1694-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1694-L1889) · [Before (L313-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L313-L321)

```diff
-       return Hm
-     }, Hm.decode = function(mm, Hm) {
-       for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
-         for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
-         if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
-         if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
-         for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
-         if (Lm >= Bm) throw new Error("RLE buffer underrun");
-         for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
+     }
+     const bm = {
+       placementId: Xm.O,
+       plan: {
+         item: Xm.O
+       },
+       loadPreview: null
+     };
+ 
+     function Vm(mm) {
+       let {
+         inPopup: xm = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qm = (0, nm.useMemberCorePlansSold)(),
+         {
+           offer: Km,
+ ... (180 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L326-L342` → after: `L1923-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1923-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1923-L2126) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L326-L342)

```diff
-   44047: (mm, Hm) => {
-     function Um(mm) {
-       var Hm = 32;
-       return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
-     }
-     Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
-       return (mm > 0) - (mm < 0)
-     }, Hm.abs = function(mm) {
-       var Hm = mm >> 31;
-       return (mm ^ Hm) - Hm
-     }, Hm.min = function(mm, Hm) {
-       return Hm ^ (mm ^ Hm) & -(mm < Hm)
-     }, Hm.max = function(mm, Hm) {
-       return mm ^ (mm ^ Hm) & -(mm < Hm)
-     }, Hm.isPow2 = function(mm) {
-       return !(mm & mm - 1) && !!mm
- ... (1 more removed lines; see GitHub link above)
+   10594: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (188 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L2128-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L2128-L2145) · [Before (L344-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L344-L363)

```diff
-       return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
-     }, Hm.log10 = function(mm) {
-       return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
-     }, Hm.popCount = function(mm) {
-       return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
-     }, Hm.countTrailingZeros = Um, Hm.nextPow2 = function(mm) {
-       return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
-     }, Hm.prevPow2 = function(mm) {
-       return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
-     }, Hm.parity = function(mm) {
-       return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
-     };
-     var dm = new Array(256);
-     ! function(mm) {
-       for (var Hm = 0; Hm < 256; ++Hm) {
-         var Um = Hm,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10716: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       let Qm = function(mm) {
+         let xm = 0;
+         for (const {
+             cores: Qm
+           }
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L2147) · [Before (L365-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/177.js#L365-L377)

```diff
-     }(dm), Hm.reverse = function(mm) {
-       return dm[255 & mm] << 24 | dm[mm >>> 8 & 255] << 16 | dm[mm >>> 16 & 255] << 8 | dm[mm >>> 24 & 255]
-     }, Hm.interleave2 = function(mm, Hm) {
-       return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (Hm = 1431655765 & ((Hm = 858993459 & ((Hm = 252645135 & ((Hm = 16711935 & ((Hm &= 65535) | Hm << 8)) | Hm << 4)) | Hm << 2)) | … [truncated]
-     }, Hm.deinterleave2 = function(mm, Hm) {
-       return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> Hm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
-     }, Hm.interleave3 = function(mm, Hm, Um) {
-       return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (Hm = 1227133513 & ((Hm = 3272356035 & ((Hm = 251719695 & ((Hm = 4278190335 & ((Hm &= 1023) | Hm << 16)) | Hm << 8)) | H … [truncated]
-     }, Hm.deinterleave3 = function(mm, Hm) {
-       return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> Hm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
-     }, Hm.nextCombination = function(mm) {
-       var Hm = mm | mm - 1;
-       return Hm + 1 | (~Hm & -~Hm) - 1 >>> Um(mm) + 1
+       return am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L4-L91) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   44663: (mm, Hm, Um) => {
+   43708: (mm, xm, Qm) => {
+     var am = Qm(43712);
+ 
+     function Xm(mm) {
+       for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
+         for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
+         Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
+       }
+       return Xm
+     }
+     xm.size = Xm, xm.encode = function(mm, xm) {
+       xm || (xm = new Uint8Array(Xm(mm)));
+       for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
+         for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
+         for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
+         if (Om >= nm) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L8` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L93-L95) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/178.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => dm,
-       textureAnimationData: () => xm.s,
-       textureNameToIndex: () => xm.w
+       emptyColumnHeight: () => tm,
+       loadHeatmapSchematic: () => Jm,
+       readSchematicBlocks: () => Am
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L10-L13` → after: `L97-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L97-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L97-L318) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/178.js#L10-L13)

```diff
-     const dm = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
-     var xm = Um(10466)
-   },
-   10594: (mm, Hm, Um) => {
+     var am = Qm(4231),
+       Xm = Qm.n(am),
+       Om = Qm(4201),
+       nm = Qm(43708),
+       gm = Qm(898),
+       Ym = Qm(10442),
+       cm = Qm(43718);
+     const Km = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L18` → after: `L322-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L322-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L322-L376) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/178.js#L18)

```diff
-     var dm = Um(10508);
+     var am = Qm(43721);
+     async function Xm() {
+       const {
+         averageColors: mm
+       } = await Qm.e(9).then((() => Qm(40004)));
+       return new am.e(mm)
+     }
+   },
+   43721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       f: () => nm
+     });
+     var am = Qm(10442);
+     const Xm = {
+         Water: [63, 118, 228],
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L20` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L378) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/178.js#L20)

```diff
-       Am = new dm.h(xm, 0, "", (0, dm.t)(""))
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   43769: (mm, Hm, Um) => {
+   44299: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L6-L11)

```diff
-       getBlockFaces: () => bm,
-       getBlockTextureUrl: () => am,
-       getIngameIconUrl: () => lm,
-       getItemIconUrl: () => Rm,
-       getItemTextureUrl: () => km,
-       getParticleTextureUrl: () => Im
+       FORMER_BLOCK_IMAGE_NAMES: () => am,
+       textureAnimationData: () => Xm.n,
+       textureNameToIndex: () => Xm.q
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L10-L11) · [Before (L13-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L13-L81)

```diff
-     var dm = Um(10554),
-       xm = Um(10461),
-       Am = Um(14275),
-       Dm = Um(6750);
-     const Bm = new Set,
-       Pm = new Set;
-     let Lm = null;
- 
-     function Fm(mm) {
-       Bm.has(mm) || (Bm.add(mm), Pm.add(mm), Lm ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Pm.size} names`, [...Pm]), Pm.clear(), Lm = null
-       }), 1e3))
-     }
- 
-     function hm(mm, Hm) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const am = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
+     var Xm = Qm(10442)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L13) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L83)

```diff
-   10612: (mm, Hm, Um) => {
+   10575: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L15-L16) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L85)

```diff
-       b: () => dm
+       e: () => Xm,
+       i: () => Om
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L18-L20) · [Before (L87-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/179.js#L87-L245)

```diff
-     const dm = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   43162: (mm, Hm, Um) => {
+   43434: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getBlockFaces: () => em,
+       getBlockTextureUrl: () => Fm,
+       getIngameIconUrl: () => Dm,
+       getItemIconUrl: () => Vm,
+       getItemTextureUrl: () => bm,
+       getParticleTextureUrl: () => um
+     });
+     var am = Qm(10523),
+       Xm = Qm(10439),
+       Om = Qm(14164),
+       nm = Qm(6807);
+     const gm = new Set,
+       Ym = new Set;
+     let cm = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L201` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L85) · [Before (L6-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/180.js#L6-L201)

```diff
-       b: () => lm,
-       c: () => Nm,
-       d: () => am,
-       f: () => pm,
-       j: () => bm,
-       m: () => sm,
-       p: () => Im
-     });
-     var dm = Um(40010),
-       xm = Um(5e3),
-       Am = Um(5002),
-       Dm = Um(13587),
-       Bm = Um(1934),
-       Pm = Um(7287),
-       Lm = Um(50),
-       Fm = Um(65),
- ... (180 more removed lines; see GitHub link above)
+       c: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L204-L228` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L88-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L88-L243) · [Before (L204-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/180.js#L204-L228)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       xm = 12,
-       Am = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       Dm = .45;
- 
-     function Bm(mm, Hm, Um) {
-       return Math.min(Um, Math.max(Hm, mm))
-     }
- ... (9 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10713: (mm, Hm, Um) => {
+   42764: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L6-L7)

```diff
-       d: () => Bm,
-       f: () => Pm
+       b: () => Dm,
+       c: () => Pm,
+       f: () => Fm,
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L14-L29) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var dm = Um(5682),
-       xm = Um(4815),
-       Am = Um(5878),
-       Dm = Um(1361);
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
+ 
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       })
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L34) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L16)

```diff
-         item: Hm
+         show: Qm
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L36-L44) · [Before (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L18-L42)

```diff
-       if ("giftVoucher" === Hm.kind) {
-         const mm = (0, dm.c)(Hm.pack);
-         return null === mm ? null : (0, Dm.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: mm,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Um = function(mm) {
-         switch (mm.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: mm.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L49-L51) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L46-L66)

```diff
-     function Pm(mm, Hm) {
-       switch (mm.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: Hm("metaInventory:xpBoostTitle", {
-               multiplier: mm.multiplier
-             }), detail: Hm("metaInventory:xpBoostDetail", {
-               minutes: mm.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L56) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L104-L105)

```diff
-         item: Hm,
-         close: Um
+         placement: xm = "bottom"
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L58-L64) · [Before (L107-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L107-L232)

```diff
-       const {
-         t: dm
-       } = (0, Lm.I)(), {
-         userContext: xm
-       } = (0, lm.e)(), {
-         friends: Am
-       } = (0, sm.l)(), Bm = (0, Dm.useMemo)((() => (0, sm.f)(Am).slice(0, 5)), [Am]), [Pm, bm] = (0, Dm.useState)(""), [am, Rm] = (0, Dm.useState)(null), [Im, pm] = (0, Dm.useState)(null), Cm = (0, Dm.useRef)(null), nm = (0, Xm.i)(), {
-         suggestions: om,
-         loaded: zm
-       } = (0, Xm.j)({
-         selfName: xm.getPlayerName(),
-         max: nm ? void 0 : 0
-       }), [Jm, um] = (0, Dm.useState)(null), {
-         showPicker: Tm,
-         showChooseFriendLink: em,
-         typeNameInstead: Sm,
- ... (110 more removed lines; see GitHub link above)
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L68-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L68-L91) · [Before (L237-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L237-L244)

```diff
-     function om(mm, Hm, Um) {
-       if (null === mm.expiresAt) return Hm("metaInventory:noExpiry");
-       if (mm.expiresAt <= Um) return Hm("metaInventory:expired");
-       const dm = (0, nm.c)(Math.ceil((mm.expiresAt - Um) / 6e4));
-       return "blockPass" === mm.source ? Hm("metaInventory:expiresWithSeason", {
-         time: dm
-       }) : Hm("metaInventory:expiresIn", {
-         time: dm
+     function um(mm) {
+       return (0, Ym.d)(Vm(mm))
+     }
+ 
+     function Pm(mm) {
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
+     }
+     const tm = new Ym.b;
+ 
+     function Jm() {
+       const mm = (0, Ym.d)(tm);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L94-L100) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L247)

```diff
-     var zm = Um(10716);
+   },
+   39728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(7666),
+       Xm = Qm(7656);
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L104-L109) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L251-L253)

```diff
-         item: Hm,
-         busy: Um,
-         onAct: dm
+         children: xm,
+         showing: Qm,
+         globallyUniqueKey: Om,
+         alwaysMountChildren: nm = !1,
+         doGameplayStartStopOnShow: gm = !0,
+         keepsMovement: Ym = !1
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L111) · [Before (L255-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L255-L276)

```diff
-       const {
-         t: xm
-       } = (0, Lm.I)(), Am = () => {
-         dm(Hm)
-       };
-       switch (Hm.kind) {
-         case "xpBoost":
-           return (0, Zm.jsx)(km.h, {
-             className: "MetaInventoryItemAction",
-             disabled: Um,
-             onClick: Am,
-             children: xm("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, Zm.jsx)(km.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L113-L140) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L278)

```diff
-     const um = new Set;
+   },
+   13482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Xm
+     });
+     let am = null;
+     const Xm = function(mm) {
+         const xm = {
+           cycle: mm,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return am = xm, () => {
+           am === xm && (am = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L144-L146) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L282-L285)

```diff
-         stack: Hm,
-         busy: Um,
-         newIds: dm,
-         onAct: xm
+         zoom: xm,
+         zoomInLabel: Qm,
+         zoomOutLabel: nm
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L296-L316` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L149-L155) · [Before (L296-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L296-L316)

```diff
-         className: "MetaInventoryItem",
-         "data-click-sound": "on",
-         onClick: Rm,
-         children: [hm && (0, Zm.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Am("metaInventory:new")
-         }), (0, Zm.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, Zm.jsx)(tm.d, {
-             item: Fm
-           }), Hm.items.length > 1 && (0, Zm.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", Hm.items.length]
-           })]
-         }), (0, Zm.jsxs)("div", {
-           ...(0, km.gb)(),
- ... (5 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": Qm,
+           disabled: xm.view.zoom >= am.e,
+           onClick: () => {
+             xm.zoomBy(Om)
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L318-L332` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L157-L163) · [Before (L318-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L318-L332)

```diff
-           children: [(0, Zm.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: bm
-           }), (0, Zm.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: am
-           }), Bm && (0, Zm.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: om(Fm, Am, Date.now())
-           })]
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           "data-click-sound": "off",
-           onClick: mm => {
-             mm.stopPropagation()
+           children: "+"
+         }), (0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": nm,
+           disabled: xm.view.zoom <= 1,
+           onClick: () => {
+             xm.zoomBy(1 / Om)
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L334-L338` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L165) · [Before (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L334-L338)

```diff
-           children: (0, Zm.jsx)(Jm, {
-             item: Fm,
-             busy: Um,
-             onAct: xm
-           })
+           children: "\u2212"
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L345` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L278) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L345)

```diff
-         boost: Hm
+         icon: xm
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L347-L349` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L280-L282) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L347-L349)

```diff
-       const {
-         t: Um
-       } = (0, Lm.I)();
+       const Qm = (0, am.useCallback)((mm => {
+         null === mm || void 0 === mm || mm.replaceChildren((0, Xm.c)(xm))
+       }), [xm]);
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L351-L355` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L284-L285) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L351-L355)

```diff
-         className: "MetaInventorySectionNote",
-         children: Um("metaInventory:running", {
-           multiplier: Hm.multiplier,
-           minutes: Math.max(1, Math.ceil(Hm.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Qm
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L360-L382` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L406) · [Before (L360-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L360-L382)

```diff
-       let {
-         title: Hm,
-         stacks: Um,
-         busy: dm,
-         newIds: xm,
-         onAct: Am,
-         note: Dm
-       } = mm;
-       return 0 === Um.length ? null : (0, Zm.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, Zm.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [Hm, Dm]
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Um.map((mm => (0, Zm.jsx)(Tm, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(Jm, mm) || mm.startsWith("npc_")
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L385` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L409-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L409-L426) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L385)

```diff
-     function rm() {
+     function km(mm) {
+       var xm;
+       const Qm = null !== (xm = Jm[mm]) && void 0 !== xm ? xm : mm.startsWith("npc_") ? nm : bm;
+       if ("portal" !== mm) return Am(Qm, "SkyblockMapIcon");
+       const am = document.createElement("span");
+       am.className = "SkyblockMapIcon Portal";
+       const Xm = document.createElement("span");
+       return Xm.className = "SkyblockMapIconTint", Xm.style.maskImage = Xm.style.webkitMaskImage = `url("${ym}")`, am.append(Am(Qm, "SkyblockMapIconLayer"), Xm, Am(ym, "SkyblockMapIconLayer SkyblockMapIconShade")), am
+     }
+   },
+   66282: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(6390),
+       Xm = Qm(1469);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L388-L399` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L429-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L429-L460) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L388-L399)

```diff
-       } = (0, Lm.I)(), Hm = (0, am.useNavigatePreserveSearch)(), {
-         userContext: Um,
-         isUserContextUpdating: dm
-       } = (0, lm.e)(), Nm = (0, jm.B)(Um), sm = (0, jm.l)(), [Mm, Km] = (0, Dm.useState)(!1), Qm = (0, Rm.h)(), qm = (0, jm.t)();
-       (0, Dm.useEffect)((() => {
-         qm && Hm((0, Bm.h)({
-           name: Um.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [qm, Hm, Um]);
-       const [cm, Xm] = (0, Dm.useState)(null);
+       } = (0, Xm.A)();
+       (0, am.b)(15e3, Qm);
+       const nm = Math.ceil((xm - Date.now()) / 6e4);
+       return nm <= 0 ? Om(mm.rotatesSoon) : nm < 60 ? Om(mm.rotatesMinutes, {
+         minutes: String(nm)
+       }) : Om(mm.rotatesHours, {
+         hours: String(Math.floor(nm / 60)),
+         minutes: String(nm % 60)
+       })
+     }
+   },
+   66215: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(14117);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L401` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L462) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L401)

```diff
-         Xm(null)
+         cm(Xm.f)
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L403-L452` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L464-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L464-L471) · [Before (L403-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L403-L452)

```diff
-         if (null === Nm || null !== cm) return;
-         const mm = Nm.items.filter((mm => mm.isNew));
-         Xm(mm.length < Nm.items.length ? new Set(mm.map((mm => mm.id))) : um), (0, jm.j)(Um, !0)
-       }), [Nm, cm, Um]);
-       const tm = async mm => {
-         if ("giftVoucher" !== mm.kind) {
-           if (Km(!0), "xpBoost" === mm.kind) {
-             const Hm = await (0, jm.s)(Um, mm.id);
-             Fm.h.showMessage("used" === Hm ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(mm.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${Hm}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => (0, Xm.j)(Qm.clientWidth, Qm.clientHeight, gm),
+           Ym = mm => {
+             const xm = Qm.getBoundingClientRect();
+             return {
+               x: (mm.clientX - xm.left) / xm.width,
+               y: (mm.clientY - xm.top) / xm.height
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L454-L519` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L473-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L473-L527) · [Before (L454-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L454-L519)

```diff
-           })
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, Zm.jsx)(km.b, {
-             onClick: Qm,
-             children: mm("general:back")
-           })
-         }), (0, Zm.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, Zm.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, Zm.jsx)(Im.d, {}), mm("metaInventory:title")]
-           }), Tm && (0, Zm.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, Zm.jsx)(bm.e, {})
-           }), null === Nm && !Tm && (0, Zm.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           Km = new Map;
+         let ym = {
+             x: 0,
+             y: 0
+           },
+           em = !1,
+           Fm = 0;
+         const bm = mm => {
+             mm.preventDefault();
+             const xm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * mm.deltaY : mm.deltaY,
+               Qm = Ym(mm);
+             cm((mm => (0, Xm.t)(mm, Math.exp(-xm * nm), Qm.x, Qm.y, am())))
+           },
+           Vm = mm => {
+             "mouse" === mm.pointerType && 0 !== mm.button || (Km.set(mm.pointerId, Ym(mm)), 1 === Km.size && (ym = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L522` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L530-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L530-L716) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L522)

```diff
-   10716: (mm, Hm, Um) => {
+   10667: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       f: () => nm
+     });
+     const am = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L524-L530` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L718-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L718-L737) · [Before (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L524-L530)

```diff
-       switch (mm.kind) {
-         case "giftVoucher":
-           return `voucher:${mm.pack}`;
-         case "xpBoost":
-           return `boost:${mm.multiplier}:${mm.minutes}`;
-         case "gameGold":
-           return `gold:${mm.currency}:${mm.amount}`
+       let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof mm) {
+         if (!Number.isFinite(mm)) return "0";
+         if (Math.abs(mm) < 100) {
+           const xm = mm < 0 ? "-" : "",
+             Qm = Math.abs(mm);
+           return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         xm = BigInt(Math.floor(mm))
+       } else xm = mm;
+       const Xm = xm < 0n ? -xm : xm,
+         Om = xm < 0n ? "-" : "",
+         nm = Xm.toString();
+       if (nm.length <= Qm) return `${Om}${nm}`;
+       const gm = 3 * Math.floor((nm.length - 1) / 3);
+       if (gm < 3) return `${Om}${nm}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L535-L548` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L763-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L763-L767) · [Before (L535-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L535-L548)

```diff
-       const Hm = new Map;
-       for (const xm of mm) {
-         var Um;
-         const mm = dm(xm);
-         Hm.set(mm, [...null !== (Um = Hm.get(mm)) && void 0 !== Um ? Um : [], xm])
-       }
-       return [...Hm.entries()].map((mm => {
-         let [Hm, Um] = mm;
-         return {
-           key: Hm,
-           items: [...Um].sort(((mm, Hm) => {
-             var Um, dm;
-             return (null !== (Um = mm.expiresAt) && void 0 !== Um ? Um : 1 / 0) - (null !== (dm = Hm.expiresAt) && void 0 !== dm ? dm : 1 / 0) || mm.createdAt - Hm.createdAt
-           }))
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L550` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L769-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L769-L775) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L550)

```diff
-       }))
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L556` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L778-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L778-L807) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/181.js#L556)

```diff
-   10705: () => {}
+   23153: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25198: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27611: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29312: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31002: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31011: mm => {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   10713: (mm, Hm, Um) => {
+   10691: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L7)

```diff
-       f: () => Pm
+       e: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L9-L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L9-L12)

```diff
-     var dm = Um(5682),
-       xm = Um(4815),
-       Am = Um(5878),
-       Dm = Um(1361);
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L19)

```diff
-         const mm = (0, dm.c)(Hm.pack);
+         const mm = (0, am.b)(xm.pack);
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L41)

```diff
-       return null === Um ? null : (0, Dm.jsx)(Am.c, {
+       return null === Qm ? null : (0, nm.jsx)(Om.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L50)

```diff
-             title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
+             title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L69-L71) · [Before (L69-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L69-L105)

```diff
-   10716: (mm, Hm, Um) => {
-     function dm(mm) {
-       switch (mm.kind) {
-         case "giftVoucher":
-           return `voucher:${mm.pack}`;
-         case "xpBoost":
-           return `boost:${mm.multiplier}:${mm.minutes}`;
-         case "gameGold":
-           return `gold:${mm.currency}:${mm.amount}`
-       }
-     }
- 
-     function xm(mm) {
-       const Hm = new Map;
-       for (const xm of mm) {
-         var Um;
- ... (21 more removed lines; see GitHub link above)
+   10675: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L116` → after: `L73-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L73-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L73-L100) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L107-L116)

```diff
-     var dm = Um(50),
-       xm = Um(1533),
-       Am = Um(1471),
-       Dm = Um(92),
-       Bm = Um(39733),
-       Pm = Um(1376),
-       Lm = Um(1946),
-       Fm = Um(2317),
-       hm = Um(1844),
-       bm = Um(1361);
+     Qm(10682);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(727),
+       Ym = Qm(7912),
+       cm = Qm(1469),
+       Km = Qm(2196),
+       ym = Qm(1835),
+       em = Qm(1949),
+       Fm = Qm(2007),
+       bm = Qm(1934),
+       Vm = Qm(7978),
+       Dm = Qm(1394),
+       um = Qm(7333),
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L104-L105) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L121-L123)

```diff
-         onRenamed: Um,
-         passEscape: am = !1,
-         autoFocus: km = !1
+         item: xm,
+         close: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L109) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L127)

```diff
-       } = (0, Am.I)(), {
+       } = (0, cm.A)(), {
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L111-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L111-L192) · [Before (L129-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L129-L163)

```diff
-       } = (0, Pm.e)(), [Im, Nm] = (0, dm.useState)(null !== (Hm = lm.getPlayerName()) && void 0 !== Hm ? Hm : ""), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), Qm = (0, dm.useRef)(null), qm = (0, dm.useRef)(Um);
-       qm.current = Um;
-       const cm = (0, dm.useRef)(!0);
- 
-       function Xm(mm) {
-         mm !== Im && ((0, xm.m)(mm) ? (mm = (0, xm.p)(mm), pm(Rm("homePage:nameCharacters"))) : pm(null), Qm.current && (Qm.current.value = mm), Nm(mm))
-       }
-       return (0, dm.useEffect)((() => (cm.current = !0, () => {
-         cm.current = !1
-       })), []), (0, dm.useEffect)((() => {
-         var mm;
-         Nm(null !== (mm = lm.getPlayerName()) && void 0 !== mm ? mm : "")
-       }), [lm]), (0, dm.useEffect)((() => {
-         const mm = Qm.current;
-         km && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
-       }), []), (0, bm.jsxs)(bm.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Dm.d)(), {
+         friends: Om
+       } = (0, tm.i)(), gm = (0, nm.useMemo)((() => (0, tm.e)(Om).slice(0, 5)), [Om]), [Ym, em] = (0, nm.useState)(""), [Fm, Vm] = (0, nm.useState)(null), [um, Jm] = (0, nm.useState)(null), Gm = (0, nm.useRef)(null), fm = (0, Tm.j)(), {
+         suggestions: hm,
+         loaded: Um
+       } = (0, Tm.l)({
+         selfName: Xm.getPlayerName(),
+         max: fm ? void 0 : 0
+       }), [Nm, wm] = (0, nm.useState)(null), {
+         showPicker: Im,
+         showChooseFriendLink: Em,
+         typeNameInstead: Bm,
+         chooseFriendInstead: pm
+       } = (0, Tm.f)({
+         pickerOn: fm,
+         suggestions: hm,
+ ... (66 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L194) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L165)

```diff
-                 Xm((0, xm.f)())
+                 lm(mm.name)
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L196-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L196-L216) · [Before (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L167-L177)

```diff
-               children: (0, bm.jsx)(hm.d, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !Dm.featureFlags.canChangeName && (0, bm.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, xm.c)(Im, !Dm.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, bm.jsx)(Lm.d, {
-             className: "ChooseNameButton",
-             disabled: Mm || Im === lm.getPlayerName(),
+               children: am("metaInventory:gift")
+             })
+           }, mm.name)))
+         }), !Im && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, sm.jsx)(om.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Gm,
+             placeholderText: am("metaInventory:giftSearch"),
+             maxLength: Pm.g,
+             ariaLabel: am("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: mm => {
+               em(mm)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L218) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L179-L187)

```diff
-               Im.length < xm.i ? pm(Rm("homePage:changeNameMinLengthError", {
-                 length: xm.i
-               })) : Im.length > xm.h ? pm(Rm("homePage:changeNameMaxLengthError", {
-                 length: xm.h
-               })) : (Km(!0), pm(null), (0, Bm.j)(lm, Im).then((mm => {
-                 var Hm;
-                 "changed" === mm.outcome && (null === (Hm = qm.current) || void 0 === Hm || Hm.call(qm, mm.name));
-                 cm.current && (Km(!1), "taken" === mm.outcome ? pm(Rm("homePage:nameTaken")) : "refused" === mm.outcome ? pm(mm.message) : "failed" === mm.outcome && pm(Rm((0, Bm.h)(mm.failure))))
-               })))
+               lm(Ym)
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L220) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L189)

```diff
-             children: Rm("general:choose")
+             children: am("metaInventory:gift")
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L222-L231) · [Before (L191-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L191-L289)

```diff
-         }), sm && (0, bm.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: sm
-         })]
-       })
-     }
-   },
-   39741: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       f: () => Fm
-     });
-     var dm = Um(1471),
-       xm = Um(92),
-       Am = Um(7861),
-       Dm = Um(1376),
- ... (83 more removed lines; see GitHub link above)
+         }), Em && (0, sm.jsx)(Sm.d, {
+           disabled: null !== Fm,
+           onClick: () => {
+             em(""), Jm(null), pm()
+           }
+         }), null !== um && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, sm.jsx)(ym.d, {
+             name: "triangle-exclamation"
+           }), " ", um]
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L235) · [Before (L293-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L293-L296)

```diff
-     var Zm = Um(10938),
-       Cm = Um(7657),
-       nm = Um(1988),
-       om = Um(10817);
+     var fm = Qm(6017);
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L238-L244) · [Before (L299-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L299-L347)

```diff
-       return nm.d.setProfileVisibility(mm, Hm, Um)
-     }
-     var Jm = Um(10812),
-       um = Um(2746),
-       Tm = Um(7189),
-       em = Um(92),
-       Sm = Um(7679),
-       rm = Um(39730);
- 
-     function gm(mm) {
-       let {
-         player: Hm,
-         isEditing: Um,
-         onEdit: dm,
-         onClose: xm,
-         onRenamed: Am
- ... (33 more removed lines; see GitHub link above)
+       if (null === mm.expiresAt) return xm("metaInventory:noExpiry");
+       if (mm.expiresAt <= Qm) return xm("metaInventory:expired");
+       const am = (0, fm.c)(Math.ceil((mm.expiresAt - Qm) / 6e4));
+       return "blockPass" === mm.source ? xm("metaInventory:expiresWithSeason", {
+         time: am
+       }) : xm("metaInventory:expiresIn", {
+         time: am
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L247) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L350-L354)

```diff
-     var ym = Um(1321),
-       Em = Um(4824),
-       Vm = Um(39739),
-       Wm = Um(2202);
-     const Om = 3e3;
+     var Um = Qm(10693);
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L251-L253) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L358-L361)

```diff
-         previewRef: Hm,
-         isProfileLoading: Um,
-         isPageReady: xm,
-         onClosed: Am
+         item: xm,
+         busy: Qm,
+         onAct: am
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L257-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L257-L274) · [Before (L365-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L365-L373)

```diff
-       } = (0, qm.I)(), {
-         userContext: Bm
-       } = (0, am.e)(), Pm = (0, ym.h)(), Lm = (0, dm.useRef)(null);
-       (0, dm.useEffect)((() => {
-         var mm;
-         const Um = Lm.current;
-         !Pm && Um && (Lm.current = null, null !== (mm = Hm.current) && void 0 !== mm && mm.isReady() && Hm.current.setAllCosmetics(Bm.getPlayerCosmetics()), Um.whenSaved().then((mm => {
-           "saved" === mm ? Am() : "failed" === mm && Wm.h.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, cm.A)(), Om = () => {
+         am(xm)
+       };
+       switch (xm.kind) {
+         case "xpBoost":
+           return (0, sm.jsx)(bm.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+             onClick: Om,
+             children: Xm("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, sm.jsx)(bm.f, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L276) · [Before (L375-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L375-L403)

```diff
-         })))
-       }), [Pm]);
-       const Fm = () => {
-           Lm.current = (0, Vm.e)(), (0, Em.d)("profile")
-         },
-         hm = (0, dm.useRef)(null);
-       return (0, dm.useEffect)((() => {
-         Pm && (hm.current = null)
-       }), [Pm]), (0, dm.useEffect)((() => {
-         if (!xm || null === hm.current) return;
-         const mm = setTimeout((() => {
-           var mm;
-           const Hm = performance.now() - (null !== (mm = hm.current) && void 0 !== mm ? mm : -1 / 0);
-           hm.current = null, Hm <= Om && Fm()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L278) · [Before (L405-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L405-L408)

```diff
-     var Gm = Um(2951),
-       wm = Um(3076),
-       Ym = Um(39741),
-       im = Um(1544);
+     const wm = new Set;
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L282-L285) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L412)

```diff
-         mode: Hm
+         stack: xm,
+         busy: Qm,
+         newIds: am,
+         onAct: Xm
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L416-L423` → after: `L289-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L289-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L289-L303) · [Before (L416-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L416-L423)

```diff
-       } = (0, qm.I)(), [xm, Am] = (0, dm.useState)(!1);
-       return "prominent" === Hm ? (0, tm.jsxs)(im.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, tm.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
+       } = (0, cm.A)(), [gm, Ym] = (0, nm.useState)(!1), [Km] = xm.items, ym = xm.items.some((mm => am.has(mm.id))), {
+         title: em,
+         detail: Fm
+       } = (0, rm.e)(Km, Om), Vm = () => {
+         Ym((mm => !mm))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: Vm,
+         children: [ym && (0, sm.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Om("metaInventory:new")
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryItemArt",
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L425-L581` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L305-L308) · [Before (L425-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L425-L581)

```diff
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), Um("socialBar:logInToSaveProgress")]
-         }), (0, tm.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: Um("savePrompt:popupBodyNoMinutes")
-         }), (0, tm.jsx)(wm.d, {
-           showProgressUpdateMessage: !0
-         }), (0, tm.jsx)(Ym.c, {
-           className: "PlayerProfileLoginSignOut"
-         })]
-       }) : (0, tm.jsxs)("div", {
-         className: "PlayerProfileLogin PlayerProfileLoginQuiet",
-         children: [(0, tm.jsxs)(im.d, {
-           as: "button",
-           level: 3,
- ... (141 more removed lines; see GitHub link above)
+             item: Km
+           }), xm.items.length > 1 && (0, sm.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", xm.items.length]
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L311-L317) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, bm.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gm,
+           className: "MetaInventoryItemText",
+           onClick: mm => {
+             mm.stopPropagation(), Vm()
+           },
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L319) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L322) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L345) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L617)

```diff
-         profile: Um
+         boost: xm
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L348-L354) · [Before (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L620-L627)

```diff
-         t: dm,
-         selectedLanguage: xm
-       } = (0, qm.I)();
-       let Am = dm("homePage:profileUnknown");
-       if (Um.lastOnline) {
-         const mm = (0, qm.s)(xm.code, "homePage:profileTimeAgo");
-         Am = dm("homePage:profileTimeAgo", {
-           time: (0, BH.O)(mm, Um.lastOnline, Date.now())
+         t: Qm
+       } = (0, cm.A)();
+       return (0, sm.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Qm("metaInventory:running", {
+           multiplier: xm.multiplier,
+           minutes: Math.max(1, Math.ceil(xm.endsInMs / 6e4))
```

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L361-L366) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L666)

```diff
-         releasedGames: Hm
+         title: xm,
+         stacks: Qm,
+         busy: am,
+         newIds: Xm,
+         onAct: Om,
+         note: nm
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L368-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L368-L380) · [Before (L668-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L668-L690)

```diff
-       const {
-         t: Um
-       } = (0, qm.I)();
-       return (0, tm.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, tm.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Um("homePage:profileReleasedGames")
-         }), 0 === Hm.length && (0, tm.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Um("homePage:profileNoReleasedGames")
-         }), Hm.length > 0 && (0, tm.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: Hm.map((mm => (0, tm.jsx)(MH.e, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Qm.length ? null : (0, sm.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, sm.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [xm, nm]
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Qm.map((mm => (0, sm.jsx)(Im, {
+             stack: mm,
+             busy: am,
+             newIds: Xm,
+             onAct: Om
+           }, mm.key)))
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L385-L396) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L701-L711)

```diff
-     function jH(mm, Hm, Um) {
-       const dm = [];
-       for (let xm = Um - (0, qH.s)(Um); xm + qH.c > Hm; xm -= qH.c) {
-         const Am = [];
-         for (let dm = xm; dm < xm + qH.c; dm++) Am.push(dm < Hm || dm > Um ? null : {
-           day: dm,
-           played: mm.has(dm)
-         });
-         dm.push({
-           start: xm,
-           days: Am
+     function pm() {
+       const {
+         t: mm
+       } = (0, cm.A)(), xm = (0, Fm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Dm.d)(), Pm = (0, dm.x)(Qm), tm = (0, dm.k)(), [Am, Zm] = (0, nm.useState)(!1), km = (0, Vm.h)(), om = (0, dm.u)();
+       (0, nm.useEffect)((() => {
+         om && xm((0, gm.h)({
+           name: Qm.getPlayerName()
+         }), {
+           replace: !0
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L398-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L398-L428) · [Before (L713-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L713-L777)

```diff
-       }
-       return dm
-     }
-     const ZH = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function CH(mm) {
-       return mm instanceof HTMLElement && void 0 !== mm.dataset.day ? {
-         element: mm,
-         day: Number(mm.dataset.day)
-       } : null
-     }
-     const nH = (0, dm.memo)((function(mm) {
- ... (49 more removed lines; see GitHub link above)
+       }), [om, xm, Qm]);
+       const [Sm, Tm] = (0, nm.useState)(null);
+       (0, nm.useEffect)((() => {
+         Tm(null)
+       }), [Qm]), (0, nm.useEffect)((() => {
+         if (null === Pm || null !== Sm) return;
+         const mm = Pm.items.filter((mm => mm.isNew));
+         Tm(mm.length < Pm.items.length ? new Set(mm.map((mm => mm.id))) : wm), (0, dm.j)(Qm, !0)
+       }), [Pm, Sm, Qm]);
+       const rm = async mm => {
+         if ("giftVoucher" !== mm.kind) {
+           if (Zm(!0), "xpBoost" === mm.kind) {
+             const xm = await (0, dm.t)(Qm, mm.id);
+             Km.i.showMessage("used" === xm ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L430-L435) · [Before (L779-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L779-L783)

```diff
-         }), [rm, Tm, Rm]);
-         const gm = (0, dm.useCallback)(((mm, Hm) => {
-             cm(null === mm ? null : {
-               refusal: mm,
-               day: Hm
+           Zm(!1)
+         } else ! function(mm) {
+           Jm.NotificationProvider.showCustomPopup({
+             body: xm => (0, sm.jsx)(Gm, {
+               item: mm,
+               close: xm
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L437-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L437-L452) · [Before (L785-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L785-L803)

```diff
-           }), []),
-           [ym, Em] = (0, dm.useState)(null),
-           Vm = null === Km || null === um || Km.day !== um && "dayChanged" !== Km.refusal || "inGame" === Km.refusal && null === rm ? null : Km.refusal,
-           Wm = (0, qH.u)(jm),
-           {
-             weeks: Om,
-             daysPlayed: fm,
-             streak: Gm
-           } = (0, dm.useMemo)((() => {
-             const {
-               first: mm,
-               last: Hm
-             } = (0, qH.m)(Nm, jm);
-             let Um = 0;
-             for (const dm of Xm) dm >= mm && dm <= Hm && !nm.has(dm) && Um++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(mm)
+       }, fm = mm => {
+         rm(mm)
+       }, hm = null === Pm ? [] : (0, Um.e)(Pm.items), Nm = function() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return hm.filter((mm => xm.includes(mm.items[0].kind)))
+       }, Im = null === Pm && (!tm || am), pm = null !== Sm && void 0 !== Sm ? Sm : wm;
+       return (0, sm.jsxs)("div", {
+         className: Xm()("MetaInventoryPage", (0, Om.o)()),
+         children: [(0, sm.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, sm.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Ym})`
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L805-L846` → after: `L454-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L454-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L454-L473) · [Before (L805-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L805-L846)

```diff
-           }), [Xm, jm, Nm, nm]),
-           wm = (0, dm.useMemo)((() => {
-             const mm = [{
-               value: "last12Months",
-               label: lm("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let Hm = Wm; Hm >= qH.g; Hm--) mm.push({
-               value: String(Hm),
-               label: String(Hm)
-             });
-             return mm
-           }), [Wm, lm]),
-           Ym = (0, dm.useMemo)((() => new Intl.DateTimeFormat(Im.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [Im.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, sm.jsx)(bm.e, {
+             padBack: !0,
+             onClick: km,
+             children: mm("general:back")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, sm.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, sm.jsx)(um.d, {}), mm("metaInventory:title")]
+           }), Im && (0, sm.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, sm.jsx)(em.c, {})
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L849` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L475-L481) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: lm("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:loadFailed")
+             }), (0, sm.jsx)(bm.f, {
+               onClick: () => {
+                 (0, dm.p)(Qm)
+               },
+               children: mm("general:tryAgain")
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L851-L903` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L483-L489) · [Before (L851-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L851-L903)

```diff
-           }), !Bm && (0, tm.jsxs)(tm.Fragment, {
-             children: [(0, tm.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, tm.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === fm ? lm("homePage:profileDaysPlayedCountOne") : lm("homePage:profileDaysPlayedCount", {
-                   count: fm.toLocaleString(Im.code)
-                 })
-               }), Gm > 0 && (0, tm.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: lm("homePage:profileDaysPlayedStreak", {
-                   count: Gm.toLocaleString(Im.code)
-                 })
-               }), (null !== om || null !== zm) && (0, tm.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== um && null !== om && (0, tm.jsx)(tH.b, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Pm && 0 === hm.length && (0, sm.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, sm.jsx)(um.d, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, sm.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:empty")
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L905-L951` → after: `L491-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L491-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L491-L517) · [Before (L905-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L905-L951)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               "data-click-sound": "off",
-               onPointerOver: HH,
-               onPointerLeave: UH,
-               onClick: dH,
-               children: Om.map((mm => {
-                 let {
-                   start: Hm,
-                   days: Um
-                 } = mm;
-                 const dm = function(mm) {
-                   for (const Hm of mm)
-                     if (null !== Hm && 1 === new Date(Hm.day * BH.g).getUTCDate()) return Hm.day;
-                   return null
-                 }(Um);
-                 return (0, tm.jsxs)("div", {
- ... (31 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: mm("metaInventory:emptyDetail")
+             })]
+           }), null !== Pm && (0, sm.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, sm.jsx)(Bm, {
+               title: mm("metaInventory:boosts"),
+               stacks: Nm("xpBoost"),
+               busy: Am,
+               newIds: pm,
+               onAct: fm,
+               note: null !== Pm.runningBoost && (0, sm.jsx)(Em, {
+                 boost: Pm.runningBoost
+               })
+             }), (0, sm.jsx)(Bm, {
+               title: mm("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L953-L1013` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L519-L520) · [Before (L953-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L953-L1013)

```diff
-         })
-       })),
-       oH = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (45 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1015` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L522-L523) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L1015)

```diff
- 
+   },
+   10693: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1017-L1044` → after: `L525-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L525-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L525-L531) · [Before (L1017-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L1017-L1044)

```diff
-       const [Hm, Um] = mm.split("-").map(Number);
-       return Date.UTC(Hm, Um - 1, 1)
-     }
-     var SH = Um(1814),
-       rH = Um(5667),
-       gH = Um(1585);
-     const yH = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function EH() {
-       const {
-         t: mm,
-         selectedLanguage: Hm
- ... (12 more removed lines; see GitHub link above)
+       switch (mm.kind) {
+         case "giftVoucher":
+           return `voucher:${mm.pack}`;
+         case "xpBoost":
+           return `boost:${mm.multiplier}:${mm.minutes}`;
+         case "gameGold":
+           return `gold:${mm.currency}:${mm.amount}`
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1049-L1094` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L536-L540) · [Before (L1049-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L1049-L1094)

```diff
-       var Hm;
-       let {
-         profileTags: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, qm.I)(), xm = EH(), Am = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.tags.filter(uH)) && void 0 !== Hm ? Hm : [];
-       return Um && 0 !== Am.length ? (0, tm.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, tm.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: dm("homePage:profileTagsTitle")
-         }), (0, tm.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: Am.map((mm => {
-             const Hm = xm(mm);
- ... (30 more removed lines; see GitHub link above)
+       const xm = new Map;
+       for (const Xm of mm) {
+         var Qm;
+         const mm = am(Xm);
+         xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1096-L2342` → after: `L542-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L542-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L542-L548) · [Before (L1096-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L1096-L2342)

```diff
-     };
- 
-     function OH(mm) {
-       let {
-         tag: Hm,
-         holders: Um,
-         detail: dm
-       } = mm;
-       const {
-         t: xm
-       } = (0, qm.I)(), Am = EH(), {
-         rarity: Dm,
-         descriptionKey: Bm
-       } = TH(Hm), Pm = function(mm) {
-         const {
-           t: Hm
- ... (1231 more removed lines; see GitHub link above)
+       return [...xm.entries()].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           key: xm,
+           items: [...Qm].sort(((mm, xm) => {
+             var Qm, am;
+             return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2435-L2530` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L551) · [Before (L2435-L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L2435-L2530)

```diff
-       }
-     }
- 
-     function Bm(mm, Hm) {
-       for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
-       if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
-       else
-         for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
-           Hx: Um,
-           Ux: xm
-         })
-     }
-   },
-   39733: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Nm,
- ... (80 more removed lines; see GitHub link above)
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2535-L2541` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L554-L555) · [Before (L2535-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L2535-L2541)

```diff
-       b: () => dm,
-       f: () => xm,
-       i: () => Am
-     });
-     const dm = 50,
-       xm = ["gameAndTime", "gameOnly", "hidden"],
-       Am = ["shown", "hidden"]
+       e: () => Xm
+     })
```

#### 49. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2543` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L557) · [Before (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/182.js#L2543)

```diff
-   10705: () => {}
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L4-L239) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   39794: (mm, Hm, Um) => {
+   10691: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       e: () => Ym
+     });
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         item: xm
+       } = mm;
+       if ("giftVoucher" === xm.kind) {
+         const mm = (0, am.b)(xm.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L241) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L6)

```diff
-       MetaInventoryTutorial: () => om
+       default: () => tQ
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L24` → after: `L243-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L243-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L243-L479) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L8-L24)

```diff
-     Um(10705);
-     var dm = Um(50),
-       xm = Um(65),
-       Am = Um(2008),
-       Dm = Um(14),
-       Bm = Um(13595),
-       Pm = Um(1471),
-       Lm = Um(1946),
-       Fm = Um(1822),
-       hm = Um(39798),
-       bm = Um(1376),
-       am = Um(7291),
-       km = Um(483),
-       Rm = Um(1321),
-       lm = Um(1336),
-       Im = Um(1814),
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(727),
+       nm = Qm(2127),
+       gm = Qm(5322),
+       Ym = Qm(5308),
+       cm = Qm(1391),
+       Km = Qm(2120),
+       ym = Qm(5326),
+       em = Qm(7980),
+       Fm = Qm(1394),
+       bm = Qm(2653),
+       Vm = Qm(715),
+       Dm = Qm(1949),
+       um = Qm(3791),
+       Pm = Qm(3834),
+ ... (221 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L27-L29` → after: `L482-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L482-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L482-L1752) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L27-L29)

```diff
-       const mm = (0, Rm.n)();
-       if (function() {
-           const [mm, Hm] = (0, dm.useState)((() => Im.NotificationProvider.hasPopup()));
+       const mm = (0, am.useRef)(null);
+       return (0, am.useLayoutEffect)((() => {
+         const xm = mm.current;
+         if (!xm) return;
+         const Qm = () => {
+           ! function(mm) {
+             var xm;
+             mm.style.removeProperty(ax), mm.classList.remove(Xx);
+             const Qm = mm.querySelector(".PlayerProfileName"),
+               am = null === Qm || void 0 === Qm ? void 0 : Qm.querySelector(".TextFromServerEntityName"),
+               Xm = mm.querySelector(".PlayerProfileModel");
+             if (!Qm || !am || !Xm || 0 === Xm.offsetWidth || !(0, xx.b)(cm.g)) return;
+             const Om = parseFloat(getComputedStyle(Qm).fontSize),
+               nm = mm.clientWidth;
+             Qm.style.width = "max-content", Qm.style.maxWidth = "none";
+             const gm = Math.max(0, Qm.getBoundingClientRect().width - am.getBoundingClientRect().width);
+ ... (1255 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1757) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L32)

```diff
-               Hm(Im.NotificationProvider.hasPopup())
+               Qm || Om() || (xm = setTimeout(am, 100))
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L34-L101` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1759-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1759-L1760) · [Before (L34-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L34-L101)

```diff
-             return mm(), Im.NotificationProvider.subscribePopupChanges(mm)
-           }), []), mm
-         }()) return "other";
-       if (0 === mm.length) return null;
-       if ((0, lm.s)(mm)) return "hub";
-       const Hm = (0, lm.F)(mm);
-       return Hm === km.q.SETTINGS ? "settings" : Hm === km.q.SEASON_PASS && (0, Nm.F)() ? "blockPass" : "other"
-     }
-     var pm = Um(8245),
-       Mm = Um(1361);
-     const Km = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       Qm = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (52 more removed lines; see GitHub link above)
+             return am(), () => {
+               Qm = !0, clearTimeout(xm)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L113` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1762-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1762-L1830) · [Before (L103-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L103-L113)

```diff
-             if ("settings" === mm) {
-               var Um;
-               const mm = nm(Xm, !0);
-               if (mm) return {
-                 element: mm,
-                 step: "viewProfile"
-               };
-               const Hm = null !== (Um = nm(tm, !0)) && void 0 !== Um ? Um : nm(jm, !0);
-               return Hm && {
-                 element: Hm,
-                 step: "accountTab"
+           }), [mm, Om]), Om
+         }(Vx, Cm, qm, Bx),
+         Mx = (0, uQ.g)("matchHistory"),
+         ix = (0, am.useMemo)((() => pm && !jm ? (0, Hx.c)(Wm, pm, tx, Mx) : null), [Mm, Wm, jm, tx, Mx]),
+         Wx = Ox();
+       return (0, rm.jsxs)("div", {
+         className: km()("PlayerProfile", vx, {
+           PlayerProfilePortrait: om,
+           PlayerProfileShownAtOnce: !Fx
+         }),
+         children: [Dx && (0, rm.jsx)(nm.b, {
+           meta: Dx
+         }), (0, rm.jsx)(Jm.d, {
+           effect: Px && (0, rm.jsx)(Px, {}),
+           children: Vx && !jm && !tx && Em.featureFlags.useSocialFeatures && (0, rm.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L115-L150` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1832-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1832-L1842) · [Before (L115-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L115-L150)

```diff
-             }
-             const dm = nm(Zm, !0);
-             if (dm) return {
-               element: dm,
-               step: "row"
-             };
-             const xm = nm(Qm);
-             return xm && {
-               element: null !== (Hm = xm.closest("[data-pad-reticle-box]")) && void 0 !== Hm ? Hm : xm,
-               step: "opener"
-             }
-           }(Im);
-           zm((mm => null !== mm && null !== Hm && mm.element === Hm.element && mm.step === Hm.step ? mm : Hm)), mm++, null === Hm && mm >= 6 && um(!0)
-         };
-         Hm();
-         const Um = setInterval(Hm, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, rm.jsx)(DQ, {
+             profile: Vx,
+             isOwnProfile: tx,
+             userContext: Wm,
+             loginMode: dx,
+             ownPrivacy: rx,
+             friendsFeed: ox,
+             ownAchievementsPlayer: ex,
+             refetchProfile: Zx,
+             matchHistorySource: ix
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L180` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1848) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L180)

```diff
-   39798: (mm, Hm, Um) => {
+   10961: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L182-L183` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1850) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L182-L183)

```diff
-       d: () => qm,
-       f: () => Km,
+       e: () => Fm,
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L185` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1852) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L185)

```diff
-       i: () => km
+       j: () => bm
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L208` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1854-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1854-L1864) · [Before (L187-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L187-L208)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(65),
-       Bm = Um(1824),
-       Pm = Um(1946),
-       Lm = Um(1822),
-       Fm = Um(1559),
-       hm = Um(1471),
-       bm = Um(39801),
-       am = Um(1361);
- 
-     function km(mm) {
-       const [Hm, Um] = (0, Am.useState)((() => (0, bm.n)(mm)));
-       return (0, Am.useEffect)((() => (Um((0, bm.n)(mm)), (0, bm.J)((() => {
-         Um((0, bm.n)(mm))
- ... (6 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1969),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(10926),
+       ym = Qm(10923),
+       em = Qm(1375);
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L212-L214` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1868-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1868-L1871) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L212-L214)

```diff
-         tutorial: Hm,
-         step: Um,
-         enabled: dm = !0
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L216-L223` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1873-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1873-L1898) · [Before (L216-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L216-L223)

```diff
-       const xm = km(Hm);
-       return dm && xm === Um
-     }
- 
-     function Im(mm, Hm) {
-       const Um = (0, bm.p)(mm),
-         dm = Um.indexOf(Hm);
-       return !Um.slice(dm + 1).some((Hm => (0, bm.w)(mm, Hm)))
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: cm("matchHistory:savedMatches")
+         }), (0, em.jsx)(Vm, {
+           clips: Dm ? Fm.slice(0, Xm.d) : Fm,
+           saver: Qm,
+           goTo: nm
+         }), Dm && (0, em.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L241` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1901-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1901-L1905) · [Before (L226-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L226-L241)

```diff
-     function Nm(mm, Hm, Um, dm) {
-       let {
-         tutorial: xm,
-         step: Am,
-         waitForClick: Dm = !1,
-         onPrevious: Bm
-       } = mm;
-       const Pm = Hm && (0, bm.s)(xm, Am),
-         Lm = Hm && !Im(xm, Am),
-         hm = Dm ? dm : Um;
-       let am = null;
-       Pm ? am = () => {
-         null === Bm || void 0 === Bm || Bm(), (0, bm.r)(xm, Am)
-       } : Lm && (am = () => {
-         (0, bm.j)(xm)
-       }), (0, Fm.v)("popup", null !== hm && void 0 !== hm ? hm : Um, am, Hm && null !== hm, null, Pm ? void 0 : "controller:menusSkipTutorial")
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L246-L250` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1910-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1910-L1912) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L246-L250)

```diff
-         tutorial: Hm,
-         step: Um,
-         text: dm,
-         waitForClick: xm = !1,
-         onPrevious: Am
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L253-L281` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1915-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1915-L1989) · [Before (L253-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L253-L281)

```diff
-         t: Dm
-       } = (0, hm.I)(), Bm = Im(Hm, Um);
-       return (0, am.jsxs)(am.Fragment, {
-         children: [(0, am.jsx)("div", {
-           className: "TutorialStepText",
-           children: dm
-         }), (0, am.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, bm.s)(Hm, Um) && (0, am.jsx)(Pm.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === Am || void 0 === Am || Am(), (0, bm.r)(Hm, Um)
-             },
-             children: Dm("tutorial:back")
-           }), !xm && (0, am.jsx)(Pm.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Xm((0, ym.E)(mm.key, mm.game))
+               },
+               ...(0, gm.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L284` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1992-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1992-L2034) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L284)

```diff
-     const pm = 6;
+   },
+   39457: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7764),
+       nm = Qm(1469),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(1994),
+       Km = Qm(1805),
+       ym = Qm(5247),
+       em = Qm(1523),
+       Fm = Qm(1375);
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L288-L289` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2038) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L288-L289)

```diff
-         rect: Hm,
-         margin: Um
+         platform: xm
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L291-L327` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2040-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2040-L2049) · [Before (L291-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L291-L327)

```diff
-       const dm = Math.max(0, Hm.top - Um),
-         xm = Hm.bottom + Um,
-         Am = Math.max(0, Hm.left - Um),
-         Dm = Hm.right + Um;
-       return (0, am.jsxs)(am.Fragment, {
-         children: [(0, am.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: dm
-           }
-         }), (0, am.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Qm = "youtube" === xm;
+       return (0, Fm.jsxs)("span", {
+         className: Xm()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Qm
+         }),
+         children: [Qm && (0, Fm.jsx)(ym.d, {
+           variant: "white"
+         }), !Qm && (0, Fm.jsx)(gm.d, {
+           name: bm[xm].icon,
+           kit: "brands"
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L334-L340` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2056-L2060) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L334-L340)

```diff
-         target: Hm,
-         placement: Um,
-         boxRef: dm,
-         className: Pm,
-         spotlight: Fm = !0,
-         spotlightMargin: hm = pm,
-         children: bm
+         platform: xm,
+         link: Qm,
+         editable: am,
+         userContext: Xm,
+         onLinksUpdated: ym
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L343-L370` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2063-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2063-L2090) · [Before (L343-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L343-L370)

```diff
-         getArrowProps: km,
-         getTooltipProps: Rm,
-         setTooltipRef: lm,
-         setTriggerRef: Im,
-         update: Nm
-       } = (0, Bm.d)({
-         placement: Um,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, hm]
-       });
-       (0, Am.useLayoutEffect)((() => {
-         Im(Hm)
-       }), [Hm, Im]);
- ... (12 more removed lines; see GitHub link above)
+         t: Dm
+       } = (0, nm.A)(), um = bm[xm];
+       if (!Qm && !am) return null;
+ 
+       function Pm() {
+         var mm;
+         if (!Xm || !ym) return;
+         Km.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: um.name
+             }
+           },
+           prefixText: Om.s[xm],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L404` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2093-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2093-L2135) · [Before (L389-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L389-L404)

```diff
-       }), [Hm, Fm]);
-       const Km = (0, Am.useCallback)((mm => {
-         lm(mm), dm && (dm.current = mm)
-       }), [lm, dm]);
-       return (0, Dm.createPortal)((0, am.jsxs)(am.Fragment, {
-         children: [sm && (0, am.jsx)(Mm, {
-           rect: sm,
-           margin: hm
-         }), (0, am.jsxs)("div", {
-           ref: Km,
-           ...Rm({
-             className: xm()("tooltip-container SmallTextLight TutorialStep", Pm)
-           }),
-           children: [bm, (0, am.jsx)("div", {
-             ...km({
-               className: "tooltip-arrow"
+       }
+       if (Qm) {
+         const mm = `@${Qm.handle}`;
+         return (0, Fm.jsxs)(em.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": um.color
+           },
+           href: Qm.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Fm.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L407-L431` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2138-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2138-L2169) · [Before (L407-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L407-L431)

```diff
-         })]
-       }), (0, Lm.i)())
-     }
-     const Qm = (0, Am.forwardRef)((function(mm, Hm) {
-       let {
-         placement: Um = "right",
-         children: dm,
-         ...xm
-       } = mm;
-       const Dm = lm(xm),
-         Bm = (0, Am.useRef)(null),
-         Pm = (0, Am.useRef)(null);
-       Nm(xm, Dm, Bm, Pm);
-       const [Lm, Fm] = (0, Am.useState)(null), hm = dm.ref, bm = (0, Am.useCallback)((mm => {
-         Pm.current = mm, Fm(mm), Rm(Hm, mm), Rm(hm, mm)
-       }), [Hm, hm]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Fm.jsxs)(em.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": um.color
+         },
+         ...(0, Ym.ib)(),
+         onClick: () => {
+           Pm()
+         },
+         children: [(0, Fm.jsx)(Vm, {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L435` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2173) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L435)

```diff
-     }));
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L441` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2176-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2176-L2186) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L438-L441)

```diff
-       const Hm = lm(mm),
-         Um = (0, Am.useRef)(null);
-       return Nm(mm, Hm, Um, null), Hm ? (0, Dm.createPortal)((0, am.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: xm,
+         editable: Qm = !1,
+         userContext: am,
+         onLinksUpdated: Xm
+       } = mm;
+       if (!Qm && 0 === xm.length) return null;
+       const nm = new Map(xm.map((mm => [mm.platform, mm]))),
+         gm = Qm ? Om.r : xm.map((mm => mm.platform));
+       return (0, Fm.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L443-L447` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2188-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2188-L2195) · [Before (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L443-L447)

```diff
-           ref: Um,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, am.jsx)(sm, {
-             ...mm
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: gm.map((mm => (0, Fm.jsx)(Dm, {
+             platform: mm,
+             link: nm.get(mm),
+             editable: Qm,
+             userContext: am,
+             onLinksUpdated: Xm
+           }, mm)))
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L449` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2197) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L449)

```diff
-       }), (0, Lm.i)()) : null
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L452-L524` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2200) · [Before (L452-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L452-L524)

```diff
-   13595: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => am,
-       e: () => bm,
-       g: () => xm.m,
-       i: () => xm.o,
-       m: () => xm.s,
-       n: () => xm.v
-     });
-     var dm = Um(3326),
-       xm = Um(1559);
-     const Am = mm => {
-         const Hm = [];
-         let Um = mm;
-         for (; Um && Um !== document.body;) {
-           const mm = getComputedStyle(Um).zIndex;
- ... (57 more removed lines; see GitHub link above)
+   10801: (mm, xm, Qm) => {
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L526-L539` → after: `L2202-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2202-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2202-L2204) · [Before (L526-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L526-L539)

```diff
-       A: () => Jm,
-       B: () => um,
-       D: () => Tm,
-       G: () => zm,
-       J: () => em,
-       d: () => Pm,
-       e: () => jm,
-       h: () => Bm,
-       j: () => om,
-       n: () => Xm,
-       p: () => Km,
-       r: () => nm,
-       s: () => Cm,
-       w: () => cm
+       b: () => nm,
+       c: () => gm,
+       f: () => cm
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L541-L566` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2206-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2206-L2208) · [Before (L541-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L541-L566)

```diff
-     var dm = Um(25);
-     const xm = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       Am = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Dm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       Bm = Am.filter((mm => "docsButton" !== mm)),
-       Pm = Dm.filter((mm => "aiHelperButton" !== mm)),
-       Lm = "codeEditorTutorials",
-       Fm = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       hm = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1994),
+       Om = Qm(10803);
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L569-L571` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2211) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L569-L571)

```diff
-       Nm.forEach((mm => {
-         mm()
-       }))
+       return Qm.e(188).then((() => Qm(44290)))
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L574-L586` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2215-L2216) · [Before (L574-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L574-L586)

```diff
-     function pm() {
-       if (!bm) {
-         const mm = dm.f.getItem(Lm);
-         bm = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof mm && null !== mm ? mm : {}
-         }
-       }
-       return bm
+     function Ym(mm, xm, Qm) {
+       return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L589-L594` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2219-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2219-L2277) · [Before (L589-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L589-L594)

```diff
-     function Mm(mm) {
-       const Hm = pm();
-       Hm[mm] || (bm = {
-         ...Hm,
-         [mm]: !0
-       }, dm.f.setItem(Lm, bm))
+     function cm(mm, xm) {
+       var Qm;
+       const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
+         userContext: mm,
+         target: xm
+       });
+       Fm.current = {
+         userContext: mm,
+         target: xm
+       };
+       const bm = (0, am.useRef)(0),
+         Vm = (0, am.useCallback)(((mm, xm) => {
+           const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
+           if (!Qm()) return Promise.resolve(!1);
+           const am = ++bm.current;
+           return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L597-L598` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2287-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2287-L2291) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L597-L598)

```diff
-     function Km(mm) {
-       return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
+     function Om(mm, xm, Qm) {
+       const am = {
+         ...mm
+       };
+       return am[xm] = Qm, am
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L602` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2294-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2294-L2356) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L601-L602)

```diff
-     function Qm(mm) {
-       return ("worldCodeButton" !== mm || !pm().worldCodeIntroShown) && !Im.has(mm)
+     function nm(mm, xm, Qm, nm, gm) {
+       const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
+       Km !== xm && (ym(xm), cm(null));
+       const em = (0, am.useRef)({}),
+         Fm = (0, am.useRef)(0),
+         bm = (0, am.useRef)(null),
+         Vm = (0, am.useRef)({}),
+         Dm = (0, am.useRef)(!0);
+       (0, am.useEffect)((() => (Dm.current = !0, () => {
+         Dm.current = !1
+       })), []);
+       const um = (0, am.useCallback)(((mm, xm, Qm) => {
+           cm((am => {
+             const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
+             return {
+               userContext: mm,
+ ... (47 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L605-L607` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2428-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2428-L2435) · [Before (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L605-L607)

```diff
-     function qm(mm) {
-       var Hm;
-       return (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm ? lm.stepsDone : km
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L611-L621` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2439-L2445) · [Before (L611-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L611-L621)

```diff
-       if (! function(mm) {
-           return lm ? lm.name === mm : "welcome" === mm
-         }(mm) || !Qm(Hm) || qm(mm).has(Hm)) return !1;
-       if (lm) return !0;
-       const Um = Fm[Hm];
-       return Um ? !pm()[Um] || Rm.has(Hm) : !pm()[hm[mm]]
-     }
- 
-     function Xm(mm) {
-       var Hm;
-       return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L625-L626` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2468) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L625-L626)

```diff
-       var Hm;
-       Mm(hm[mm]), (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm && (lm = null)
+       return Ym[mm]
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L630-L634` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2472) · [Before (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L630-L634)

```diff
-       const Hm = (lm ? [lm.name] : ["welcome", "docsOverview"]).find((Hm => Xm(Hm) === mm));
-       if (!Hm) return;
-       qm(Hm).add(mm);
-       const Um = Fm[mm];
-       Um && (Mm(Um), lm || Rm.add(mm)), null === Xm(Hm) && tm(Hm), sm()
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
```

#### 41. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L651` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2475-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2475-L2481) · [Before (L637-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L637-L651)

```diff
-     function Zm(mm, Hm) {
-       const Um = Km(mm),
-         dm = qm(mm);
-       for (let xm = Um.indexOf(Hm) - 1; xm >= 0; xm--)
-         if (dm.has(Um[xm]) && Qm(Um[xm])) return Um[xm];
-       return null
-     }
- 
-     function Cm(mm, Hm) {
-       return null !== Zm(mm, Hm)
-     }
- 
-     function nm(mm, Hm) {
-       const Um = Zm(mm, Hm);
-       Um && (qm(mm).delete(Um), sm())
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L655-L658` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2485) · [Before (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L655-L658)

```diff
-       tm(mm), "welcome" === mm && Km("welcome").forEach((mm => {
-         const Hm = Fm[mm];
-         Hm && Mm(Hm)
-       })), sm()
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 43. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L662-L665` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2489-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2489-L2492) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L662-L665)

```diff
-       lm = {
-         name: mm,
-         stepsDone: new Set
-       }, sm()
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L669` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2494-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2494-L2499) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L667-L669)

```diff
- 
-     function Jm() {
-       (lm || 0 !== km.size || 0 !== Rm.size) && (lm = null, km.clear(), Rm.clear(), sm())
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L674` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2501-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2501-L2510) · [Before (L671-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L671-L674)

```diff
- 
-     function um(mm, Hm) {
-       const Um = Hm ? mm : am === mm ? null : am;
-       Um !== am && (am = Um, sm())
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L678` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2514-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2514-L2517) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L678)

```diff
-       Im.has(mm) === Hm && (Hm ? Im.delete(mm) : Im.add(mm), sm())
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
```

#### 47. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L683` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2519-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2519-L2529) · [Before (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L680-L683)

```diff
- 
-     function em(mm) {
-       return Nm.add(mm), () => {
-         Nm.delete(mm)
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
+       return {
+         outcome: "taken"
```

#### 48. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L687` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2533-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2533-L2543) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/183.js#L687)

```diff
-   10705: () => {}
+   10793: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm,
+       h: () => Om
+     });
+     const am = 50,
+       Xm = ["gameAndTime", "gameOnly", "hidden"],
+       Om = ["shown", "hidden"]
+   },
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10771: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Im
+   39501: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MetaInventoryTutorial: () => hm
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L8-L72) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L8-L22)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(2838),
-       Bm = Um(144),
-       Pm = Um(2036),
-       Lm = Um(10725),
-       Fm = Um(1471),
-       hm = Um(1814),
-       bm = Um(1997),
-       am = Um(8672),
-       km = Um(1946),
-       Rm = Um(10775),
-       lm = Um(1361);
-     const Im = (0, Am.memo)((function(mm) {
+     Qm(10682);
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(2014),
+       nm = Qm(16),
+       gm = Qm(13495),
+       Ym = Qm(1469),
+       cm = Qm(1934),
+       Km = Qm(1809),
+       ym = Qm(39508),
+       em = Qm(1394),
+       Fm = Qm(7333),
+       bm = Qm(454),
+       Vm = Qm(1351),
+       Dm = Qm(1361),
+       um = Qm(1805),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L75-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L75-L132) · [Before (L30-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L30-L80)

```diff
-         t: Nm,
-         selectedLanguage: sm
-       } = (0, Fm.I)(), [pm, Mm] = (0, Am.useState)(!1), [Km, Qm] = (0, Am.useState)(null), {
-         delegationId: qm,
-         game: cm,
-         membershipName: Xm,
-         cores: tm,
-         lockedUntil: jm,
-         unlocked: Zm
-       } = Um, Cm = null !== (Hm = null === cm || void 0 === cm ? void 0 : cm.name) && void 0 !== Hm ? Hm : Nm("memberCores:unavailableGame"), nm = (0, Dm.N)(tm), om = Zm || Date.now() >= jm, zm = mm => Nm("memberCores:lockedUntil", {
-         date: (0, Rm.e)(sm.code, "memberCores:lockedUntil", mm)
-       });
-       let Jm = null;
-       null !== dm ? Jm = Nm("memberCores:endsOn", {
-         date: (0, Rm.e)(sm.code, "memberCores:endsOn", dm)
-       }) : om || (Jm = zm(jm));
- ... (35 more removed lines; see GitHub link above)
+         t: xm
+       } = (0, Ym.A)(), {
+         userContext: Qm
+       } = (0, em.d)(), bm = (0, Pm.x)(Qm), {
+         pathname: Vm
+       } = (0, Om.s)(), {
+         gameState: Dm
+       } = (0, nm.s)(["gameState"]), um = tm(), [hm, Um] = (0, am.useState)(null), [Nm, wm] = (0, am.useState)(!1), Im = (0, am.useRef)(null), [Em, Bm] = (0, am.useState)(Gm), pm = null !== (mm = null === bm || void 0 === bm ? void 0 : bm.items[bm.items.length - 1]) && void 0 !==  … [truncated]
+       (0, am.useEffect)((() => {
+         if (Um(null), wm(!1), !lm) return;
+         let mm = 0;
+         const xm = () => {
+           const xm = function(mm) {
+             var xm;
+             if ("blockPass" === mm) {
+               const mm = fm(Sm, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L134-L149) · [Before (L82-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L82-L113)

```diff
-       };
-       return (0, lm.jsxs)("div", {
-         className: xm()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: Im
-         }),
-         children: [!Im && null !== cm && (0, lm.jsx)(bm.LinkPreserveSearch, {
-           "aria-label": cm.name,
-           to: (0, Pm.z)((0, Bm.x)(cm.schematicId), null === cm.urlId ? null : {
-             urlId: cm.urlId,
-             name: cm.name
-           }),
-           children: (0, lm.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, lm.jsx)(am.c, {
-               game: cm
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [lm, um, Vm]);
+       const Mm = lm && null !== pm && (null !== hm || null === hm && Nm && null === um),
+         im = null === hm || "row" === hm.step,
+         Wm = im ? () => {
+           (0, Pm.j)(Qm, !0)
+         } : () => {
+           Gm = !0, Bm(!0)
+         },
+         jm = null !== hm && "blockPassExit" === hm.step;
+       if ((0, gm.o)("popup", Im, Wm, Mm && !jm), !Mm) return null;
+       let qm;
+       qm = null === hm ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialWhere")}` : "opener" === hm.step ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialOpener")}` : "blockPassExit" === hm.step ? `${xm(Zm.xpBoost)} ${xm("metaInventory:tutorialOpener")}` : "hubSettings" === hm. … [truncated]
+       const zm = (0, Am.jsxs)(Am.Fragment, {
+         children: [(0, Am.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== hm && (0, Am.jsx)(Fm.d, {}), (0, Am.jsx)("span", {
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L152-L159) · [Before (L116-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L116-L126)

```diff
-         }), (0, lm.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [om && (0, lm.jsx)(km.N, {
-             className: "MemberCoreDelegationButton",
-             loading: pm,
-             padDestructive: !0,
-             onClick: () => {
-               um()
-             },
-             children: Nm("memberCores:end")
-           }), !1]
+         }), (0, Am.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, Am.jsx)(cm.g, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Wm,
+             children: xm(im ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L178) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L180) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L131)

```diff
-   10786: (mm, Hm, Um) => {
+   39508: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L133-L135` → after: `L182-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L182-L185) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L133-L135)

```diff
-       c: () => Nm,
-       e: () => pm,
-       h: () => Im
+       d: () => om,
+       f: () => Zm,
+       i: () => km,
+       m: () => bm
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L187) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L137)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L189-L204) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L139-L150)

```diff
-       Am = Um(50),
-       Dm = Um(2838),
-       Bm = Um(5790),
-       Pm = Um(10733),
-       Lm = Um(1471),
-       Fm = Um(5708),
-       hm = Um(5738),
-       bm = Um(4911),
-       am = Um(6017),
-       km = Um(1946),
-       Rm = Um(6020),
-       lm = Um(1361);
+       Om = Qm(54),
+       nm = Qm(63),
+       gm = Qm(1811),
+       Ym = Qm(1934),
+       cm = Qm(1809),
+       Km = Qm(1541),
+       ym = Qm(1469),
+       em = Qm(39515),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
+       return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
+         Qm((0, em.q)(mm))
+       })))), [mm]), xm
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L207) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L153-L155)

```diff
-       var Um, dm, xm;
-       let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === mm ? null : null !== (Um = null !== (dm = null !== (xm = mm.find((mm => mm.cores === Hm))) && void 0 !== xm ? xm : (0, Pm.r)(mm, Am)) && void 0 !== dm ? dm : mm.at(-1)) && void 0 !== Um ? Um : null
+       "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L212-L214) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L161-L172)

```diff
-         plans: Um,
-         loadingLevels: dm = Dm.H,
-         actionLabel: xm,
-         busy: Pm,
-         paymentPending: bm = !1,
-         notice: Nm,
-         closed: pm = !1,
-         analyticsClick: Mm,
-         quiet: Km = !1,
-         startOnCores: Qm = 0,
-         Mk: qm,
-         onChoose: cm
+         tutorial: xm,
+         step: Qm,
+         enabled: am = !0
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L216-L217) · [Before (L174-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L174-L225)

```diff
-       const {
-         t: Xm
-       } = (0, Lm.I)(), tm = Km ? km.d : km.h, [jm, Zm] = (0, Am.useState)(null), Cm = void 0 === qm ? jm : qm.cores, nm = Im(Um, Cm, Qm), om = null === nm ? "\u2026" : (0, Bm.e)(Xm, nm.pkg, "short"), zm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.map((mm => ({
-         cores: mm.cores,
-         pkg: mm.pkg
-       })))) && void 0 !== Hm ? Hm : dm.map((mm => ({
-         cores: mm,
-         pkg: null
-       })));
-       return (0, lm.jsxs)(lm.Fragment, {
-         children: [(0, lm.jsx)("div", {
-           className: "MemberCorePlans",
-           children: zm.map((mm => {
-             let {
-               cores: Hm,
-               pkg: dm
- ... (36 more removed lines; see GitHub link above)
+       const Xm = bm(xm);
+       return am && Xm === Qm
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L220-L223) · [Before (L266-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L266-L279)

```diff
-     function pm(mm) {
-       let {
-         retry: Hm
-       } = mm;
-       return (0, lm.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, lm.jsx)(hm.d, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: Hm,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function um(mm, xm) {
+       const Qm = (0, em.s)(mm),
+         am = Qm.indexOf(xm);
+       return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L226) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L295)

```diff
-     function hm(mm) {
+     function Pm(mm, xm, Qm, am) {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L228-L231) · [Before (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L297-L301)

```diff
-         upgrading: Hm,
-         quiet: Um = !1,
-         Mk: hm,
-         startOnCores: bm = 0,
-         saysWhyClosed: am = !0
+         tutorial: Xm,
+         step: Om,
+         waitForClick: nm = !1,
+         onPrevious: gm
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L233-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L233-L241) · [Before (L303-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L303-L351)

```diff
-       const {
-         t: km
-       } = (0, Pm.I)(), {
-         plans: Rm,
-         loadFailed: lm,
-         retry: Im,
-         purchaseUnderWay: Nm,
-         subscribeHeld: sm,
-         notice: pm,
-         changePlan: Mm
-       } = (0, Bm.c)(Dm.e), Km = null === Rm ? null : (0, xm.h)(Rm, Hm.levels), Qm = Hm.subscription.actions.planChangedToday;
-       return lm ? (0, Fm.jsx)(Lm.e, {
-         retry: Im
-       }) : 0 === (null === Km || void 0 === Km ? void 0 : Km.length) ? null : (0, Fm.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, Fm.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Ym = xm && (0, em.y)(Xm, Om),
+         cm = xm && !um(Xm, Om),
+         ym = nm ? am : Qm;
+       let Fm = null;
+       Ym ? Fm = () => {
+         null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
+       } : cm && (Fm = () => {
+         (0, em.m)(Xm)
+       }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L246-L250) · [Before (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L364-L365)

```diff
-         mine: Hm,
-         amountClassName: Um
+         tutorial: xm,
+         step: Qm,
+         text: am,
+         waitForClick: Xm = !1,
+         onPrevious: Om
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L254) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L369)

```diff
-       } = (0, dm.I)();
+       } = (0, ym.A)(), gm = um(xm, Qm);
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L256-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L256-L280) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L371-L375)

```diff
-         children: [(0, Am.jsx)(xm.b, {
-           amount: Hm.freeCores,
-           className: Um
-         }), Dm(1 === Hm.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(Hm.ownedCores)
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialStepText",
+           children: am
+         }), (0, Fm.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
+             },
+             children: nm("tutorial:back")
+           }), !Xm && (0, Fm.jsx)(Ym.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, em.f)(Qm)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L379-L414` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L284) · [Before (L379-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L379-L414)

```diff
-   },
-   10747: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => hm
-     });
-     var dm = Um(2838),
-       xm = Um(2803),
-       Am = Um(1471),
-       Dm = Um(5826),
-       Bm = Um(1361);
-     const Pm = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       Lm = {
-         appStore: {
- ... (20 more removed lines; see GitHub link above)
+     const Jm = 6;
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L418-L419` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L288-L289) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L418-L419)

```diff
-         management: Hm,
-         backsMemberships: Um
+         rect: xm,
+         margin: Qm
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L291-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L291-L328) · [Before (L421-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L421-L428)

```diff
-       const {
-         t: dm
-       } = (0, Am.I)();
-       return (0, Bm.jsx)(Dm.f, {
-         management: Hm,
-         name: dm("memberCores:planName"),
-         cancelSubtitleKeys: Um ? Pm : void 0,
-         storePageKeys: Fm(Hm)
+       const am = Math.max(0, xm.top - Qm),
+         Xm = xm.bottom + Qm,
+         Om = Math.max(0, xm.left - Qm),
+         nm = xm.right + Qm;
+       return (0, Fm.jsxs)(Fm.Fragment, {
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: am
+           }
+         }), (0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L438-L461` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L332) · [Before (L438-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L438-L461)

```diff
-     function xm(mm, Hm, Um) {
-       return (0, dm.h)(mm, Hm, function(mm) {
-         return 6e4 * Math.ceil(mm / 6e4)
-       }(Um), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10756: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => km
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
- ... (8 more removed lines; see GitHub link above)
+     function Zm(mm) {
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L463-L468` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L334-L340) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L463-L468)

```diff
-         entry: {
-           game: Hm
-         },
-         lit: Um,
-         analyticsValue: dm,
-         onClick: am
+         target: xm,
+         placement: Qm,
+         boxRef: am,
+         className: Ym,
+         spotlight: Km = !0,
+         spotlightMargin: ym = Jm,
+         children: em
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L486` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L343-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L343-L400) · [Before (L471-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L471-L486)

```diff
-         schematicId: km,
-         name: Rm
-       } = Hm, lm = (0, Am.useRef)(null), Im = (0, hm.d)(lm);
-       return (0, bm.jsx)("li", {
-         ref: lm,
-         className: xm()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: Um
-         }),
-         children: (0, bm.jsxs)(Lm.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, Bm.z)((0, Dm.x)(km), Hm),
-           showPress: !0,
-           title: Rm,
-           ...(0, Pm.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: dm
+         getArrowProps: bm,
+         getTooltipProps: Vm,
+         setTooltipRef: Dm,
+         setTriggerRef: um,
+         update: Pm
+       } = (0, gm.d)({
+         placement: Qm,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, ym]
+       });
+       (0, Om.useLayoutEffect)((() => {
+         um(xm)
+       }), [xm, um]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L488-L493` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L402-L404) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L488-L493)

```diff
-           onClick: am,
-           children: [(0, bm.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, bm.jsx)(Fm.c, {
-               game: Hm,
-               defer: !Im
+           children: [em, (0, Fm.jsx)("div", {
+             ...bm({
+               className: "tooltip-arrow"
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L499` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L407-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L407-L433) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L499)

```diff
-         })
+         })]
+       }), (0, cm.o)())
+     }
+     const km = (0, Om.forwardRef)((function(mm, xm) {
+       let {
+         placement: Qm = "right",
+         children: am,
+         ...Xm
+       } = mm;
+       const nm = Dm(Xm),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null);
+       Pm(Xm, nm, gm, Ym);
+       const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
+         Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
+       }), [xm, ym]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L504-L525` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L438-L449) · [Before (L504-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L504-L525)

```diff
-       let {
-         games: Hm,
-         layout: Um,
-         joinable: dm,
-         analyticsValue: Am,
-         onClick: Dm
-       } = mm;
-       return (0, bm.jsx)("ul", {
-         className: xm()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Um,
-           MemberCoresGameTilesFew: "card" === Um && Hm.length <= 3
-         }),
-         children: Hm.map((mm => {
-           var Hm;
-           return (0, bm.jsx)(am, {
-             entry: mm,
- ... (6 more removed lines; see GitHub link above)
+       const xm = Dm(mm),
+         Qm = (0, Om.useRef)(null);
+       return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Fm.jsx)("div", {
+           ref: Qm,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Fm.jsx)(tm, {
+             ...mm
+           })
+         })
+       }), (0, cm.o)()) : null
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L528` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L452) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L528)

```diff
-   10765: (mm, Hm, Um) => {
+   13495: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L530-L532` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L454-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L454-L459) · [Before (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L530-L532)

```diff
-       c: () => km,
-       g: () => Im,
-       i: () => lm
+       b: () => Fm,
+       f: () => em,
+       g: () => Xm.m,
+       j: () => Xm.o,
+       k: () => Xm.s,
+       o: () => Xm.w
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L534-L567` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L461-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L461-L488) · [Before (L534-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L534-L567)

```diff
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(2803),
-       Dm = Um(10725),
-       Bm = Um(10733),
-       Pm = Um(5438),
-       Lm = Um(1988),
-       Fm = Um(1385),
-       hm = Um(2829);
- 
-     function bm(mm, Hm) {
-       var Um;
-       const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
-       if (null === dm) return null;
-       if (!Hm) return mm.gamesOnly ??= {
-         games: dm,
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(3300),
+       Xm = Qm(1541);
+     const Om = mm => {
+         const xm = [];
+         let Qm = mm;
+         for (; Qm && Qm !== document.body;) {
+           const mm = getComputedStyle(Qm).zIndex;
+           "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
+         }
+         return xm.reverse()
+       },
+       nm = (mm, xm) => {
+         const Qm = ((mm, xm) => {
+           const Qm = Math.max(mm.length, xm.length);
+           for (let Om = 0; Om < Qm; Om++) {
+             var am, Xm;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L569-L585` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L490-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L490-L521) · [Before (L569-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L569-L585)

```diff
-         const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
-         return mm && (Um.plans ??= this.fetchPlans().then((mm => (Um.settledPlans = mm, mm)))), await Promise.all([Um.games, mm ? Um.plans : null]), bm(Um, mm)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const mm = {
-           staleAt: this.now() + hm.e,
-           games: this.fetchGames().then((Hm => {
-             let {
-               games: Um
-             } = Hm;
-             return mm.settledGames = Um, Um
-           }), (Hm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Hm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
+       },
+       Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
+     let cm = null,
+       Km = null,
+       ym = -1;
+     const em = () => {
+         var mm;
+         const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
+           Qm = "number" === typeof xm ? xm : null;
+         if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
+         let Om = null;
+         const nm = [],
+           em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
+         for (const cm of (0, Xm.h)()) {
+           const mm = cm.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L587-L590` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L523-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L523-L566) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L587-L590)

```diff
-     }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, Bm.l)(await (0, Pm.l)(xm.R))));
+   },
+   39515: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Nm,
+       D: () => wm,
+       E: () => Im,
+       G: () => Um,
+       H: () => Em,
+       e: () => Ym,
+       f: () => dm,
+       i: () => gm,
+       m: () => hm,
+       q: () => Tm,
+       s: () => Zm,
+       w: () => fm,
+       y: () => Gm,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L593-L599` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L569-L571) · [Before (L593-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L593-L599)

```diff
-       if (!(0, Am.memberCorePlansSold)()) return;
-       am.load(!0);
-       const {
-         data: mm,
-         failed: Hm
-       } = Dm.d.getState();
-       null !== mm || Hm || Dm.d.refreshUnlessFetching()
+       Pm.forEach((mm => {
+         mm()
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L602-L610` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L574-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L574-L583) · [Before (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L602-L610)

```diff
-     function Rm(mm, Hm) {
-       const [Um, xm] = (0, dm.useState)((() => mm ? am.peek(Hm) : null));
-       return (0, dm.useEffect)((() => {
-         if (!mm) return;
-         let Um = !1;
-         return am.load(Hm).then((mm => {
-           Um || xm(mm)
-         })), () => {
-           Um = !0
+     function Jm() {
+       if (!em) {
+         const mm = am.f.getItem(cm);
+         em = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof mm && null !== mm ? mm : {}
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L585-L586) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L612)

```diff
-       }), [mm, Hm]), mm ? Um : null
+       }
+       return em
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L615-L631` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L589-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L589-L594) · [Before (L615-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L615-L631)

```diff
-     function lm() {
-       let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Hm = (0, Am.useMemberCorePlansSold)(),
-         Um = Rm(mm && Hm, !0);
-       return (0, dm.useMemo)((() => null === Um ? null : function(mm, Hm) {
-         const [Um] = Hm;
-         return void 0 === Um ? null : {
-           games: mm,
-           levels: Hm.map((mm => {
-             let {
-               cores: Hm
-             } = mm;
-             return Hm
-           })),
-           smallestPlan: Um.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Am(mm) {
+       const xm = Jm();
+       xm[mm] || (em = {
+         ...xm,
+         [mm]: !0
+       }, am.f.setItem(cm, em))
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L634-L636` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L597-L598) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L634-L636)

```diff
-     function Im() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = Rm(!0, !1)) || void 0 === Hm ? void 0 : Hm.games) && void 0 !== mm ? mm : null
+     function Zm(mm) {
+       return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L638-L679` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L600-L602) · [Before (L638-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L638-L679)

```diff
-   },
-   10725: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => bm,
-       g: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(3393),
-       Am = Um(1988),
-       Dm = Um(2191),
-       Bm = Um(1376),
-       Pm = Um(1385);
-     class Lm extends xm.c {
-       constructor() {
-         super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function km(mm) {
+       return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L683-L692` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L605-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L605-L607) · [Before (L683-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L683-L692)

```diff
-     function hm() {
-       const {
-         userContext: mm
-       } = (0, Bm.e)();
-       (0, dm.useEffect)((() => Fm.refetchWhileShown()), []);
-       const Hm = (0, xm.f)(Fm, !0);
-       return Hm.accountId === mm.whamm ? Hm : {
-         ...Hm,
-         data: null
-       }
+     function om(mm) {
+       var xm;
+       return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L696` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L611-L616) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L696)

```diff
-       return null !== mm && 0 === mm.ownedCores && Hm.loaded && null === Hm.subscription
+       if (! function(mm) {
+           return Dm ? Dm.name === mm : "welcome" === mm
+         }(mm) || !km(xm) || om(mm).has(xm)) return !1;
+       if (Dm) return !0;
+       const Qm = Km[xm];
+       return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L711` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L619) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L711)

```diff
-     function Am(mm, Hm) {
+     function Tm(mm) {
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L713` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L621) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L713)

```diff
-       return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
+       return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L717-L723` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L625-L626) · [Before (L717-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L717-L723)

```diff
-       return mm.flatMap((mm => {
-         const Hm = (0, dm.O)(mm.productId);
-         return null === Hm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
-           cores: Hm,
-           pkg: mm
-         }]
-       })).sort(((mm, Hm) => mm.cores - Hm.cores))
+       var xm;
+       Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L731-L734` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L630-L634) · [Before (L731-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L731-L734)

```diff
-       return mm.flatMap((mm => {
-         const Hm = (0, dm.O)(mm);
-         return null === Hm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [Hm]
-       }))
+       const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
+       if (!xm) return;
+       om(xm).add(mm);
+       const Qm = Km[mm];
+       Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L738` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L638-L642) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L738)

```diff
-       return mm.filter((mm => Hm.includes(mm.cores)))
+       const Qm = Zm(mm),
+         am = om(mm);
+       for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
+         if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
+       return null
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L741-L749` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L645-L646) · [Before (L741-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L741-L749)

```diff
-     function Fm(mm, Hm, Um) {
-       if (null === mm) return new Map;
-       let dm = [];
-       return mm.date.renews ? null !== Hm && (dm = (0, xm.b)(Um, Hm)) : dm = Um, new Map(dm.map((Hm => {
-         let {
-           delegationId: Um
-         } = Hm;
-         return [Um, mm.date.at]
-       })))
+     function Gm(mm, xm) {
+       return null !== sm(mm, xm)
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L766-L767` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L649-L651) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L766-L767)

```diff
-     function Fm(mm) {
-       return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
+     function fm(mm, xm) {
+       const Qm = sm(mm, xm);
+       Qm && (om(mm).delete(Qm), tm())
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L771` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L655-L658) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L771)

```diff
-       return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
+       rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
+         const xm = Km[mm];
+         xm && Am(xm)
+       })), tm()
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L775-L784` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L662-L665) · [Before (L775-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L775-L784)

```diff
-       let {
-         subscription: Hm,
-         reload: Um
-       } = mm;
-       const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
-       return null === Hm || 0 === dm.length ? null : {
-         subscription: Hm,
-         levels: dm,
-         reload: Um
-       }
+       Dm = {
+         name: mm,
+         stepsDone: new Set
+       }, tm()
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L787-L799` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L668-L669) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L787-L799)

```diff
-     function am(mm) {
-       let {
-         subscription: Hm
-       } = mm;
-       const Um = Fm(Hm),
-         dm = hm(Um ? Hm.actions.changeAtRenewalTo : null),
-         Am = Um ? Hm.info.pendingProductId : null,
-         Dm = null === Am ? null : (0, xm.O)(Am);
-       return null === Hm || 0 === dm.length && null === Dm ? null : {
-         subscription: Hm,
-         levels: dm,
-         movingTo: Dm
-       }
+     function Nm() {
+       (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L809-L848` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L672-L674) · [Before (L809-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L809-L848)

```diff
-     function Rm(mm) {
-       let {
-         inPopup: Hm = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = (0, Dm.useMemberCorePlansSold)(),
-         {
-           offer: Fm,
-           purchaseUnderWay: hm,
-           notice: bm,
-           subscribeHeld: am,
-           mountedRef: Rm,
-           checkOut: lm,
-           retry: Im
-         } = (0, Lm.e)(km, mm),
-         [Nm, sm] = (0, dm.useState)(!1);
-       let pm = null;
- ... (24 more removed lines; see GitHub link above)
+     function wm(mm, xm) {
+       const Qm = xm ? mm : Fm === mm ? null : Fm;
+       Qm !== Fm && (Fm = Qm, tm())
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L871-L878` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L678) · [Before (L871-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L871-L878)

```diff
-       let {
-         customerInfo: Um
-       } = mm;
-       const dm = (0, Dm.c)(Um.entitlements, Hm);
-       if (void 0 !== dm) return Object.entries(Um.subscriptions).find((mm => {
-         let [, Hm] = mm;
-         return Hm.productId === dm.productId && Hm.store === dm.store && !(0, xm.n)(Hm.status)
-       }))
+       um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L882-L984` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L682-L683) · [Before (L882-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L882-L984)

```diff
-       var Hm;
-       return null !== (Hm = mm.pendingProductId) && void 0 !== Hm ? Hm : mm.productId
-     }
- 
-     function Nm(mm, Hm) {
-       var Um;
-       const {
-         userContext: xm
-       } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
-       Mm.current = mm;
-       const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
-       (0, dm.useEffect)((() => {
-         if (!sm) return;
-         let mm = !1;
-         const Hm = () => {
-           (async function(mm) {
- ... (87 more removed lines; see GitHub link above)
+       return Pm.add(mm), () => {
+         Pm.delete(mm)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L988-L1009` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L687) · [Before (L988-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/184.js#L988-L1009)

```diff
-   10736: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       let Um = function(mm) {
-         let Hm = 0;
-         for (const {
-             cores: Um
-           }
-           of mm) Hm += Um;
-         return Hm
-       }(mm);
-       const dm = [],
-         xm = [...mm].sort(((mm, Hm) => Hm.startedAt - mm.startedAt));
-       for (const Am of xm) {
-         if (Um <= Hm) break;
-         dm.push(Am), Um -= Am.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L4-L528) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L4-L21)

```diff
-   39709: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       prefetchStoreOffers: () => Bm
-     });
-     var dm = Um(14),
-       xm = Um(5438),
-       Am = Um(2455),
-       Dm = Um(10765);
- 
-     function Bm(mm) {
-       let Hm = !1;
-       (0, Am.i)((() => {
-         (0, xm.p)();
-         (Hm || void 0 === mm ? "landingPage" === dm.d.get("gameState") : mm) && (0, Dm.c)()
-       })), Hm = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10753: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(2833),
+       gm = Qm(127),
+       Ym = Qm(2042),
+       cm = Qm(10707),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(2007),
+       Fm = Qm(8632),
+       bm = Qm(1934),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L25-L35` → after: `L532-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L532-L542) · [Before (L25-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L25-L35)

```diff
-       i: () => lm
-     });
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(2803),
-       Dm = Um(10725),
-       Bm = Um(10733),
-       Pm = Um(5438),
-       Lm = Um(1988),
-       Fm = Um(1385),
-       hm = Um(2829);
+       k: () => Dm
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(2798),
+       nm = Qm(10707),
+       gm = Qm(10712),
+       Ym = Qm(5615),
+       cm = Qm(1994),
+       Km = Qm(1397),
+       ym = Qm(2826);
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L546) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L39)

```diff
-       const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
+       const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L569) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L62)

```diff
-         const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
+         const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L70` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L577) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L70)

```diff
-           staleAt: this.now() + hm.e,
+           staleAt: this.now() + ym.c,
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L80` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L587) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/185.js#L80)

```diff
-     }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
```
