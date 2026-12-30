# Changed — Bundle Modifications Report (Part 010 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `10 / 85` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 37. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L471-L499` → after: `L1154-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1154-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1154-L1213) · [Before (L471-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L471-L499)

```diff
-       let {
-         game: Hm,
-         defer: Um = !1
-       } = mm;
-       const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
-           defer: Um
-         }),
-         km = void 0 !== am.blurhash;
-       return (0, hm.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
-           loaderType: "Secondary"
-         }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
-           className: xm()("SchematicImage", Fm.k, {
- ... (13 more removed lines; see GitHub link above)
+       Om = {
+         pack: mm.metaData.id === am.e ? null : mm
+       }
+     }
+ 
+     function gm(mm) {
+       return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
+     }
+   },
+   8682: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
+       e: () => nm,
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4-L54` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L4-L52) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L4-L54)

```diff
-   8708: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm,
-       f: () => hm,
-       g: () => am
-     });
-     var dm = Um(1544),
-       xm = (Um(8717), Um(1471)),
-       Am = Um(1319),
-       Dm = Um.n(Am),
-       Bm = Um(1822),
-       Pm = (Um(50), Um(7428)),
-       Lm = Um(1844),
-       Fm = Um(1361);
- 
-     function hm(mm) {
- ... (35 more removed lines; see GitHub link above)
+   10742: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       return mm.active.reduce(((mm, xm) => mm + xm.cores), xm)
+     }
+ 
+     function Xm(mm, xm, Qm) {
+       const Xm = xm - mm.freeCores;
+       if (Xm <= 0) return null;
+       const Om = am(mm, xm);
+       if (mm.ownedCores < xm) return {
+         shortBy: Xm,
+         kind: "ownTooFew",
+         owned: mm.ownedCores,
+         delegated: Om - xm,
+         upgradeTo: Om
+       };
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L57-L81` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L55-L56) · [Before (L57-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L57-L81)

```diff
-     function bm(mm) {
-       let {
-         checked: Hm,
-         setChecked: Um,
-         disabled: xm = !1,
-         ariaLabel: Am
-       } = mm;
-       return (0, Fm.jsx)(dm.d, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": xm || void 0,
-         onClick: mm => {
-           xm || Um(!Hm)
-         },
- ... (9 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       return xm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L85-L105` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L60) · [Before (L85-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L85-L105)

```diff
-       let {
-         checked: Hm,
-         setChecked: Um,
-         disabled: dm
-       } = mm;
-       return (0, Fm.jsx)("div", {
-         className: Dm()("SwitchContainer", {
-           SwitchContainerDisabled: dm
-         }),
-         "data-click-sound": dm ? void 0 : "on",
-         onClick: () => {
-           dm || Um(!Hm)
-         },
-         children: (0, Fm.jsx)(Pm.b, {
-           checked: Hm,
-           onChange: mm => {
- ... (5 more removed lines; see GitHub link above)
+       return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L110-L211` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L63-L67) · [Before (L110-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L110-L211)

```diff
-       d: () => Fm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(8729),
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(1361);
-     const Lm = [...Am.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Fm(mm) {
-       const {
-         disabled: Hm,
-         hideWrapper: Um
-       } = mm, {
-         t: dm
- ... (86 more removed lines; see GitHub link above)
+       d: () => Xm,
+       h: () => nm,
+       l: () => am,
+       m: () => Om
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L213-L215` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L69-L71) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L213-L215)

```diff
-   8753: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Lm
+   10702: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => lm
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L217` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L73) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L217)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L221` → after: `L75-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L75-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L75-L97) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L219-L221)

```diff
-       Am = Um(1471),
-       Dm = Um(1844),
-       Bm = Um(1361);
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(10719),
+       Km = Qm(10725),
+       ym = Qm(7912),
+       em = Qm(1469),
+       Fm = Qm(1835),
+       bm = Qm(1949),
+       Vm = Qm(10729),
+       Dm = Qm(1934),
+       um = Qm(7978),
+       Pm = Qm(1394),
+       tm = Qm(5737),
+       Jm = Qm(10734),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L225-L226` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L101-L103) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L225-L226)

```diff
-         textKey: Hm,
-         allowed: Um
+         noneSold: xm,
+         startOnCores: Qm,
+         loadingLevels: am
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L230-L350` → after: `L107-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L107-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L107-L137) · [Before (L230-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L230-L350)

```diff
-       } = (0, Am.I)();
-       return (0, Bm.jsxs)("li", {
-         className: xm()("PolicyListItem", Um ? "Allowed" : "NotAllowed"),
-         children: [(0, Bm.jsx)(Dm.d, {
-           name: Um ? "check" : "x"
-         }), (0, Bm.jsx)("span", {
-           children: dm(Hm)
-         })]
-       })
-     }
- 
-     function Lm(mm) {
-       let {
-         allowed: Hm,
-         notAllowed: Um
-       } = mm;
- ... (105 more removed lines; see GitHub link above)
+       } = (0, em.A)(), {
+         plans: Om,
+         loadFailed: nm,
+         retry: gm,
+         purchaseUnderWay: Ym,
+         subscribeHeld: Km,
+         notice: ym,
+         subscribePlan: Fm
+       } = (0, cm.b)(Sm.c);
+       return nm ? (0, rm.jsx)(Tm.f, {
+         retry: gm
+       }) : 0 === (null === Om || void 0 === Om ? void 0 : Om.length) ? xm : null === Om && 0 === am.length ? null === xm ? null : (0, rm.jsx)("div", {
+         className: "MemberCoresPageMessage",
+         children: (0, rm.jsx)(bm.c, {})
+       }) : (0, rm.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L352-L459` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L139-L142) · [Before (L352-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L352-L459)

```diff
-           exitButton: !0,
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           children: (0, bm.jsx)(Rm, {})
-         })]
-       })
-     }
-   },
-   8706: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Rm,
-       c: () => lm,
-       e: () => Nm
-     });
-     Um(50);
-     var dm = Um(1319),
- ... (92 more removed lines; see GitHub link above)
+           startOnCores: Qm,
+           onChoose: mm => {
+             Fm(mm, "memberCores")
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L467-L470` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L156-L159) · [Before (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L467-L470)

```diff
-         schematicData: dm,
-         updateSchematicData: xm,
-         publishFormEnabled: Fm,
-         formEnabled: am
+         management: xm,
+         renewalMoves: Qm,
+         ownedCores: am,
+         delegations: Xm
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L473-L623` → after: `L162-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L162-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L162-L184) · [Before (L473-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L473-L623)

```diff
-         t: lm
-       } = (0, hm.I)(), Nm = !Fm, sm = {
-         tpRequests: {
-           isEnabled: () => !dm.disableTpRequests,
-           Mq: mm => xm("disableTpRequests", !mm)
-         },
-         spawnProtection: {
-           isEnabled: () => !dm.disableSpawnProtection,
-           Mq: mm => xm("disableSpawnProtection", !mm)
-         },
-         spawnReset: {
-           isEnabled: () => !!dm.enableSpawnReset,
-           Mq: mm => xm("enableSpawnReset", mm)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!dm.enableSmpMarketplace,
- ... (135 more removed lines; see GitHub link above)
+         t: Om,
+         selectedLanguage: gm
+       } = (0, em.A)(), [Km, ym] = (0, nm.useState)(!1), {
+         plans: Fm,
+         loadFailed: bm,
+         retry: Vm
+       } = (0, cm.b)(Sm.c), {
+         subscription: Dm,
+         levels: um,
+         movingTo: Pm
+       } = Qm, {
+         busy: tm,
+         change: Jm
+       } = xm, Am = mm => (0, Nm.d)(gm.code, mm, Dm.info.currentPeriodEnd), Zm = null === Fm ? null : (0, Ym.f)(Fm, um), km = um.every((mm => mm < am)), om = Dm.actions.planChangedToday;
+       return (0, rm.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L625-L628` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L186-L196) · [Before (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L625-L628)

```diff
-               children: (0, km.jsx)(Pm.g, {
-                 checked: dm.hideLobbyCode,
-                 setChecked: mm => xm("hideLobbyCode", mm),
-                 disabled: Nm
+               analyticsClick: {
+                 id: "store.member_cores_renewal",
+                 value: "keep"
+               },
+               onClick: () => {
+                 Jm({
+                   changeAtRenewalTo: null
+                 })
+               },
+               children: Om("memberCores:keepPlan", {
+                 cores: (0, sm.L)(am)
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L632-L640` → after: `L200-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L200-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L200-L207) · [Before (L632-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L632-L640)

```diff
-         }), (0, km.jsx)(Rm, {
-           icon: "layer-group",
-           title: lm("worldBuilder:pluginsSection"),
-           disabled: !am,
-           children: (0, km.jsx)(bm.d, {
-             callbacks: sm,
-             disabled: Nm,
-             advancedMode: !0,
-             hideWrapper: !0
+         }), !Km && um.length > 0 && 0 !== (null === Zm || void 0 === Zm ? void 0 : Zm.length) && (0, rm.jsx)(Um.e, {
+           className: "MemberCoresRenewalLink",
+           disabled: tm || om,
+           onClick: () => {
+             ym(!0)
+           },
+           children: km ? Om("memberCores:moveDown") : Om("memberCores:changeAtRenewal", {
+             date: Am("memberCores:changeAtRenewal")
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L642-L814` → after: `L209-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L209-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L209-L215) · [Before (L642-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L642-L814)

```diff
-         })]
-       })
-     }
-   },
-   8701: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       h: () => IH,
-       b: () => lH,
-       e: () => RH,
-       j: () => NH
-     });
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(1946),
-       Dm = Um(2317),
-       Bm = Um(1471),
- ... (157 more removed lines; see GitHub link above)
+         }), Km && bm && (0, rm.jsx)(Tm.f, {
+           retry: Vm
+         }), Km && !bm && (0, rm.jsx)(Tm.d, {
+           plans: Zm,
+           loadingLevels: um,
+           actionLabel: () => Om("memberCores:moveOn", {
+             date: Am("memberCores:moveOn")
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L816-L876` → after: `L217-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L217-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L217-L222) · [Before (L816-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L816-L876)

```diff
-           children: [(0, Tm.jsx)("input", {
-             ...fm()
-           }), !Gm && Ym ? (0, Tm.jsxs)(Tm.Fragment, {
-             children: [(0, Tm.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, Tm.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, Tm.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "1:1"
-                 }), (0, Tm.jsx)("div", {
-                   className: "ThumbnailAspectFrame Square",
-                   children: (0, Tm.jsx)("img", {
-                     src: Ym,
-                     alt: "1:1 preview"
-                   })
- ... (45 more removed lines; see GitHub link above)
+           busy: tm,
+           notice: null,
+           closed: om,
+           analyticsClick: {
+             id: "store.member_cores_renewal",
+             value: "move"
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L878-L921` → after: `L224-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L224-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L224-L247) · [Before (L878-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L878-L921)

```diff
-           maxLength: hm.f
-         }), UH && (0, Tm.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: bm("thumbnail:nameRequired", {
-             min: hm.g,
-             max: hm.f
-           })
-         }), (0, Tm.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, Tm.jsx)(Km.b, {
-             checked: pm,
-             onChange: mm => {
-               Qm(mm.target.checked)
-             }
-           }), bm("thumbnail:setAsThumbnailOnceApproved")]
-         }), Sm && (0, Tm.jsx)("div", {
- ... (28 more removed lines; see GitHub link above)
+           quiet: !0,
+           startOnCores: Math.max(...um),
+           onChoose: mm => {
+             Jm({
+               changeAtRenewalTo: mm.pkg.productId
+             }, (() => async function(mm, xm, Qm, am, Xm) {
+               const Om = (0, sm.L)(mm.cores),
+                 nm = (0, sm.L)(xm),
+                 gm = Qm.length > 0,
+                 Ym = 1 === Qm.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
+                 cm = (0, fm.f)(((mm, xm) => (0, em.u)(am, mm, xm)), mm.pkg, "long");
+               return !0 === await hm.NotificationProvider.showPromptPopup({
+                 title: "memberCores:moveTitle",
+                 subtitle: gm ? Ym : "memberCores:moveKeeps",
+                 textOpts: {
+                   title: {
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L923-L924` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L249-L257) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L923-L924)

```diff
-                     key: "thumbnail:failedToUploadImage",
-                     reportCode: Um
+                     owned: nm,
+                     cores: Om,
+                     price: cm
+                   },
+                   confirmText: {
+                     cores: Om
+                   },
+                   cancelText: {
+                     cores: nm
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1024-L1160` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L260-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L260-L270) · [Before (L1024-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1024-L1160)

```diff
-                 onThumbnailReady: async (mm, Hm, Um) => {
-                   await Am(mm, Hm, Um), am(!0), pm.current = setTimeout(xm, Em)
-                 }
-               })]
-             }), (0, Tm.jsxs)("div", {
-               className: "ThumbnailUploadPolicy",
-               children: [(0, Tm.jsx)("h3", {
-                 className: "ThumbnailUploadPolicyTitle",
-                 children: Dm("thumbnail:uploadPolicy")
-               }), (0, Tm.jsx)(cm.e, {
-                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-                 notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-               }), (0, Tm.jsxs)("label", {
-                 className: Rm()("ThumbnailUploadCheckbox Policy", {
-                   ValidationError: Im && !km
-                 }),
- ... (121 more removed lines; see GitHub link above)
+                 confirmText: "memberCores:moveConfirm",
+                 confirmTooltip: "",
+                 cancelText: "memberCores:keepPlan",
+                 cancelTooltip: "",
+                 tone: gm ? "destructive" : "neutral",
+                 unlockPointerKey: "memberCoresRenewalMove"
+               }).getResult()
+             }(mm, am, (0, Gm.b)(Xm, mm.cores), gm.code, Dm.info.currentPeriodEnd))).then((mm => {
+               ym(mm)
+             }))
+           }
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1168-L1171` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L280) · [Before (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1168-L1171)

```diff
-         rejected: {
-           thumbnail: Um,
-           rejection: dm
-         }
+         whereToLook: Qm
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1175-L1210` → after: `L284-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L284-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L284-L297) · [Before (L1175-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1175-L1210)

```diff
-       } = (0, Bm.I)(), Am = null !== (Hm = (0, fm.c)(wm, dm.policyId)) && void 0 !== Hm ? Hm : wm["custom-game-bad-thumbnail"], Dm = new Date(dm.at).toLocaleDateString();
-       return (0, Tm.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, Tm.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== Um.preview && (0, Tm.jsx)("img", {
-             src: Um.preview,
-             alt: Um.name
-           }), null === Um.preview && (0, Tm.jsx)(Fm.d, {
-             name: "image-slash"
-           })]
-         }), (0, Tm.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, Tm.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: Um.name
- ... (20 more removed lines; see GitHub link above)
+       } = (0, em.A)(), Xm = null !== (xm = (0, Zm.g)()) && void 0 !== xm ? xm : [];
+       return 0 !== Xm.length || Qm ? (0, rm.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [0 === Xm.length && (0, rm.jsx)("div", {
+           className: "MemberCoresNote",
+           children: am("memberCores:emptyNote")
+         }), Xm.length > 0 && (0, rm.jsxs)(rm.Fragment, {
+           children: [(0, rm.jsx)("h2", {
+             className: "MemberCoresSectionTitle",
+             children: am("memberCores:storePitch")
+           }), (0, rm.jsx)(Jm.c, {
+             games: Xm,
+             layout: "page",
+             analyticsValue: "page_game"
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1213-L1226` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L300) · [Before (L1213-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1213-L1226)

```diff
-       })
-     }
-     var mH = Um(1478);
- 
-     function HH(mm) {
-       return null !== mm.preview ? mm.preview : mm.approved ? `${mH.clientSideServerUrls.s3Url}/${(0,lm.d)(mm.id)}` : null
-     }
- 
-     function UH(mm) {
-       return null !== mm.pendingKey ? {
-         pendingKey: mm.pendingKey
-       } : {
-         thumbnailId: mm.id
-       }
+       }) : null
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1229-L1236` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L303-L304) · [Before (L1229-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1229-L1236)

```diff
-     function dH(mm) {
-       var Hm, Um;
-       let {
-         schematicData: Dm,
-         updateSchematicData: Lm,
-         publishFormEnabled: hm,
-         onClose: bm
-       } = mm;
+     function lm() {
+       var mm, xm, Qm, am, Jm;
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1239-L1240` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L307) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1239-L1240)

```diff
-       } = (0, Bm.I)(), {
-         userContext: km,
+       } = (0, em.A)(), {
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1242-L1338` → after: `L309-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L309-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L309-L326) · [Before (L1242-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1242-L1338)

```diff
-       } = (0, sm.e)(), Mm = (0, Nm.b)(), [Km, Qm] = (0, dm.useState)([]), [qm, cm] = (0, dm.useState)([]), [Xm, tm] = (0, dm.useState)(!0), [jm, Zm] = (0, dm.useState)(!1), [Cm, nm] = (0, dm.useState)(null !== (Hm = Dm.customThumbnailId) && void 0 !== Hm ? Hm : null), [om, zm] =  … [truncated]
- 
-       function ym(mm, Hm) {
-         rm.current && (clearTimeout(rm.current), rm.current = null), zm(mm), null !== mm && Hm && (rm.current = setTimeout((() => {
-           zm(null), rm.current = null
-         }), 5e3))
-       }(0, dm.useEffect)((() => () => {
-         clearTimeout(Sm.current), clearTimeout(rm.current)
-       }), []);
-       const Em = (0, dm.useCallback)((() => {
-         tm(!0), Im.d.getOwnedThumbnails(km).then((mm => {
-           const Hm = [],
-             Um = [];
-           for (const dm of mm.thumbnails) dm.rejection ? Hm.push({
-             thumbnail: dm,
-             rejection: dm.rejection
- ... (81 more removed lines; see GitHub link above)
+       } = (0, Pm.d)(), {
+         data: sm,
+         failed: Gm
+       } = (0, gm.g)(), fm = (0, Km.f)(Ym.n, !0), hm = (0, cm.h)(fm), Um = (0, cm.f)(fm), Nm = (0, Bm.e)(), wm = (0, um.h)(null !== (mm = null === Nm || void 0 === Nm ? void 0 : Nm.gamePath) && void 0 !== mm ? mm : null), [lm, Mm] = (0, nm.useState)(!1), im = null !== (xm = null = … [truncated]
+         className: "MemberCoresPageMessage",
+         children: (0, rm.jsx)("div", {
+           className: "MemberCoresPageMessageText",
+           children: Sm("memberCores:noCores")
+         })
+       });
+       return (0, rm.jsxs)("div", {
+         className: Xm()("MemberCoresPage", (0, Om.o)()),
+         children: [(0, rm.jsx)("div", {
+           className: "MemberCoresPageBackground",
+           children: (0, rm.jsx)("div", {
+             className: "MemberCoresPageBackgroundTexture",
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1340-L1357` → after: `L328-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L328-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L328-L375) · [Before (L1340-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1340-L1357)

```diff
-           }), (0, Tm.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, Tm.jsxs)(Wm.d, {
-               level: 3,
-               surface: "raised",
-               className: Rm()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === Cm
-               }),
-               "data-click-sound": "on",
-               onClick: () => wm(null),
-               children: [(0, Tm.jsx)(pm.c, {
-                 game: {
-                   schematicId: Dm.schematicId,
-                   imageBlurhash: Dm.imageBlurhash
-                 }
-               }), (0, Tm.jsx)("div", {
- ... (2 more removed lines; see GitHub link above)
+           })
+         }), (0, rm.jsx)("div", {
+           className: "MemberCoresPageHeader",
+           children: (0, rm.jsx)(Dm.e, {
+             padBack: !0,
+             onClick: wm,
+             children: (0, Bm.d)()
+           })
+         }), (0, rm.jsxs)("div", {
+           className: "MemberCoresPageBody",
+           children: [(0, rm.jsx)("h1", {
+             className: "MemberCoresPageTitle FullyFancyText",
+             children: Sm("memberCores:title")
+           }), Lm && (0, rm.jsx)("div", {
+             className: "MemberCoresPageMessage",
+             children: (0, rm.jsx)(bm.c, {})
+ ... (32 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1359-L1371` → after: `L377-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L377-L383) · [Before (L1359-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1359-L1371)

```diff
-             }), Xm && (0, Tm.jsx)(Pm.e, {}), Km.map((mm => {
-               var Hm;
-               const Um = HH(mm);
-               return (0, Tm.jsxs)(Wm.d, {
-                 level: 3,
-                 surface: "raised",
-                 className: Rm()("ThumbnailGridItem", {
-                   ThumbnailGridItemSelected: mm.approved && Cm === mm.id,
-                   ThumbnailGridItemPending: !mm.approved
-                 }),
-                 "data-click-sound": mm.approved ? "on" : void 0,
-                 onClick: () => {
-                   mm.approved && wm(mm.id)
+             }), Rm && (0, rm.jsxs)("div", {
+               className: "MemberCoresReturn",
+               children: [(0, rm.jsx)(Dm.l, {
+                 className: "MemberCoresButton MemberCoresReturnToJoin",
+                 analyticsClick: {
+                   id: "creator_purchase.back_to_join",
+                   value: Nm.sku
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1373-L1451` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L385-L387) · [Before (L1373-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1373-L1451)

```diff
-                 children: [null !== Um && (0, Tm.jsx)("img", {
-                   src: Um,
-                   alt: mm.name
-                 }), (0, Tm.jsx)(Am.N, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: Hm => async function(mm, Hm) {
-                     mm.stopPropagation();
-                     const Um = await xm.NotificationProvider.showCustomPopup({
-                         body: mm => (0, Tm.jsx)(Om, {
-                           imageUrl: HH(Hm),
-                           thumbnailName: Hm.name,
-                           onClose: Hm => {
-                             Hm && (gm.current = !0), mm()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
- ... (63 more removed lines; see GitHub link above)
+                 onClick: wm,
+                 children: Sm("memberCores:backToGame", {
+                   game: Nm.gameName
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1457-L1458` → after: `L390-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L390-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L390-L416) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1457-L1458)

```diff
-                 className: "ThumbnailGridItemLabel",
-                 children: am("thumbnail:uploadThumbnail")
+                 className: "MemberCoresNote",
+                 children: Sm("memberCores:joinOnReturn", {
+                   membership: Nm.membership
+                 })
+               })]
+             }), null !== Um && (0, rm.jsx)(Im, {
+               management: fm,
+               renewalMoves: Um,
+               ownedCores: sm.ownedCores,
+               delegations: im
+             }), im.length > 0 && (0, rm.jsxs)("section", {
+               className: "MemberCoresSection",
+               children: [(0, rm.jsx)("h2", {
+                 className: "MemberCoresSectionTitle",
+                 children: Sm("memberCores:memberships")
+               }), zm && (0, rm.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1759` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L434) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1759)

```diff
-   8737: (mm, Hm, Um) => {
+   10770: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1763-L1947` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L438) · [Before (L1763-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1763-L1947)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1844),
-       Pm = Um(1946),
-       Lm = Um(1822),
-       Fm = Um(1957),
-       hm = Um(8743),
-       bm = Um(1820),
-       am = Um(8760),
-       km = Um(1361);
- 
-     function Rm(mm) {
-       let {
-         editor: Hm,
- ... (169 more removed lines; see GitHub link above)
+     var am = Qm(1469);
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1949-L2045` → after: `L440-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L440-L442) · [Before (L1949-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L1949-L2045)

```diff
-     function Lm() {
-       const {
-         t: mm,
-         selectedLanguage: Hm
-       } = (0, Am.I)();
-       return Um => {
-         const dm = "worldBuilder:publishSuspended";
-         return mm(dm, {
-           date: (0, Am.h)(Hm.code, dm, Um, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
-       }
-     }
- ... (81 more removed lines; see GitHub link above)
+     function Xm(mm, xm, Qm) {
+       const Xm = (0, am.n)(mm, xm),
+         Om = Qm.map((mm => {
```

#### 33. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2047` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L444-L445) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2047)

```diff
-             customTexturePackKey: dm
+             membershipName: xm,
+             game: Qm
```

#### 34. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2049-L2113` → after: `L447-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L447-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L447-L454) · [Before (L2049-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2049-L2113)

```diff
-           jm("Success"), rm("customTexturePackKey", dm), zm.current = Um, Jm.current = void 0, Cm(void 0), !mm || cm.gamePublished || sm || km.h.showGamePublished(cm.name, ym()), setTimeout((() => {
-             rm("gamePublished", mm), jm("Enter")
-           }), 1e3)
-         })).catch((mm => {
-           if (mm instanceof Dm.b && mm.errorMessageForUser === Bm.J && void 0 === Hm) return jm("Enter"), void om(!0);
-           var Um;
-           (console.error("Failed to save schematic:", mm), jm("Error"), mm instanceof Dm.b && mm.errorMessageForUser) && am.NotificationProvider.showAlertPopup({
-             title: "worldBuilder:changesNotSaved",
-             subtitle: mm.errorMessageForUser,
-             textOpts: {
-               subtitle: null !== (Um = mm.errorMessageTranslationParams) && void 0 !== Um ? Um : void 0
-             },
-             confirmText: "general:ok"
-           });
-           setTimeout((() => {
-             jm("Enter")
- ... (49 more removed lines; see GitHub link above)
+           return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
+             membership: xm,
+             game: Qm.name
+           })
+         }));
+       return new Intl.ListFormat(Xm, {
+         type: "conjunction"
+       }).format(Om)
```

#### 35. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2116` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L457) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2116)

```diff
-   8749: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 36. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L459) · [Before (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2118)

```diff
-       b: () => Pm
+       c: () => em
```

#### 37. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2120-L2121` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L461) · [Before (L2120-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2120-L2121)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(1349),
```

#### 38. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2123-L2124` → after: `L463-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L463-L469) · [Before (L2123-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2123-L2124)

```diff
-       Dm = Um(2333),
-       Bm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 39. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2128-L2131` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L473-L474) · [Before (L2128-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2128-L2131)

```diff
-         children: Hm,
-         className: Um,
-         padDefaultFocus: xm = !1,
-         onScrolledToEnd: Pm
+         game: xm,
+         defer: Qm = !1
```

#### 40. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2133-L2142` → after: `L476-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L476-L479) · [Before (L2133-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2133-L2142)

```diff
-       const Lm = (0, dm.useRef)(null),
-         {
-           after: Fm
-         } = (0, Dm.l)(Lm, "y");
-       return (0, dm.useEffect)((() => {
-         Fm || null === Pm || void 0 === Pm || Pm()
-       }), [Fm, Pm]), (0, Bm.jsx)("div", {
-         ref: Lm,
-         className: Am()("ScrollToEndText", Um, {
-           ScrollToEndTextMoreBelow: Fm
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
+           defer: Qm
```

#### 41. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2144-L2148` → after: `L481-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L481-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L481-L499) · [Before (L2144-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2144-L2148)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-click-sound": "off",
-         "data-pad-default-focus": xm || void 0,
-         children: Hm
+         bm = void 0 !== Fm.blurhash;
+       return (0, ym.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
+           loaderType: "Secondary"
+         }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
+           className: Xm()("SchematicImage", Km.j, {
+             SchematicImageFadeIn: Fm.fadeIn && !bm
+           }),
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
+             image: Fm
+           })
+         }), Fm.failed && (0, ym.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, ym.jsx)(Om.d, {
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2151-L2152` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/148.js#L502) · [Before (L2151-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/148.js#L2151-L2152)

```diff
-   },
-   8717: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149, 150];
+ export const ids = [149];
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L4)

```diff
-   39694: (mm, Hm, Um) => {
+   8670: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L6)

```diff
-       b: () => Pm
+       b: () => em,
+       c: () => ym,
+       d: () => Fm
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L10-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(1523),
+       Xm = (Qm(8673), Qm(1469)),
+       Om = Qm(1349),
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L14-L17) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L10-L12)

```diff
-       Am = Um(50),
-       Dm = Um(2333),
-       Bm = Um(1361);
+       gm = Qm(1809),
+       Ym = (Qm(54), Qm(7469)),
+       cm = Qm(1835),
+       Km = Qm(1375);
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L21-L26) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L16-L17)

```diff
-         locked: Hm,
-         children: Um
+         children: xm,
+         label: Qm,
+         className: Om,
+         circleInfoText: Ym,
+         disabled: ym,
+         onLabelClick: em
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L28-L34) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L19-L25)

```diff
-       const dm = (0, Am.useRef)(null),
-         Pm = (0, Dm.l)(dm, "y");
-       return (0, Bm.jsx)("div", {
-         ref: dm,
-         className: xm()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Pm.before,
-           CreateCustomLobbyBodyMoreBelow: Pm.after
+       const {
+         t: Fm
+       } = (0, Xm.A)(), bm = (0, Km.jsxs)(am.e, {
+         level: 2,
+         surface: "panel",
+         className: nm()("Label", {
+           ClickableLabel: void 0 !== em
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L28` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L36-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L36-L53) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L27-L28)

```diff
-         "data-pad-ignore": Hm || void 0,
-         children: Um
+         "data-click-sound": void 0 === em || ym ? void 0 : "on",
+         onClick: em,
+         children: [Fm(Qm), Ym && (0, Km.jsx)(cm.d, {
+           name: "circle-info"
+         })]
+       });
+       return (0, Km.jsxs)("div", {
+         className: nm()("LabeledInput", {
+           [Om]: Om,
+           DisabledLabelInput: ym
+         }),
+         children: [Ym && (0, Km.jsx)(gm.g, {
+           tooltipInner: (0, Km.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: Fm(Ym)
+           }),
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L51-L63` → after: `L58-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L58-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L58-L80) · [Before (L51-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L51-L63)

```diff
-       const Hm = {
-         closed: !1
-       };
-       Bm.NotificationProvider.showCustomPopup({
-         body: Um => (0, km.jsx)(lm, {
-           flow: Hm,
-           close: Um,
-           ...mm
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           Hm.closed = !0
-         }
+       let {
+         checked: xm,
+         setChecked: Qm,
+         disabled: Xm = !1,
+         ariaLabel: Om
+       } = mm;
+       return (0, Km.jsx)(am.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": Xm || void 0,
+         onClick: mm => {
+           Xm || Qm(!xm)
+         },
+         children: (0, Km.jsx)(Ym.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L69-L74` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L86-L88) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L69-L74)

```diff
-         flow: Hm,
-         close: Um,
-         onCreating: Bm,
-         onCreated: Rm,
-         onFailedClosed: lm,
-         join: Im
+         checked: xm,
+         setChecked: Qm,
+         disabled: am
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L76-L147` → after: `L90-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L90-L104) · [Before (L76-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L76-L147)

```diff
-       const {
-         t: Nm
-       } = (0, Dm.I)(), [sm, pm] = (0, xm.useState)(dm.v), [Mm, Km] = (0, xm.useState)(!1), [Qm, qm] = (0, xm.useState)(""), cm = (0, bm.b)(), Xm = mm => ({
-         isEnabled: () => sm.plugins[mm],
-         Mq: Hm => {
-           pm({
-             ...sm,
-             plugins: {
-               ...sm.plugins,
-               [mm]: Hm
-             }
-           })
-         }
-       });
-       return (0, km.jsxs)("div", {
-         className: "CreateCustomLobby",
- ... (56 more removed lines; see GitHub link above)
+       return (0, Km.jsx)("div", {
+         className: nm()("SwitchContainer", {
+           SwitchContainerDisabled: am
+         }),
+         "data-click-sound": am ? void 0 : "on",
+         onClick: () => {
+           am || Qm(!xm)
+         },
+         children: (0, Km.jsx)(Ym.c, {
+           checked: xm,
+           onChange: mm => {
+             Qm(mm.target.checked)
+           },
+           disabled: !!am
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L151` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L108) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L151)

```diff
-   8726: (mm, Hm, Um) => {
+   8677: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L153` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L110) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L153)

```diff
-       d: () => Fm
+       e: () => Km
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L155` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L112) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L155)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L157-L161` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L114-L118) · [Before (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L157-L161)

```diff
-       Am = Um(8729),
-       Dm = Um(1471),
-       Bm = Um(1544),
-       Pm = Um(1361);
-     const Lm = [...Am.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       Om = Qm(8682),
+       nm = Qm(1469),
+       gm = Qm(1523),
+       Ym = Qm(1375);
+     const cm = [...Om.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L169` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L126) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L169)

```diff
-       } = (0, Dm.I)(), xm = (mm.advancedMode ? Lm.map((Hm => [Hm, mm.callbacks[Hm]])) : Am.k.map((Hm => [Hm, mm.callbacks[Hm]]))).map((mm => {
+       } = (0, nm.A)(), Xm = (mm.advancedMode ? cm.map((xm => [xm, mm.callbacks[xm]])) : Om.m.map((xm => [xm, mm.callbacks[xm]]))).map((mm => {
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L185` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L142) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L185)

```diff
-         }), (0, Pm.jsx)(Bm.d, {
+         }), (0, Ym.jsx)(gm.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L198` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L155) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L198)

```diff
-           Mq: dm
+           kS: am
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L204-L205` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L161-L162) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L204-L205)

```diff
-       } = (0, Dm.I)(), Fm = Um();
-       return (0, Pm.jsxs)(Bm.d, {
+       } = (0, nm.A)(), Km = Qm();
+       return (0, Ym.jsxs)(gm.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L219` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L176) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L219)

```diff
-             src: `/textures/games/classic/customGames/${Hm}.png`,
+             src: `/textures/games/classic/customGames/${xm}.png`,
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L256` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L213) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L256)

```diff
-   39690: (mm, Hm, Um) => {
+   8698: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L258-L259` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L215) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L258-L259)

```diff
-       c: () => Fm,
-       d: () => hm
+       e: () => cm
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L261-L262` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L217) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L261-L262)

```diff
-     var dm = Um(1544),
-       xm = (Um(50), Um(1319)),
+     var am = Qm(1349),
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L264-L267` → after: `L219-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L219-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L219-L288) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L264-L267)

```diff
-       Dm = Um(8729),
-       Bm = Um(483),
-       Pm = Um(1471),
-       Lm = Um(1361);
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(1375);
+ 
+     function Ym(mm) {
+       let {
+         textKey: xm,
+         allowed: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, gm.jsxs)("li", {
+         className: Xm()("PolicyListItem", Qm ? "Allowed" : "NotAllowed"),
+         children: [(0, gm.jsx)(nm.d, {
+           name: Qm ? "check" : "x"
+ ... (54 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L271-L274` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L292) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L271-L274)

```diff
-         value: Hm,
-         onChange: Um,
-         showAll: xm,
-         disabled: Fm = !1
+         onAnswer: xm
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L278` → after: `L338-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L338-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L338-L421) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L278)

```diff
-       } = (0, Pm.I)();
+       } = (0, Om.A)(), [xm, Qm] = (0, am.useState)(!1);
+       return (0, em.jsxs)(em.Fragment, {
+         children: [(0, em.jsxs)(cm._, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             Qm(!0)
+           },
+           children: [(0, em.jsx)(gm.d, {
+             name: "shield-halved"
+           }), " ", mm("worldBuilder:publishingPolicy")]
+         }), xm && (0, em.jsx)(Ym.i, {
+           close: () => {
+             Qm(!1)
+           },
+           exitButton: !0,
+           className: "PublishingPolicyPopup",
+ ... (68 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L280-L281` → after: `L423-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L423-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L423-L446) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L280-L281)

```diff
-         className: Am()("BloxdForm GamemodeForm", {
-           BasicOptions: !xm
+         className: "ManageStackedField",
+         children: [void 0 !== xm && (0, bm.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: xm
+         }), Xm, am && (0, bm.jsx)("div", {
+           className: "ManageStackedFieldProblem",
+           children: am
+         }), !am && Qm && (0, bm.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: Qm
+         })]
+       })
+     }
+ 
+     function um(mm) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L283-L293` → after: `L448-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L448-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L448-L637) · [Before (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L283-L293)

```diff
-         children: [(0, Lm.jsx)("div", {
-           className: "SectionTitle",
-           children: hm("classic:defaultGamemode")
-         }), (0, Lm.jsx)(dm.d, {
-           level: 2,
-           className: "SectionBody",
-           children: Dm.D.map((mm => xm || (0, Dm.x)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("WorldGamemode", {
-               Selected: Hm === mm
-             }),
+         children: [(0, bm.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, bm.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: xm
+           }), (0, bm.jsx)("div", {
+             className: "ManageFieldCaption",
+             children: Qm
+           })]
+         }), (0, bm.jsx)("div", {
+           className: "ManageFieldControl",
+           children: Om
+         })]
+       })
+     }
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L295-L302` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L639-L641) · [Before (L295-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L295-L302)

```diff
-             onClick: () => {
-               Um(mm)
-             },
-             style: {
-               "--background-image": `url(${Bm.D[mm]})`
-             },
-             children: Bm.A[mm]
-           }, mm) : null))
+             advancedMode: !0,
+             hideWrapper: !0
+           })
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L309-L314` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L749-L752) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L309-L314)

```diff
-         mapTypes: Hm,
-         value: Um,
-         onChange: xm,
-         showAll: Fm,
-         disabled: hm = !1,
-         children: bm
+         schematicId: Qm,
+         hasReadUploadPolicy: Xm,
+         onPolicyValidationError: Ym,
+         onThumbnailReady: cm
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L318` → after: `L756-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L756-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L756-L806) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L318)

```diff
-       } = (0, Pm.I)();
+       } = (0, gm.A)(), [Fm, bm] = (0, am.useState)(null), [Dm, um] = (0, am.useState)(""), [Pm, tm] = (0, am.useState)(""), [Jm, km] = (0, am.useState)(!0), [om, Sm] = (0, am.useState)(!1), Tm = (0, am.useRef)(!1), [Gm, Em] = (0, am.useState)(null), [Bm, pm] = (0, am.useState)(!1 … [truncated]
+         getRootProps: qm,
+         getInputProps: zm,
+         isDragActive: Lm
+       } = (0, Am.c)({
+         accept: {
+           "image/*": fm
+         },
+         multiple: !1,
+         onDropRejected: mm => {
+           mm.some((mm => mm.errors.some((mm => "file-invalid-type" === mm.code)))) && (jm(""), Em(em("feedback:fileTypeImages")))
+         },
+         onDrop: async mm => {
+           if (0 === mm.length) return;
+           const xm = mm[0],
+             Qm = jm(xm.name);
+ ... (35 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L320-L322` → after: `L808-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L808-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L808-L1150) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L320-L322)

```diff
-         className: Am()("BloxdForm MapTypeForm", {
-           BasicOptions: !Fm
-         }),
+         className: "ThumbnailUploadContainer",
+         children: [(0, Im.jsxs)("div", {
+           ...qm({
+             className: Vm()("ThumbnailUploadDropzone", {
+               ActiveDrag: Lm,
+               ValidationError: xx
+             })
+           }),
+           children: [(0, Im.jsx)("input", {
+             ...zm()
+           }), !Lm && Rm ? (0, Im.jsxs)(Im.Fragment, {
+             children: [(0, Im.jsxs)("div", {
+               className: "ThumbnailAspectPreviews",
+               children: [(0, Im.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, Im.jsx)("div", {
+ ... (327 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L325-L326` → after: `L1314-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1314-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1314-L1318) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L325-L326)

```diff
-           children: am("customLobby:mapType")
-         }), (0, Lm.jsx)(dm.d, {
+           children: [Fm("thumbnail:gameThumbnail"), hm && (0, Im.jsx)("span", {
+             className: Vm()("ThumbnailActionMsg", `ThumbnailActionMsg--${hm.type}`),
+             children: hm.text
+           })]
+         }), (0, Im.jsxs)(jm.e, {
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L329-L332` → after: `L1321-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1321-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1321-L1505) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L329-L332)

```diff
-           children: Hm.map((mm => Fm || (0, Dm.A)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("MapType", {
-               Selected: Um === mm
+           children: [om.length > 0 && (0, Im.jsx)(Rm, {
+             rejectedThumbnails: om,
+             isAcknowledging: dm,
+             onAcknowledge: async function() {
+               sm(!0);
+               const mm = await Promise.allSettled(om.map((mm => {
+                 let {
+                   thumbnail: xm
+                 } = mm;
+                 return um.b.deleteSchematicThumbnail(bm, Qx(xm))
+               })));
+               if (!Am.current) return;
+               sm(!1);
+               const xm = mm.filter((mm => "rejected" === mm.status));
+               xm.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", xm), Mm({
+                 text: Fm("thumbnail:failedToHideRejections"),
+ ... (169 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L334` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1507) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L334)

```diff
-             disabled: hm,
+             "data-click-sound": Dm ? "on" : void 0,
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L336` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1509) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L336)

```diff
-               xm(mm)
+               Dm && (cm(null), Qm(null), ym(null))
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L338-L339` → after: `L1511-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1511-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1511-L1808) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L338-L339)

```diff
-             style: {
-               "--background-image": `url(${Bm.m[mm]})`
+             children: (0, Im.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(Xx.r).map((mm => (0, Im.jsx)(nx.f, {
+             id: mm,
+             isSelected: mm === Ym,
+             setSelected: tm,
+             disabled: !Dm
+           }, mm)))]
+         }), Ym === Xx.r.CUSTOM && (0, Im.jsx)(gx.c, {
+           folderName: Km,
+           onTexturePackUpdated: tm,
+           disabled: !Dm,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (282 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L341-L343` → after: `L1810-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1810-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1810-L1853) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L341-L343)

```diff
-             children: Bm.l[mm]
-           }, mm) : null))
-         }), bm]
+             disabled: Jm || null !== Xm || null !== tm,
+             children: [(0, bm.jsx)(gm.d, {
+               name: "rocket-launch"
+             }), " ", Vm("worldBuilder:publishAsGame"), " ", (0, bm.jsx)(gm.d, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === Dm.gamePublished && (0, bm.jsxs)(bm.Fragment, {
+           children: [(0, bm.jsx)(cm.g, {
+             tooltipInner: (0, bm.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: Vm("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, bm.jsxs)(Ym.T, {
+               onClick: xm.unpublishSchematic,
+               disabled: Jm,
+ ... (28 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L347` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1857) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L347)

```diff
-   8729: (mm, Hm, Um) => {
+   8734: (mm, xm, Qm) => {
```

#### 40. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L355-L361` → after: `L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1860) · [Before (L355-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L355-L361)

```diff
-       i: () => hm,
-       k: () => bm,
-       m: () => lm,
-       q: () => Pm,
-       s: () => dm,
-       v: () => am,
-       x: () => km
+       h: () => Om
```

#### 41. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L363-L388` → after: `L1862-L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1862-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1862-L1875) · [Before (L363-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L363-L388)

```diff
-     const dm = ["public", "unlisted", "private"],
-       xm = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       Am = 20,
-       Dm = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Pm = ["default", "customSchematic"],
-       Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(1485),
+       Xm = Qm(1994);
+     async function Om(mm, xm) {
+       try {
+         return await Xm.b.getGame(mm, xm, !0)
+       } catch (Qm) {
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
+       }
+     }
+     async function nm(mm) {
+       const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
+         headers: {
+           Accept: "application/json"
```

#### 42. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L390` → after: `L1877-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1877-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L1877-L2010) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L390)

```diff
-       };
+       });
+       if (404 === xm.status || 403 === xm.status) return null;
+       if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
+       return await xm.json()
+     }
+   },
+   8702: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       f: () => Ym,
+       g: () => cm
+     });
+     var am = Qm(54),
+       Xm = Qm(1994),
+       Om = Qm(1469),
+       nm = Qm(1394);
+ ... (118 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L393` → after: `L2013-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2013-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L2013-L2113) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L393)

```diff
-       return Fm.includes(mm)
+       var xm, Qm;
+       let {
+         onNavigateAway: tm,
+         inSourceWorld: Jm = !1,
+         canManage: Am = !0,
+         presetGameCategory: Zm = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: km
+       } = (0, Vm.d)(), om = (0, Dm.useNavigatePreserveSearch)(), [Sm, Tm] = (0, am.useState)({
+         ...mm,
+         gameCategory: null !== Zm && void 0 !== Zm ? Zm : mm.gameCategory
+       }), [rm, dm] = (0, am.useState)("Enter"), [sm, Gm] = (0, am.useState)(void 0), [fm, hm] = (0, am.useState)(!1), Um = (0, am.useRef)(Pm(mm, mm.gamePublished)), Nm = (0, am.useRef)(void 0), wm = "Enter" === rm, Im = null !== (xm = null === (Qm = (0, um.d)(Am).eligibility) ||  … [truncated]
+ 
+       function pm(mm, xm) {
+         Tm((Qm => ({
+ ... (85 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L397` → after: `L2127-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2127-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L2127-L2149) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L397)

```diff
-       return hm.includes(mm)
+       let {
+         children: xm,
+         className: Qm,
+         padDefaultFocus: Xm = !1,
+         onScrolledToEnd: Ym
+       } = mm;
+       const cm = (0, am.useRef)(null),
+         {
+           after: Km
+         } = (0, nm.i)(cm, "y");
+       return (0, am.useEffect)((() => {
+         Km || null === Ym || void 0 === Ym || Ym()
+       }), [Km, Ym]), (0, gm.jsx)("div", {
+         ref: cm,
+         className: Om()("ScrollToEndText", Qm, {
+           ScrollToEndTextMoreBelow: Km
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L401-L402` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/149.js#L2152) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/149.js#L401-L402)

```diff
-   8717: () => {},
-   39679: () => {}
+   8673: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150];
+ export const ids = [150, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   8729: (mm, Hm, Um) => {
+   39381: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L6-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L6-L348) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L6)

```diff
-       A: () => Rm,
+       c: () => Ym
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(2325),
+       gm = Qm(1375);
+ 
+     function Ym(mm) {
+       let {
+         locked: xm,
+         children: Qm
+       } = mm;
+       const am = (0, Om.useRef)(null),
+         Ym = (0, nm.i)(am, "y");
+       return (0, gm.jsx)("div", {
+ ... (327 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L10` → after: `L350-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L350-L352) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L8-L10)

```diff
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L12-L13` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L354-L355) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L12-L13)

```diff
-       i: () => hm,
-       k: () => bm,
+       f: () => Xm,
+       j: () => ym,
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L17-L18` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L359-L361) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L17-L18)

```diff
-       v: () => am,
-       x: () => km
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L57` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/150.js#L400-L402) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/150.js#L57)

```diff
-   }
+   },
+   8673: () => {},
+   39370: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [150, 151];
+ export const ids = [151];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L622` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/151.js#L4-L622)

```diff
-   13818: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => uH
-     });
-     var dm = Um(2008),
-       xm = Um(14),
-       Am = Um(7865),
-       Dm = Um(50),
-       Bm = Um(1934);
-     var Pm = Um(2704),
-       Lm = Um(1997),
-       Fm = Um(1814),
-       hm = Um(1471),
-       bm = Um(13820),
-       am = Um(13827),
-       km = Um(13836),
- ... (603 more removed lines; see GitHub link above)
+   8682: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L625-L794` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/151.js#L11) · [Before (L625-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/151.js#L625-L794)

```diff
-       i: () => Im
-     });
-     var dm = Um(454),
-       xm = Um(911),
-       Am = Um(144),
-       Dm = Um(1299),
-       Bm = Um(780),
-       Pm = Um(2704),
-       Lm = Um(3255),
-       Fm = Um(1988),
-       hm = Um(1814),
-       bm = Um(1385),
-       am = Um(13827),
-       km = Um(1997),
-       Rm = Um(2028);
- 
- ... (154 more removed lines; see GitHub link above)
+       f: () => Xm,
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1109-L1110` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/151.js#L16-L18) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/151.js#L1109-L1110)

```diff
-       v: () => am,
-       x: () => km
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [150, 152];
+ export const ids = [151, 152];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L3644` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L4-L6) · [Before (L4-L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4-L3644)

```diff
-   13827: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       d: () => Pm,
-       h: () => Dm,
-       j: () => Fm,
-       l: () => hm,
-       m: () => am,
-       q: () => bm
-     });
-     var dm = Um(911),
-       xm = Um(8729);
- 
-     function Am(mm) {
-       return Dm(mm) === dm.d.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3625 more removed lines; see GitHub link above)
+   13710: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3646-L3655` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L8-L32) · [Before (L3646-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3646-L3655)

```diff
-     var dm = Um(6447),
-       xm = Um(6449),
-       Am = Um(2400),
-       Dm = Um(17),
-       Bm = Um(7319),
-       Pm = Um(6359),
-       Lm = Um(936),
-       Fm = Um(25),
-       hm = (Um(6413), Um(6425));
-     const bm = "lowFullModelDraw";
+     var am = Qm(2014),
+       Xm = Qm(16),
+       Om = Qm(7869),
+       nm = Qm(54),
+       gm = Qm(1920);
+     var Ym = Qm(2695),
+       cm = Qm(2007),
+       Km = Qm(1805),
+       ym = Qm(1469),
+       em = Qm(13719),
+       Fm = Qm(13721),
+       bm = Qm(13725),
+       Vm = Qm(3216),
+       Dm = Qm(433),
+       um = Qm(1397),
+       Pm = Qm(1460),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3658-L3672` → after: `L35-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L35-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L35-L65) · [Before (L3658-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3658-L3672)

```diff
-       const mm = (0, Lm.x)(),
-         Hm = null === mm ? void 0 : function(mm) {
-           return "adreno_6" === mm ? (0, hm.e)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
-         }(mm);
-       return void 0 !== Hm && function() {
-         const mm = Fm.f.getItem(bm);
-         if ("number" === typeof mm && mm >= 0 && mm < 1) return mm;
-         const Hm = Math.random();
-         return Fm.f.setItem(bm, Hm), Hm
-       }() >= Hm
-     }
-     var km = Um(8576),
-       Rm = Um(42755),
-       lm = Um(42758),
-       Im = Um(11086);
+       (0, Tm.g)();
+       const mm = () => {
+           setTimeout(Tm.u, 0)
+         },
+         xm = xm => {
+           (function(mm) {
+             return !/^F\d+$/.test(mm.key) && (0, rm.e)(mm)
+           })(xm) && mm()
+         };
+       return window.addEventListener("click", mm), window.addEventListener("keydown", xm), () => {
+         window.removeEventListener("click", mm), window.removeEventListener("keydown", xm)
+       }
+     }
+     var sm = Qm(7087),
+       Gm = Qm(7647),
+       fm = Qm(7460),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3674-L3690` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L67-L70) · [Before (L3674-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3674-L3690)

```diff
-     function Nm(mm, Hm) {
-       const Um = lm.o[Hm.policy];
-       if (void 0 !== Hm.builtIn) return mm.setShaderPackPreset((0, dm.f)(Hm.builtIn, Hm.plantless), Um);
-       const xm = (0, Im.b)(Hm.variants);
-       return mm.setShaderPack(xm.variantFlags, xm.hooks, xm.moduleCodes, (0, lm.L)(Hm.layers), Um, Hm.keepCircleShadows)
-     }
-     var sm = Um(42764);
-     const pm = 0,
-       Mm = 1,
-       Km = 2,
-       Qm = 3,
-       qm = 4,
-       cm = "shaderPack:failedToCompile";
-     class Xm extends Error {
-       constructor(mm) {
-         super(`the shader pack can't run in this game: ${mm}`), this.messageKey = mm, this.name = "ShaderPackJoinError"
- ... (1 more removed lines; see GitHub link above)
+     function Lm() {
+       (0, nm.useEffect)((() => {
+         qm.h.skipPlayWait()
+       }), [])
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3696-L3797` → after: `L74-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L74-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L74-L100) · [Before (L3696-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3696-L3797)

```diff
-       var Hm;
-       return null !== (Hm = mm.harnessPolicy) && void 0 !== Hm ? Hm : jm
-     }
-     class Cm {
-       constructor(mm) {
-         this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = jm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, Zm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
-       }
-       async join(mm) {
-         this.leave();
-         const Hm = this.game,
-           [Um, Am] = await Promise.all([this.pagePack, this.policyOf(mm)]);
-         if (Hm !== this.game || "none" === Um.status || tm) return null;
-         const Dm = "active" === Um.status ? (0, dm.q)(Um.pack, Am) : (0, xm.t)(Um.variants, Am);
-         if (Dm && "active" === Um.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (86 more removed lines; see GitHub link above)
+       let {
+         onApply: xm,
+         onSkip: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, ym.A)();
+       return Lm(), (0, zm.jsx)(Wm.j, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, zm.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [am("customTexturePack:downloadPrompt"), (0, zm.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: am("customTexturePack:authorWarning")
+           }), (0, zm.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3799-L3861` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L102) · [Before (L3799-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3799-L3861)

```diff
-       }
-       dropToClassic() {
-         if (tm) return;
-         tm = !0, this.deps.droppedToClassic();
-         const {
-           looks: mm,
-           core: Hm,
-           previews: Um
-         } = this.deps, dm = () => {
-           for (const mm of [Hm, Um]) null !== mm && mm.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
-         };
-         if (null === mm) return void dm();
-         (async () => {
-           for (let Um = 1;; Um++) try {
-             return void await mm.ensure("classic")
-           } catch (Hm) {
- ... (47 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3866-L3967` → after: `L105-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L105-L116) · [Before (L3866-L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3866-L3967)

```diff
-     function zm(mm, Hm, xm, Am, Lm) {
-       let Fm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-       const hm = "compatibility_mode" === (null === Lm || void 0 === Lm ? void 0 : Lm.reason),
-         bm = hm ? null : mm,
-         km = hm ? null : Hm,
-         lm = Promise.all([Promise.resolve().then((() => Um(6392))), Promise.resolve().then((() => Um(6431)))]).then((mm => {
-           let [{
-             noteShaderPackPresetRenderer: Hm
-           }, {
-             noteShaderPackPresetV2Renderer: Um,
-             presetV2RendererOf: dm
-           }] = mm;
-           Hm((() => Promise.resolve(null !== bm && "webgpu" === (null === Lm || void 0 === Lm ? void 0 : Lm.backend)))), Um(dm(null !== bm, Lm))
-         })).catch((mm => {
-           Am("the shader pack preset test could not load", mm)
-         }));
- ... (86 more removed lines; see GitHub link above)
+     function Rm(mm) {
+       let {
+         onRetry: xm,
+         onSkip: Qm
+       } = mm;
+       return Lm(), (0, zm.jsx)(Wm.j, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: xm
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3969` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L118-L121) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3969)

```diff
-         warn: Am
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Qm
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L3972-L3980` → after: `L124-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L124-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L124-L138) · [Before (L3972-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L3972-L3980)

```diff
-     async function Jm(mm) {
-       var Hm;
-       const [{
-         shaderPackPage: dm,
-         harnessShaderPackMode: xm
-       }, {
-         getShaderPackPolicy: Am
-       }] = await Promise.all([Um.e(166).then((() => Um(43023))), Um.e(329).then((() => Um(54940)))]);
-       return await dm.load(), null !== (Hm = xm()) && void 0 !== Hm ? Hm : Am(mm)
+     async function Hm(mm, xm) {
+       let Qm = !1;
+       const am = Km.NotificationProvider.showCustomPopup({
+           body: xm => mm((() => {
+             Qm = !0, xm()
+           }), xm),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         Xm = () => {
+           am.tearDownNotification()
+         };
+       return null === xm || void 0 === xm || xm.addEventListener("abort", Xm, {
+         once: !0
+       }), await am.getResult(), null === xm || void 0 === xm || xm.removeEventListener("abort", Xm), Qm && !(null !== xm && void 0 !== xm && xm.aborted)
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4001-L4003` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L141-L145) · [Before (L4001-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4001-L4003)

```diff
-     function Am(mm) {
-       const Hm = xm.get(mm >>> dm.Kd.STORE_SHIFT);
-       return void 0 === Hm ? "unnamed store full" : `${Hm} full at ${mm&dm.Kd.ROWS}`
+     function mx() {
+       return Hm(((mm, xm) => (0, zm.jsx)(Cm, {
+         onApply: mm,
+         onSkip: xm
+       })))
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4007` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L161) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4007)

```diff
-       return "store " + (mm >>> dm.Kd.STORE_SHIFT)
+       mm.setGamePackConfirm(mx), ax = mm
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4009-L4022` → after: `L163-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L163-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L163-L174) · [Before (L4009-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4009-L4022)

```diff
-   },
-   42796: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       e: () => lm,
-       g: () => Pm,
-       j: () => Lm,
-       k: () => Fm,
-       n: () => bm
-     });
-     var dm = Um(42403),
-       xm = Um(42798);
-     const Am = "atlas:",
-       Dm = 3e4;
+     var Ox = Qm(1178),
+       nx = Qm(2607),
+       gx = Qm(2590),
+       Yx = Qm(7352),
+       vx = Qm(2507),
+       cx = Qm(2545),
+       Kx = Qm(13733),
+       yx = Qm(2469),
+       ex = Qm(13736),
+       Fx = Qm(3129),
+       bx = Qm(13740),
+       Vx = Qm(7120);
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4024-L4025` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L176-L177) · [Before (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4024-L4025)

```diff
-       constructor(mm, Hm) {
-         super(`fetching ${mm} answered HTTP ${Hm}`), this.url = mm, this.status = Hm, this.name = "TerrainTextureFetchError"
+       constructor() {
+         super("A later join started before matchmaking ahead could")
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4029-L4032` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L189-L192) · [Before (L4029-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4029-L4032)

```diff
-     function Pm(mm) {
-       if (!mm.startsWith(Am)) return null;
-       const Hm = Number(mm.slice(Am.length));
-       return Number.isInteger(Hm) && Hm >= 0 ? Hm : null
+     function Sx(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Im.k)();
+       const Xm = (0, Im.h)((0, wm.d)(mm, xm), am);
+       return void 0 === Qm ? Xm : (0, wm.s)(Xm, Qm)
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4034-L4042` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L194-L196) · [Before (L4034-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4034-L4042)

```diff
-     async function Lm() {
-       const mm = await Um.e(9).then((() => Um(40298)));
-       return {
-         atlasSheets: mm.blockAtlasUrls,
-         texture: Hm => {
-           var Um, dm, Am;
-           return null !== (Um = null !== (dm = null !== (Am = mm.animatedBlockTextures[Hm]) && void 0 !== Am ? Am : mm.rotatedBlockTextures[Hm]) && void 0 !== dm ? dm : xm.b[Hm]) && void 0 !== Um ? Um : null
-         }
-       }
+ 
+     function Tx() {
+       Ym.gameBridge.send("setLookSensitivity", (0, kx.c)())
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4044-L4067` → after: `L198-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L198-L212) · [Before (L4044-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4044-L4067)

```diff
-     async function Fm(mm) {
-       const Hm = new AbortController,
-         Um = setTimeout((() => {
-           Hm.abort(new DOMException(`${mm} took over ${Dm} ms`, "TimeoutError"))
-         }), Dm);
-       let dm;
-       try {
-         const Um = await fetch(mm, {
-           signal: Hm.signal
-         });
-         if (!Um.ok) throw new Bm(mm, Um.status);
-         dm = await Um.blob()
-       } finally {
-         clearTimeout(Um)
-       }
-       const xm = await createImageBitmap(dm, {
- ... (8 more removed lines; see GitHub link above)
+     const rx = 45e3;
+ 
+     function dx(mm, xm) {
+       return Vm.b.setupDiscordLobby(mm, "classic").then((() => ({
+         next: "matchmake",
+         discordContext: mm
+       }))).catch((async mm => {
+         if (console.error("Failed to setup discord lobby", mm), null !== Xm.e.get("discordContext") || !xm()) return {
+           next: "back"
+         };
+         const Qm = await (0, gx.c)();
+         return null === Qm ? {
+           next: "home"
+         } : dx(Qm, xm)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4072-L4089` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L216-L218) · [Before (L4072-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4072-L4089)

```diff
-       const {
-         width: Hm,
-         height: Um
-       } = mm, xm = Math.max(1, Math.min(Um, hm)), Am = (0, dm.h)(Hm, xm, {
-         willReadFrequently: !0
-       });
-       if (!Am) throw new Error("no 2D context to read the texture back");
-       Am.globalCompositeOperation = "copy";
-       const Dm = new Uint8Array(Hm * Um * 4);
-       for (let dm = 0; dm < Um; dm += xm) {
-         const Bm = Math.min(xm, Um - dm);
-         Am.drawImage(mm, 0, dm, Hm, Bm, 0, 0, Hm, Bm), Dm.set(Am.getImageData(0, 0, Hm, Bm).data, dm * Hm * 4)
-       }
-       return {
-         width: Hm,
-         height: Um,
- ... (2 more removed lines; see GitHub link above)
+       if (null === mm || void 0 === mm || !mm.isError()) return !1;
+       const xm = mm.asError();
+       return xm.code === Dm.k.REQUEST_TO_MATCHMAKING && !(0, Jx.d)(xm.debugResult.error)
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4091-L4110` → after: `L220-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L220-L238) · [Before (L4091-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4091-L4110)

```diff
-     async function am(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fm;
-       const dm = [],
-         xm = await Promise.all(mm.map((async mm => {
-           var xm, Dm;
-           const Bm = null !== (xm = null === (Dm = Hm.decoded) || void 0 === Dm ? void 0 : Dm.call(Hm, mm)) && void 0 !== xm ? xm : null,
-             Lm = null === Bm ? function(mm, Hm) {
-               if (mm.startsWith(Am)) {
-                 var Um;
-                 const dm = Pm(mm);
-                 return null === dm ? null : null !== (Um = Hm.atlasSheets[dm]) && void 0 !== Um ? Um : null
-               }
-               return Hm.texture(mm)
-             }(mm, Hm) : null,
-             Fm = null !== Bm && void 0 !== Bm ? Bm : null === Lm ? null : Um(Lm);
-           if (null === Fm) return dm.push({
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Gx(mm) {
+       return !0 === (null === mm || void 0 === mm ? void 0 : mm.isError()) && !0 === mm.asError().debugResult.serverWaitEnded
+     }
+     async function fx(mm, xm, Qm, am) {
+       const nm = (0, ux.K)(xm);
+       async function gm(mm, xm, Qm, gm) {
+         if (gm.aborted) return null;
+         null === Xm.e.get("gameEntrySource") && (0, Xm.o)("directPlayUrl"), (0, jm.loadWasmPlay)().catch((() => {})), Xm.e.set({
+           gameState: "findingLobby"
+         }), tm.k.LK("loadingScreenState", "loadingPage:findingLobby");
+         const cm = await um.userContextManager.getCurrentUserContext();
+         cm.markTrafficCodeWanted(), cm.playerHasRank("admin") || Ym.gameBridge.send("setRequestedReview", null), Ym.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: xm,
+           discordContext: mm instanceof Bm.f ? mm.getSerialisableParams() : null
+         });
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4112-L4117` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L240) · [Before (L4112-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4112-L4117)

```diff
-             const Hm = await Fm;
-             if (Hm.pixels.byteLength !== Hm.width * Hm.height * 4) throw new Error(`decoded ${Hm.pixels.byteLength} bytes for ${Hm.width}x${Hm.height} texels`);
-             return {
-               name: mm,
-               texture: Hm
-             }
+             await (0, ox.m)(Om.reqLibsLoadedPromise, rx, "Required libraries timed out")
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4119-L4123` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L242-L246) · [Before (L4119-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4119-L4123)

```diff
-             return dm.push({
-               name: mm,
-               url: Lm,
-               error: hm
-             }), null
+             const mm = Ym instanceof ox.i ? `Required libraries still loading after ${rx/1e3} s: ${(0,Om.requiredLibsPending)().join(", ")}` : Ym.toString();
+             return Jm.b.errorWithCode(mm, Dm.k.LOAD_REQUIRED_LIBS, {
+               error: Ym,
+               severity: "medium"
+             })
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4125-L4170` → after: `L248-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L248-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L248-L267) · [Before (L4125-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4125-L4170)

```diff
-         }))),
-         Dm = xm.filter((mm => null !== mm)),
-         Bm = new Uint32Array(2 * Dm.length);
-       Dm.forEach(((mm, Hm) => {
-         let {
-           texture: Um
-         } = mm;
-         Bm[2 * Hm] = Um.width, Bm[2 * Hm + 1] = Um.height
-       }));
-       return {
-         handOver: {
-           names: Dm.map((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return Hm
- ... (30 more removed lines; see GitHub link above)
+           return tm.k.LK("matchmakeAndPlayStepCompleted", {
+             step: Dm.k.LOAD_REQUIRED_LIBS,
+             totalSubSteps: 1
+           }), gm.mark("phase_libs"), (0, Om.matchmakeAndPlayMaybeUnloaded)(mm, xm, Qm, am, Xm, nm, gm)
+         }(mm, xm, Qm, cm, gm, nm, am), em = ym.isError() ? ym.asError() : null;
+         if (gm.aborted) return em && (0, ex.h)(ym), Ym.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), null;
+         if (null !== em && void 0 !== em && em.debugResult.bQ) return console.log("Join cancelled:", em.message), null;
+         if (em) return ym;
+         const {
+           gameNameWithVariation: Fm,
+           lobbyName: bm
+         } = ym.getValue();
+         return Tx(), (0, tx.vb)().setGameViewShown(!0), cm.recordJoin(Fm, bm), (0, lm.f)(Fm), (0, Sm.Z)(), ym
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4172-L4180` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L269-L274) · [Before (L4172-L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4172-L4180)

```diff
-           return dm < this.landed || !1 === (null === (mm = Um.wanted) || void 0 === mm ? void 0 : mm.call(Um))
-         }), {
-           onTaken: (mm, Um) => {
-             this.landed = dm, this.current = {
-               mine: dm,
-               sources: Hm,
-               load: xm,
-               Gh: mm,
-               failed: Um
+           let am = mm,
+             Om = await gm(am, xm, Qm, Xm);
+           for (let mm = 0; nm && mm < ux.j; mm++) {
+             if (Gx(Om)) {
+               if ("string" !== typeof am || !(0, Mm.w)(am)) break;
+               mm = ux.j - 1, (0, Px.k)(Xm)
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4183-L4214` → after: `L279-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L279-L286) · [Before (L4183-L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4183-L4214)

```diff
-         })
-       }
-       restore(mm) {
-         var Hm;
-         const Um = this.current;
-         if (null === Um) return Promise.resolve(null);
-         if ((null === (Hm = this.restoring) || void 0 === Hm ? void 0 : Hm.mine) === Um.mine) return this.restoring.done;
-         const dm = {
-           mine: Um.mine,
-           done: this.restoreLanded(Um, mm).finally((() => {
-             this.restoring === dm && (this.restoring = null)
-           }))
-         };
-         return this.restoring = dm, dm.done
-       }
-       async restoreLanded(mm, Hm) {
- ... (16 more removed lines; see GitHub link above)
+           return null !== (cm = Om) && void 0 !== cm && cm.isError() && (0, ex.h)(Om), Om
+         } catch (Km) {
+           if ((0, yx.reportClientError)("matchmake_failed", Km, "unexpected"), Ym.gameBridge.send("leaveGame", {
+               reloadPath: Xm.aborted ? null : "/"
+             }), Xm.aborted) return null;
+           throw Km
+         } finally {
+           Om()
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4216-L4223` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L288) · [Before (L4216-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4216-L4223)

```diff
-       }
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(mm, Hm, Um, dm) {
-         let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const Am = this.core.terrainTextureNames();
+       }), (async mm => {
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4225-L4234` → after: `L290-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L290-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L290-L327) · [Before (L4225-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4225-L4234)

```diff
-         if (0 === Am.length) return null === (Dm = xm.onTaken) || void 0 === Dm || Dm.call(xm, null, new Set), !0;
-         let Bm, Lm;
-         try {
-           Bm = await mm(), Lm = await am(Am, Bm, Hm.decode)
-         } catch (lm) {
-           return dm() ? null : (Um({
-             name: null,
-             url: null,
-             error: lm
-           }), !1)
+         if ((0, cx.k)(), nm) return void(0, cx.g)("rejoin");
+         const am = (0, Sm.L)();
+         null !== am && (await am, mm.aborted) || (null !== (Qm = Em.c[xm]) && void 0 !== Qm && Qm.playAdBeforeMatchmaking ? (qm.h.skipPlayWait(), await new Promise((mm => {
+           (0, Sm.kb)((() => {
+             mm(!0)
+           }), "video_start", !0, cx.f)
+         }))) : (0, Sm.kb)((() => {}), "video_start", !0, cx.g))
+       }))
+     }
+ 
+     function hx() {
+       const {
+         t: mm
+       } = (0, ym.A)(), xm = (0, cm.useNavigatePreserveSearch)(), Qm = (0, am.s)(), Vm = (0, am.C)(), Pm = (0, nm.useRef)({
+         t: mm,
+         navigate: xm
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4236-L4249` → after: `L329-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L329-L332) · [Before (L4236-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4236-L4249)

```diff
-         if (dm() || this.stopped()) return null;
-         for (const Pm of Lm.failures) Um(Pm);
-         const Fm = xm.allOrNothingExcept;
-         if (void 0 !== Fm && Lm.failures.some((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return null === Hm || !Fm.has(Hm)
-           })) || !0 === Hm.wholeAtlas && Lm.failures.some((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return null === Hm || null !== Pm(Hm)
-           }))) return !1;
+       }), []), (0, nm.useEffect)((() => {
+         var mm, xm, am, nm;
+         const gm = Wm.current;
+         Wm.current = !1;
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4251-L4258` → after: `L334-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L334-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L334-L370) · [Before (L4251-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4251-L4258)

```diff
-           handOver: hm
-         } = Lm, bm = function(mm) {
-           return mm.textures.reduce(((mm, Hm) => mm + Hm.byteLength), 0)
-         }(hm) < this.keepBelow, km = this.core.setTerrainTextures(hm.names, hm.textures, hm.sizes, bm ? void 0 : () => {
-           !async function(mm, Hm) {
-             await Hm;
-             for (const {
-                 buffer: dm
+           t: ym,
+           navigate: Tm
+         } = Pm.current, dm = (0, Ox.q)(Vm, Qm.search);
+         if (Vm.lobbyName && !new URLSearchParams(Qm.search).has("lobby")) return void Tm(Sx(dm.gameNameWithVariation, dm.lobbyName, dm.review), {
+           replace: !0
+         });
+         let sm = Promise.resolve({
+           next: "matchmake"
+         });
+         const wm = (0, Ox.f)(Qm.pathname, dm.lobbyName, Xm.e.get("discordContext"));
+         if (Qm.pathname === Ox.c) {
+           if (null === wm) return void Tm("/")
+         } else if (!dm.gameNameWithVariation || !(0, Mm.t)(dm.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${dm.gameNameWithVariation}`), void Tm(-1);
+         const Bm = lm.current;
+         if (!gm && null !== Bm && dm.gameNameWithVariation === Bm.gameNameWithVariation && dm.lobbyName === Bm.lobbyName) return;
+         if (Ym.gameBridge.latest("connectedGame").replay) return void(0, Fx.i)(null);
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4260-L4265` → after: `L372-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L372-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L372-L378) · [Before (L4260-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4260-L4265)

```diff
-               of mm) {
-               const mm = dm;
-               var Um;
-               if (!mm.detached) null === (Um = mm.transfer) || void 0 === Um || Um.call(mm, 0)
-             }
-           }(hm.textures, Bm.heldUntil)
+           }
+         }(mm, Rm)), (() => ({
+           next: "matchmake"
+         }))));
+         const Hm = im.current;
+         im.current = !1, (0, Sm.U)(), Ym.gameBridge.send("setRequestedReview", null !== (xm = dm.review) && void 0 !== xm ? xm : null), Xm.e.set({
+           gameState: "loadingScreen"
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4268-L4275` → after: `L392-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L392-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L392-L565) · [Before (L4268-L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4268-L4275)

```diff
-           var Rm;
-           const mm = new Set(Lm.failures.flatMap((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return null === Hm ? [] : [Hm]
-           })));
-           null === (Rm = xm.onTaken) || void 0 === Rm || Rm.call(xm, bm ? hm : null, mm)
+           const mm = function(mm, xm) {
+               const Qm = Qx;
+               Qx = mm;
+               const am = Xm.e.get("gameEntrySource");
+               return "autoReconnect" !== am && "manualReconnect" !== am && (null === Qm || mm !== Qm && !xm && "inGameReplay" !== am && "partyJoin" !== am)
+             }(cx, Hm),
+             xm = Promise.all([(0, jm.loadWasmPlay)(), um.userContextManager.getCurrentUserContext()]).then((xm => {
+               let [Qm, am] = xm;
+               if (ax.mark("phase_pack_begin"), mx()) return (0, Ax.e)(), Xx(Qm), Qm.packForGame(cx, am, mx, mm)
+             })).catch((mm => {
+               console.error("Failed to check for custom texture pack", mm)
+             })).then((() => {
+               ax.mark("phase_pack")
+             }));
+           ex = xm;
+           const Qm = yx ? xm : (0, jm.loadWasmPlay)().catch((() => {})),
+ ... (158 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4277-L4278` → after: `L567-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L567-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L567-L616) · [Before (L4277-L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4277-L4278)

```diff
-         return km
-       }
+       }), [Vm, Qm.search, Qm.pathname, Lm]), (0, nm.useEffect)((() => {
+         const mm = "inGame" === wm && (0, sm.o)();
+         Bm.disableFullscreen && (0, Tm.i)() ? (0, Tm.m)() : Bm.disableFullscreen || !(0, Tm.j)() || mm || (0, Tm.y)({
+           automatic: !0
+         })
+       }), [wm, Bm]), (0, nm.useEffect)((() => {
+         if ("inGame" === wm && !Bm.disableFullscreen && !(0, Zm.isMobile)()) return dm()
+       }), [wm, Bm.disableFullscreen]), (0, nm.useEffect)((() => {
+         "inGame" === wm && Tx()
+       }), [wm, Bm]), (0, nm.useEffect)((() => {
+         if ("inGame" !== wm) return;
+         const mm = (0, Zx.v)(Tx),
+           xm = (0, tm.n)("appManagerUpdated|isTouchScreen", Tx);
+         return () => {
+           mm(), xm()
+         }
+ ... (34 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4281-L4284` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L619) · [Before (L4281-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4281-L4284)

```diff
-   42812: (mm, Hm, Um) => {
-     function dm(mm) {
-       return "fetch" === mm || "timeout" === mm || "integrity" === mm ? "download" : "browser"
-     }
+   13725: (mm, xm, Qm) => {
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4286-L4294` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L621-L622) · [Before (L4286-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4286-L4294)

```diff
-       c: () => xm,
-       g: () => bm,
-       j: () => am,
-       l: () => Rm,
-       m: () => hm,
-       n: () => Fm,
-       o: () => km,
-       q: () => dm,
-       u: () => Lm
+       d: () => Dm,
+       e: () => um
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4296-L4372` → after: `L624-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L624-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L624-L636) · [Before (L4296-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4296-L4372)

```diff
-     const xm = "https://discord.gg/playbloxd",
-       Am = {
-         app: {
-           first: "wasmUnsupported:noContextHelpApp",
-           still: "wasmUnsupported:noContextStillHelpApp"
-         },
-         graphicsSetting: {
-           first: "wasmUnsupported:noContextHelpGraphics",
-           still: "wasmUnsupported:noContextStillHelpGraphics"
-         },
-         hardwareSetting: {
-           first: "wasmUnsupported:noContextHelp",
-           still: "wasmUnsupported:noContextStillHelp"
-         },
-         openBrowser: {
-           first: "wasmUnsupported:noContextHelpOpenBrowser",
- ... (61 more removed lines; see GitHub link above)
+     var am = Qm(433),
+       Xm = Qm(898),
+       Om = Qm(127),
+       nm = Qm(1319),
+       gm = Qm(715),
+       Ym = Qm(2695),
+       cm = Qm(3233),
+       Km = Qm(1994),
+       ym = Qm(1805),
+       em = Qm(1397),
+       Fm = Qm(13721),
+       bm = Qm(2007),
+       Vm = Qm(2033);
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4375-L4403` → after: `L639-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L639-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L639-L669) · [Before (L4375-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4375-L4403)

```diff
-       const Um = "app" === Hm;
-       return "download" === mm ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === mm || "noContext" === mm || "graphicsLost" === mm ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${mm}Title`,
-         help: "memory" === mm ? "wasmUnsupported:memory" + (Um ? "HelpApp" : "Help") : Pm(mm, Hm, "last").first,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
- ... (13 more removed lines; see GitHub link above)
+       const Qm = !0 === xm.debugResult.gameRefused,
+         Om = Qm || xm.code === am.k.REQUEST_TO_MATCHMAKING ? (0, Fm.i)(xm.message) : null;
+       if (null !== Om) return Am(mm, mm((0, Fm.n)(Om)), mm(Fm.j[Om])), !0;
+       if (Qm) return async function(mm) {
+         const {
+           gameNameWithVariation: xm,
+           lobbyName: Qm,
+           shownLobbyName: am
+         } = Ym.gameBridge.latest("connectedGame"), Xm = "classic" === xm && (0, gm.q)(Qm) ? am : await (0, cm.j)(mm, xm, Qm);
+         return "" !== Xm ? mm("general:cantJoinGame", {
+           game: Xm
+         }) : mm("general:cantJoinThisGame")
+       }(mm).then((Qm => {
+         Am(mm, Qm, xm.message)
+       })), !0;
+       const {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4407-L4427` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L673-L675) · [Before (L4407-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4407-L4427)

```diff
-       return {
-         ...Lm(mm, Hm),
-         help: Pm(mm, Hm, "last").still
-       }
-     }
- 
-     function hm(mm, Hm, Um) {
-       let {
-         stillNone: dm,
-         keepsTrying: xm,
-         framed: Am
-       } = Um;
-       const Dm = Pm(mm, Hm, Am ? "framed" : "waiting"),
-         Bm = {
-           ...Lm(mm, Hm),
-           help: dm ? Dm.still : Dm.first
- ... (5 more removed lines; see GitHub link above)
+       !0 !== (null === xm || void 0 === xm ? void 0 : xm.takenDown) ? Am(mm, mm("general:cantJoinThisGame"), Xm.c.customGameTakenDown.text) : tm(mm, "lock", mm("studio:gameTakenDownTitle", {
+         game: xm.name
+       }), mm("studio:viewInStudio"), xm.schematicId)
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4430-L4441` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L678-L679) · [Before (L4430-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4430-L4441)

```diff
-     function bm(mm, Hm) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Hm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: mm.code
-         },
-         discordLink: Hm,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function Pm() {
+       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4443-L4449` → after: `L681-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L681-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L681-L687) · [Before (L4443-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4443-L4449)

```diff
- 
-     function am(mm, Hm, Um) {
-       const dm = Hm ? "wasmScreens:glOpenLostHelpApp" : Um ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
-       return {
-         ...bm(mm, Um),
-         help: dm
-       }
+     async function tm(mm, xm, Qm, am, Xm) {
+       !0 === await ym.NotificationProvider.showPromptPopup({
+         icon: xm,
+         title: Qm,
+         confirmText: am,
+         cancelText: mm("general:cancel")
+       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4451-L4460` → after: `L689-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L689-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L689-L693) · [Before (L4451-L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4451-L4460)

```diff
- 
-     function km() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+     async function Jm(mm) {
+       try {
+         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+       } catch (xm) {
+         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4465-L4475` → after: `L698-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L698-L704) · [Before (L4465-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4465-L4475)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Um ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: mm.reason
-         },
-         discordLink: null === mm.name,
-         confirm: Hm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       ym.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: xm,
+         subtitle: Qm,
+         confirmText: mm("general:ok"),
+         cancelText: ""
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4478` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L707) · [Before (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4478)

```diff
-   42652: (mm, Hm, Um) => {
+   10860: (mm, xm, Qm) => {
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4480-L4481` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L709-L713) · [Before (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4480-L4481)

```diff
-       e: () => Pm,
-       i: () => Lm
+       d: () => Vm,
+       h: () => bm,
+       k: () => Fm,
+       n: () => ym,
+       p: () => em
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4483-L4485` → after: `L715-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L715-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L715-L722) · [Before (L4483-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4483-L4485)

```diff
-     var dm = Um(92),
-       xm = Um(7503);
-     const Am = "webgpuPipeline";
+     var am = Qm(10870),
+       Xm = Qm(433),
+       Om = Qm(1994),
+       nm = Qm(102),
+       gm = Qm(1397),
+       Ym = Qm(10867);
+     const cm = "~potg",
+       Km = "~start";
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4487-L4488` → after: `L724-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L724-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L724-L729) · [Before (L4487-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4487-L4488)

```diff
-     function Dm(mm) {
-       return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     function ym(mm, xm) {
+       const {
+         from: Qm,
+         followEntityId: Xm
+       } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
+       return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4493-L4499` → after: `L733-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L733-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L733-L755) · [Before (L4493-L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4493-L4499)

```diff
-       if (null === Bm) try {
-         mm = (0, dm.getBrowserName)(), Hm = (0, dm.getBrowserVersion)(), Um = (0, dm.getOperatingSystem)(), xm = (0, dm.getOperatingSystemVersion)(), Bm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Hm?"unknown":Dm(Hm)}-${Um}${void 0===xm?"":`_${Dm(xm)}`}`
-       } catch (Am) {
-         console.warn("The user agent couldn't be read for its browser code", Am), Bm = "unknown"
-       }
-       var mm, Hm, Um, xm;
-       return Bm
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4503-L4543` → after: `L759-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L759-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L759-L784) · [Before (L4503-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4503-L4543)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const Hm = `WGPU-${Pm()}`,
-         dm = (mm, dm) => {
-           const {
-             reason: Dm,
-             message: Bm
-           } = dm, Pm = String(Bm);
-           if ((0, xm.v)(Dm, Pm)) return;
-           const Lm = {
-             pipeline: null !== mm && void 0 !== mm ? mm : "",
-             reason: String(Dm),
-             browserMessage: Pm
-           };
-           Promise.resolve().then((() => Um(42636))).then((mm => {
-             let {
-               reportCrash: Um
- ... (25 more removed lines; see GitHub link above)
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
+     }
+ 
+     function bm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+ ... (10 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4547` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L788) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4547)

```diff
-   8729: (mm, Hm, Um) => {
+   10867: (mm, xm, Qm) => {
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4554-L4561` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L791-L793) · [Before (L4554-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4554-L4561)

```diff
-       e: () => xm,
-       i: () => hm,
-       k: () => bm,
-       m: () => lm,
-       q: () => Pm,
-       s: () => dm,
-       v: () => am,
-       x: () => km
+       h: () => cm,
+       l: () => Km,
+       o: () => Ym
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4563-L4581` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L795-L797) · [Before (L4563-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4563-L4581)

```diff
-     const dm = ["public", "unlisted", "private"],
-       xm = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       Am = 20,
-       Dm = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Pm = ["default", "customSchematic"],
-       Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (3 more removed lines; see GitHub link above)
+     var am = Qm(23);
+     const Xm = 1500,
+       Om = 1e3,
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4583-L4588` → after: `L799-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L799-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L799-L904) · [Before (L4583-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4583-L4588)

```diff
-         defaultGamemode: "survival",
-         mapType: "default",
-         plugins: {
-           dayNight: !0,
-           fallDamage: !1,
-           survivalGuns: !1
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
+         },
+ ... (90 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4590` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L906-L907) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4590)

```diff
-       };
+       },
+       gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4593` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L910) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4593)

```diff
-       return Fm.includes(mm)
+       return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4597` → after: `L914-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L914-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L914-L924) · [Before (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4597)

```diff
-       return hm.includes(mm)
+       am.k.LK("hideBottomMessage", mm.text)
+     }
+ 
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
+         message: mm.text,
+         timeoutLength: Qm,
+         type: mm.type
+       })
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4601` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L927) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4601)

```diff
-   11086: (mm, Hm, Um) => {
+   13751: (mm, xm, Qm) => {
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4605-L4606` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L932) · [Before (L4605-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4605-L4606)

```diff
-       h: () => cm,
-       i: () => qm
+       h: () => Om
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4608-L4626` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L934-L935) · [Before (L4608-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4608-L4626)

```diff
-     var dm = Um(6449);
-     const xm = 8,
-       Am = 3,
-       Dm = 1,
-       Bm = 2,
-       Pm = 4,
-       Lm = 8,
-       Fm = 16,
-       hm = 32,
-       bm = 64,
-       am = 128,
-       km = 256,
-       Rm = 512,
-       lm = 1024,
-       Im = 2048,
-       Nm = 4096,
- ... (3 more removed lines; see GitHub link above)
+     let am = Promise.resolve(),
+       Xm = !1;
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4629-L4631` → after: `L938-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L938-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L938-L945) · [Before (L4629-L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4629-L4631)

```diff
-       if (!mm) return 0;
-       const Hm = Mm.indexOf(mm);
-       if (Hm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
+       am = mm, Xm = !1;
+       const xm = () => {
+         am === mm && (Xm = !1)
+       };
+       mm.then(xm, xm)
+     }
+ 
+     function nm() {
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4635-L4638` → after: `L949-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L949-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L949-L953) · [Before (L4635-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4635-L4638)

```diff
-     function Qm(mm) {
-       if (0 === mm) return null;
-       const Hm = Mm[mm];
-       if (void 0 === Hm) throw new Error(`${mm} is not a shader pack hook function id`);
+     function gm() {
+       Xm = !0
+     }
+ 
+     function Ym() {
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4643-L4647` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L971) · [Before (L4643-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4643-L4647)

```diff
-       const Hm = dm.b.length;
-       return {
-         strict: mm >= Hm,
-         program: dm.b[mm % Hm]
-       }
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4651` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L975) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4651)

```diff
-       return Number(mm.strict) * dm.b.length + dm.b.indexOf(mm.program)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4655` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L980) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4655)

```diff
-       return "" === mm ? [] : mm.split(" ")
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4658-L4662` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L984-L985) · [Before (L4658-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4658-L4662)

```diff
-     function tm(mm) {
-       if (null === mm) return 0;
-       if (mm === dm.l) return km;
-       if (mm === dm.i) return Rm;
-       throw new Error(`"${mm}" is not what bloxdSky calls`)
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4666-L4682` → after: `L989-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L989-L990) · [Before (L4666-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4666-L4682)

```diff
-       const Hm = {
-         variantFlags: new Uint16Array(xm),
-         hooks: new Uint8Array(xm * Am),
-         moduleCodes: Array(xm).fill(""),
-         reads: Array(2 * xm).fill("")
-       };
-       for (const Um of mm) {
-         const mm = cm(Um.key),
-           dm = (mm, Hm) => null === Um.hooks.surface || Um.reads.fragment.includes(mm) ? 0 : Hm;
-         Hm.variantFlags[mm] = (Um.sceneDepth ? Dm : 0) | (Um.movesVertices ? Bm : 0) | (Um.sunShadow ? Pm : 0) | (Um.airShadow ? Lm : 0) | (Um.discards ? Fm : 0) | dm("localPosition", hm) | dm("enchantSpeed", bm) | dm("enchantTier", am) | tm(Um.sky) | (Um.noise ? lm : 0) | (Um.st … [truncated]
-       }
-       if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
-         const Um = Array(xm).fill("");
-         for (const Hm of mm) Um[cm(Hm.key)] = Hm.retryModuleCode ?? "";
-         Hm.moduleCodes.push(...Um)
-       }
- ... (1 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4686-L4722` → after: `L994-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L994-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L994-L1000) · [Before (L4686-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4686-L4722)

```diff
-       const {
-         hooks: Hm,
-         moduleCodes: Um,
-         reads: hm
-       } = mm;
-       return Array.from(mm.variantFlags, ((mm, bm) => {
-         const am = bm * Am,
-           Mm = Um[xm + bm];
-         return {
-           key: qm(bm),
-           hooks: {
-             vertex: Qm(Hm[am]),
-             surface: Qm(Hm[am + 1]),
-             light: Qm(Hm[am + 2])
-           },
-           moduleCode: Um[bm],
- ... (21 more removed lines; see GitHub link above)
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4725` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1003) · [Before (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4725)

```diff
-   42758: (mm, Hm, Um) => {
+   13756: (mm, xm, Qm) => {
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4727-L4742` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1005) · [Before (L4727-L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4727-L4742)

```diff
-       A: () => Lm,
-       E: () => Bm,
-       I: () => Pm,
-       K: () => Dm,
-       L: () => sm,
-       N: () => lm,
-       Q: () => Im,
-       R: () => Nm,
-       d: () => xm,
-       h: () => dm,
-       j: () => Rm,
-       k: () => am,
-       o: () => pm,
-       r: () => Fm,
-       v: () => hm,
-       y: () => Am
+       c: () => nm
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4744-L4797` → after: `L1007-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1007-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1007-L1009) · [Before (L4744-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4744-L4797)

```diff
-     const dm = 3,
-       xm = 0,
-       Am = 1,
-       Dm = 2,
-       Bm = {
-         uniform: 3,
-         Ea: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Pm = 10,
-       Lm = {
-         uniform: 11,
- ... (38 more removed lines; see GitHub link above)
+     var am = Qm(16),
+       Xm = Qm(1131),
+       Om = Qm(89);
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4800-L4809` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1012-L1013) · [Before (L4800-L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4800-L4809)

```diff
-       const mm = km.map((mm => {
-           let {
-             name: Hm,
-             type: Um
-           } = mm;
-           return `    ${Hm}: ${Um},\n`
-         })).join(""),
-         Hm = `@group(${dm})`,
-         Um = Fm;
-       return `struct ${bm} {\n${mm}}\n${Hm} @binding(${xm}) var<uniform> ${am}: ${bm};\n${Hm} @binding(${Um.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Hm} @binding(${Um.sampler}) var bloxdNoiseSampler: sampler;\n`
+       const mm = am.e.get("clientEscMenuOptions");
+       return am.e.get("isTouchScreen") || (0, Om.isMobile)() ? (0, Xm.t)(mm) : mm.mouseSensitivity
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4812-L4816` → after: `L1023-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1023-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1023-L1029) · [Before (L4812-L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4812-L4816)

```diff
-     function Im() {
-       const mm = new Uint8Array(hm * hm * 4);
-       for (let Hm = 0; Hm < mm.length; Hm++) {
-         let Um = Hm ^ Hm >>> 16;
-         Um = Math.imul(Um, 2146121005), Um ^= Um >>> 15, Um = Math.imul(Um, 2221713035), mm[Hm] = (Um ^ Um >>> 16) >>> 24
+     function Xm(mm) {
+       if (!mm.startsWith("{")) return mm;
+       let xm;
+       try {
+         xm = JSON.parse(mm)
+       } catch {
+         return mm
```

#### 70. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4818` → after: `L1031-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1031-L1037) · [Before (L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4818)

```diff
-       return mm
+       return function(mm) {
+         if (null === (0, am.qd)(mm)) return !1;
+         const {
+           params: xm
+         } = mm;
+         return void 0 === xm || "object" === typeof xm && null !== xm && Object.values(xm).every((mm => "string" === typeof mm))
+       }(xm) ? xm : mm
```

#### 71. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4821-L4825` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1042-L1043) · [Before (L4821-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4821-L4825)

```diff
-     function Nm(mm, Hm) {
-       const Um = new DataView(mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Rm),
-         [dm, xm, Am, Dm, Bm, Pm] = km;
-       Um.setFloat32(dm.offset, Hm.seconds, !0), Um.setUint32(xm.offset, Hm.lit ? 1 : 0, !0);
-       for (let Lm = 0; Lm < 3; Lm++) Um.setInt32(Am.offset + 4 * Lm, Hm.renderOffset[Lm], !0), Um.setFloat32(Dm.offset + 4 * Lm, Hm.sunDirection[Lm], !0), Um.setFloat32(Bm.offset + 4 * Lm, Hm.eyePosition[Lm], !0), Um.setFloat32(Pm.offset + 4 * Lm, Hm.shadowDirection[Lm], !0)
+     function gm(mm) {
+       return (0, Om.u)(nm.g.get().getCurrentLanguageCode(), mm.translationKey, mm.params)
```

#### 72. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4829-L4836` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1047-L1048) · [Before (L4829-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4829-L4836)

```diff
-       const Hm = new Uint32Array(Math.max(1, mm.length));
-       return mm.forEach(((mm, Um) => {
-         let {
-           id: dm,
-           rotation: xm
-         } = mm;
-         Hm[Um] = 65535 & dm | (3 & xm) << 16
-       })), Hm
+       const xm = Xm(mm);
+       return "string" === typeof xm ? xm : gm(xm)
```

#### 73. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4838-L4841` → after: `L1050-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1050-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1050-L1058) · [Before (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4838-L4841)

```diff
-     const pm = {
-       off: 0,
-       strict: 1,
-       allow: 2
+ 
+     function cm(mm) {
+       const xm = Xm(mm);
+       return "string" === typeof xm ? xm : gm({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: gm(xm)
+         }
+       })
```

#### 74. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4844` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1061) · [Before (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4844)

```diff
-   42820: (mm, Hm, Um) => {
+   10870: (mm, xm, Qm) => {
```

#### 75. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4852` → after: `L1068-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1068-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1068-L1070) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4852)

```diff
-     const dm = /^alloc_failed (\d+) bytes$/;
+     const am = {
+       reason: "matchNotKept"
+     };
```

#### 76. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4854-L4855` → after: `L1072-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1072-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1072-L1073) · [Before (L4854-L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4854-L4855)

```diff
-     function xm(mm, Hm) {
-       return Am(mm, Hm) ? `trap=alloc_failed ${Hm} bytes` : `trap=${mm}`
+     function Xm(mm) {
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 77. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4858-L4859` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1080-L1081) · [Before (L4858-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4858-L4859)

```diff
-     function Am(mm, Hm) {
-       return "unreachable" === mm && Hm > 0
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
```

#### 78. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4862-L4869` → after: `L1087-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1087-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1087-L1135) · [Before (L4862-L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4862-L4869)

```diff
-     function Dm(mm, Hm, Um) {
-       const dm = function(mm) {
-         return mm instanceof WebAssembly.RuntimeError ? /unreachable/i.test(mm.message) ? "unreachable" : /out of bounds/i.test(mm.message) ? "out_of_bounds" : "runtime_error" : (mm instanceof RangeError || mm instanceof Error && "InternalError" === mm.name) && /call stack|recurs … [truncated]
-       }(mm);
-       if ("unreachable" !== dm) return {
-         kind: dm,
-         panic: null,
-         refusedBytes: 0
+     function em(mm) {
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
+     }
+   },
+   8682: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
+       e: () => nm,
+       f: () => Xm,
+       j: () => ym,
+       m: () => em,
+ ... (33 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4871-L4877` → after: `L1137-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1137-L1139) · [Before (L4871-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4871-L4877)

```diff
-       const xm = Hm(),
-         Am = Um();
-       return {
-         kind: dm,
-         panic: Am > 0 ? null : xm,
-         refusedBytes: Am
-       }
+ 
+     function bm(mm) {
+       return Km.includes(mm)
```

#### 80. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4882` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/152.js#L1143) · [Before (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/152.js#L4882)

```diff
-       return mm.replace(/\s*\n\s*/g, " / ").slice(0, Bm)
+       return ym.includes(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [150, 153];
+ export const ids = [151, 153];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   45402: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       LobbyManageView: () => KH
+   13721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       d: () => Ym,
+       f: () => nm,
+       h: () => Km,
+       i: () => ym,
+       j: () => Fm,
+       n: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L14-L15) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L8-L34)

```diff
-     var dm = Um(50),
-       xm = Um(1972),
-       Am = Um(43486),
-       Dm = Um(4989),
-       Bm = Um(4996),
-       Pm = Um(43335),
-       Lm = Um(1319),
-       Fm = Um.n(Lm),
-       hm = Um(1471),
-       bm = Um(40085),
-       am = Um(1844),
-       km = Um(1957),
-       Rm = Um(1147);
-     var lm = Um(2755),
-       Im = Um(3994),
-       Nm = Um(1946),
- ... (11 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L37-L47` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L18) · [Before (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L37-L47)

```diff
-       let {
-         status: Hm
-       } = mm;
-       return (0, Zm.jsx)("span", {
-         className: Fm()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Hm.ok
-         }),
-         children: (0, Zm.jsx)(tm.d, {
-           text: Hm.text
-         })
-       })
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L51-L87` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L22) · [Before (L51-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L51-L87)

```diff
-       let {
-         names: Hm,
-         cap: Um,
-         filterFrom: xm,
-         moreLabel: Am,
-         reveal: Dm = null,
-         renderRow: Bm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, hm.I)(), [Lm, Fm] = (0, dm.useState)(!1), [bm, km] = (0, dm.useState)(""), Rm = Lm || null !== Dm && Hm.indexOf(Dm) >= Um, lm = (Rm || Hm.length <= Um) && null !== xm && Hm.length > xm, Nm = bm.trim().toLowerCase();
-       let sm = Rm ? Hm : Hm.slice(0, Um);
-       return lm && "" !== Nm && (sm = sm.filter((mm => mm.toLowerCase().includes(Nm)))), (0, Zm.jsxs)(Zm.Fragment, {
-         children: [lm && (0, Zm.jsx)(jm.b, {
-           className: "LobbyManageFilter",
-           placeholderText: Pm("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L91-L137` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L27-L32) · [Before (L91-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L91-L137)

```diff
-       let {
-         value: Hm,
-         placeholder: Um,
-         ariaLabel: xm,
-         maxLength: Am,
-         wide: Dm = !1,
-         onSave: Bm
-       } = mm;
-       const Pm = (0, dm.useRef)(null),
-         [Lm, hm] = (0, dm.useState)(0),
-         bm = (0, dm.useRef)(!0),
-         am = (0, dm.useRef)(null),
-         km = (0, dm.useRef)({
-           value: Hm,
-           onSave: Bm
-         });
- ... (31 more removed lines; see GitHub link above)
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
+     }
+     let cm = 0;
+ 
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L148-L193` → after: `L36-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L36-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L36-L69) · [Before (L148-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L148-L193)

```diff
-       var Hm, Um, Am, Dm;
-       let {
-         name: Bm,
-         place: Lm,
-         openedIn: Fm,
-         isYou: bm,
-         manage: km,
-         hiddenNames: Rm,
-         zIndex: lm
-       } = mm;
-       const {
-         t: Im,
-         selectedLanguage: tm
-       } = (0, hm.I)(), [jm, nm] = (0, dm.useState)(null), {
-         state: om
-       } = km, um = `player:${Bm}`, Tm = (0, sm.j)(Lm, null !== om.gamemodes), em = km.statusOf(um), Sm = km.isPending(um), rm = (0, Pm.e)(), gm = Date.now(), ym = mm => {
- ... (30 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
+     }
+ 
+     function em(mm) {
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   42260: (mm, xm, Qm) => {
+     function am(mm) {
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L195-L352` → after: `L71-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L71-L138) · [Before (L195-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L195-L352)

```diff
-       } else "banned" === Lm.section ? null !== Lm.bannedAt && (im = (0, Xm.f)(Im, tm.code, "lobbyManage:bannedAgo", Lm.bannedAt, gm)) : "banned" === Fm && (im = Im("lobbyManageEntry:unbanned"));
-       return (0, Zm.jsx)("div", {
-         className: "LobbyManagePlayerRow",
-         "data-lobby-manage-row": Bm,
-         children: (0, Zm.jsxs)(pm.f, {
-           playerSocialPreview: Gm,
-           isFriend: fm,
-           onFriendRemoved: mm => {
-             qm.d.removeFriendFromState(mm)
-           },
-           status: im,
-           opensProfileCard: !bm && (0, Mm.m)(!0, Bm, Rm),
-           zIndex: lm,
-           children: [null !== jm && (0, Zm.jsxs)("div", {
-             className: "LobbyManageButtons",
-             children: ["ban" === jm.kind && (0, Zm.jsxs)(Nm.N, {
- ... (142 more removed lines; see GitHub link above)
+       }
+       get open() {
+         return null !== this.startMs && !this.over
+       }
+       start(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
+         return null === this.startMs && !this.over && (this.startMs = mm, this.step = Qm, this.stepAtMs = mm, xm || this.show(mm), !0)
+       }
+       reach(mm, xm) {
+         !this.open || Xm.indexOf(mm) <= Xm.indexOf(this.step) || (this.step = mm, this.stepAtMs = xm, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(xm - this.visibleFromMs, 0), this.visibleFromMs = xm, this.gap.restart(xm)))
+       }
+       pageShown(mm) {
+         this.open && null === this.visibleFromMs && this.show(mm)
+       }
+       done() {
+         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L354` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L140-L149) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L354)

```diff
-     var Tm = Um(4007);
+   },
+   42331: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       d: () => cm,
+       h: () => gm,
+       l: () => Om
+     });
+     var am = Qm(898),
+       Xm = Qm(4214);
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L357-L362` → after: `L152-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L152-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L152-L177) · [Before (L357-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L357-L362)

```diff
-       var Hm, Um, xm, Am;
-       let {
-         manage: Dm,
-         focusRequest: Bm,
-         onFocused: Pm
-       } = mm;
+       const xm = mm.endsWith(am.k);
+       return {
+         text: (xm ? mm.slice(0, -am.k.length) : mm) || null,
+         dropsCache: xm
+       }
+     }
+     const nm = "Either your internet isn't working or this is a bug.";
+ 
+     function gm(mm, xm) {
+       const Qm = cm(mm);
+       return null !== Qm.name && "" === am.c[Qm.name].text && null !== xm ? xm : Qm.reason
+     }
+     const Ym = "You were removed from the game.";
+ 
+     function cm(mm) {
+       var xm;
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L364-L378` → after: `L179-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L179-L183) · [Before (L364-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L364-L378)

```diff
-         t: Lm
-       } = (0, hm.I)(), Fm = (0, lm.h)("players"), bm = (0, lm.h)("hiddenPlayerNames"), km = (0, dm.useRef)(null), {
-         state: Rm
-       } = Dm, pm = null === Fm.localId ? null : null !== (Hm = null === (Um = Fm.byId[Fm.localId]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : null, [Mm] = (0, dm.useState)((() => (0, sm.u)(Rm, pm))), Km = (0, sm.q)(Mm, Rm, pm), [Qm, qm] = (0, dm.useState)(!1), c … [truncated]
-       (0, dm.useEffect)((() => {
-         var mm, Hm;
-         if (null === Bm) return;
-         const Um = null === (mm = km.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(Bm.name)}"]`);
-         null === Um || void 0 === Um || Um.scrollIntoView({
-           block: "center"
-         }), null === Um || void 0 === Um || null === (Hm = Um.querySelector(".ProfilePreview")) || void 0 === Hm || Hm.focus({
-           preventScroll: !0
-         }), Pm(Bm.seq)
-       }), [null === Bm || void 0 === Bm ? void 0 : Bm.seq]);
-       const tm = mm => (Hm, Um) => (0, Zm.jsx)(um, {
+         text: gm,
+         canReconnect: cm = !1
+       } = am.c[Om], Km = mm === am.c.outdatedVersion.code || mm === am.c.loadRecaptchaError.code;
+       return {
+         code: mm,
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L380-L479` → after: `L185-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L185-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L185-L232) · [Before (L380-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L380-L479)

```diff
-         place: (0, sm.d)(Rm, Hm),
-         openedIn: mm,
-         isYou: Hm === pm,
-         manage: Dm,
-         hiddenNames: bm,
-         zIndex: Um
-       }, Hm);
-       return (0, Zm.jsxs)("div", {
-         ref: km,
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [Km.here.length > 0 && (0, Zm.jsxs)(Tm.c, {
-           className: "LobbyManageBox",
-           children: [(0, Zm.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, Zm.jsx)(Im.f, {
-               label: Lm("lobbyManage:here"),
- ... (84 more removed lines; see GitHub link above)
+         reason: "" !== gm ? gm : null !== Qm && void 0 !== Qm ? Qm : mm === am.c.gameOrPluginKick.code ? Ym : `Code: ${mm}`,
+         canReconnect: cm,
+         automaticallyReconnect: (0, Xm.v)(mm),
+         requiresRefresh: Km
+       }
+     }
+   },
+   42373: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+ ... (32 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L490-L492` → after: `L235-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L235-L243) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L490-L492)

```diff
-     function fm(mm) {
-       const Hm = new Set;
-       for (const Um of mm) Hm.add(Um.toLowerCase());
+     function Km() {
+       if (null === nm) {
+         const mm = Om();
+         nm = mm, mm.then((xm => {
+           nm === mm && (gm = xm)
+         }), (() => {
+           nm === mm && (nm = null)
+         }))
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L498-L607` → after: `L423-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L423-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L423-L492) · [Before (L498-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L498-L607)

```diff
-       let {
-         state: xm,
-         lobbyName: Am,
-         listed: Dm,
-         isListed: Bm,
-         qN: Pm,
-         ZC: Lm,
-         statusOf: Fm
-       } = mm;
-       const {
-         t: bm,
-         selectedLanguage: am
-       } = (0, hm.I)(), km = (0, qm.l)(), Rm = (0, lm.h)("players"), Nm = null === Rm.localId ? null : null !== (Hm = null === (Um = Rm.byId[Rm.localId]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : null, sm = (0, dm.useMemo)((() => (0, Em.j)(km.friends, Am, xm.her … [truncated]
-         let {
-           refused: Hm,
-           listed: Um,
- ... (94 more removed lines; see GitHub link above)
+       const [, am, Xm] = null !== (xm = /^panicked at (\S+?:\d+:\d+):?\s*(.*)/.exec(mm)) && void 0 !== xm ? xm : [];
+       return void 0 === am || void 0 === Xm ? {
+         at: "unknown",
+         words: "withheld"
+       } : {
+         at: am.slice(-Dm),
+         words: (null !== (Qm = Zm(Xm)) && void 0 !== Qm ? Qm : "withheld").slice(0, um)
+       }
+     }
+     let om = !1;
+     var Sm = Qm(8528),
+       Tm = Qm(42251),
+       rm = Qm(42260),
+       dm = Qm(42268),
+       sm = Qm(4214),
+       Gm = Qm(2491);
+ ... (54 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L612-L613` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L602-L604) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L612-L613)

```diff
-         manage: Hm,
-         listing: Um
+         backend: Xm,
+         adPreload: Om,
+         coreRecycles: nm
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L631` → after: `L607-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L607-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L607-L624) · [Before (L616-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L616-L631)

```diff
-         t: dm
-       } = (0, hm.I)(), Am = (mm, Um) => ((0, xm.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: mm
-       }), Hm.send({
-         type: "setListing",
-         field: mm,
-         value: Um
-       }, `listing:${mm}`)), Dm = mm => {
-         const Um = Hm.statusOf(`listing:${mm}`);
-         return Um && !Um.ok && (0, Zm.jsx)("div", {
-           className: "LobbyManageFieldError",
-           children: (0, Zm.jsx)(Cm, {
-             status: Um
-           })
-         })
+         kind: Ym,
+         code: cm,
+         site: Km,
+         fatal: em,
+         details: Fm
+       } = mm;
+       if (!em)
+         if (null === am || (0, ym.b)(am.errorKind) || Lx.has(am.dedupe)) {
+           if (zx >= qx) return;
+           zx++
+         } else Lx.add(am.dedupe);
+       const bm = {
+         ...Fm,
+         kind: Ym,
+         code: cm,
+         site: Km,
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L633-L671` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L626) · [Before (L633-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L633-L671)

```diff
-       return (0, Zm.jsxs)(Tm.c, {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, Zm.jsx)(Im.f, {
-           label: dm("lobbyManage:inWorldsList")
-         }), (0, Zm.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, Zm.jsx)("div", {
-             className: "SliderText",
-             children: dm("lobbyManage:description")
-           }), (0, Zm.jsx)(om, {
-             value: Um.description,
-             ariaLabel: dm("lobbyManage:description"),
-             wide: !0,
-             onSave: mm => Am("description", mm)
-           })]
-         }), Dm("description"), (0, Zm.jsxs)("div", {
- ... (23 more removed lines; see GitHub link above)
+       Om && (bm.adPreload = "true"), nm > 0 && (bm.coreRecycles = String(nm)), null !== am && (bm.errorKind = am.errorKind, bm.fingerprint = am.fingerprint), xm instanceof Error && "string" === typeof xm.stack && (bm.causeStack = xm.stack.slice(0, 2e3)), (0, gm.zD)(AQ(mm, xm), bm … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L675-L716` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L631-L632) · [Before (L675-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L675-L716)

```diff
-       let {
-         value: Hm,
-         ariaLabel: Um,
-         onSave: xm
-       } = mm;
-       const Am = (0, dm.useRef)(null),
-         Dm = (0, dm.useRef)({
-           value: Hm,
-           onSave: xm
-         });
-       Dm.current = {
-         value: Hm,
-         onSave: xm
-       };
-       const Bm = (0, dm.useRef)(null),
-         Pm = (0, dm.useRef)(!1),
- ... (26 more removed lines; see GitHub link above)
+       const xm = Hx;
+       return Hx = mm, xm
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L720-L734` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L637-L638) · [Before (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L720-L734)

```diff
-       let {
-         manage: Hm
-       } = mm;
-       const {
-         lobbyName: Um,
-         shownLobbyName: dm
-       } = (0, lm.h)("connectedGame");
-       return Hm.state.you.canSetVisibility && null !== Um ? (0, Zm.jsx)(HH, {
-         manage: Hm,
-         lobbyName: Um,
-         worldCode: null !== dm && void 0 !== dm ? dm : Um
-       }, Um) : (0, Zm.jsx)(UH, {
-         manage: Hm,
-         lobbyName: null !== Um && void 0 !== Um ? Um : ""
-       })
+       const xm = xQ;
+       return xQ = mm, xm
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L738` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L645) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L738)

```diff
-       return mm.map((mm => mm.toLowerCase())).sort().join(",")
+       aQ = mm
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L742-L881` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L649) · [Before (L742-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L742-L881)

```diff
-       var Hm;
-       let {
-         manage: Um,
-         lobbyName: Am,
-         worldCode: Dm
-       } = mm;
-       const {
-         t: Bm
-       } = (0, hm.I)(), {
-         settings: Pm,
-         loading: Lm,
-         change: Fm,
-         retry: bm,
-         refresh: am
-       } = (0, rm.i)(Am), Rm = (0, qm.l)(), {
-         state: lm
- ... (124 more removed lines; see GitHub link above)
+       XQ = mm
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L885-L952` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L653) · [Before (L885-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L885-L952)

```diff
-       var Hm;
-       let {
-         manage: Um,
-         lobbyName: dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, hm.I)(), {
-         state: Dm
-       } = Um, Bm = (0, Pm.e)(), Lm = null !== (Hm = Dm.whitelist) && void 0 !== Hm ? Hm : [];
-       return (0, Zm.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Zm.jsxs)(Tm.c, {
-           className: "LobbyManageBox",
-           children: [(0, Zm.jsx)(Im.f, {
-             label: Am("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       OQ = mm
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L954-L966` → after: `L655-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L655-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L655-L837) · [Before (L954-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L954-L966)

```diff
-     var dH = Um(11135),
-       xH = Um(1822);
-     const AH = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const DH = (0, dm.memo)((function(mm) {
-       var Hm;
-       let {
-         rule: Um,
-         value: dm,
-         status: xm,
-         pending: Am,
-         hiddenNames: Dm,
-         hG: Bm,
-         onAction: Pm
+     const vQ = {
+         crash: "wasm_load",
+         unsupported: "wasm_load",
+         model: "wasm_load",
+         join: "matchmake_failed",
+         pageJoin: null,
+         coreError: null,
+         meshHeap: null,
+         recovered: null,
+         unstreamedLoad: null,
+         modelLate: null,
+         worldgenLoad: null,
+         texturePackLoad: null,
+         texturePackKeptOut: null,
+         terrainTexture: null,
+         previewAnimations: null,
+ ... (167 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L969-L982` → after: `L867-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L867-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L867-L1003) · [Before (L969-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L969-L982)

```diff
-         t: Lm
-       } = (0, hm.I)(), Fm = mm => Bm(Um, mm), bm = (mm, Hm) => {
-         Pm(Um, mm, Hm)
-       }, am = (0, Xm.c)(Lm, Um.label, Dm), km = Um.info ? (0, Xm.c)(Lm, Um.info, Dm) : void 0, Rm = Um.placeholder ? (0, Xm.c)(Lm, Um.placeholder, Dm) : void 0, lm = (null !== (Hm = Um.options) && void 0 !== Hm ? Hm : []).map((mm => ({
-         value: mm.value,
-         label: (0, Xm.c)(Lm, mm.label, Dm)
-       }))), Im = Math.max(0, ...lm.map((mm => function(mm) {
-         let Hm = 0;
-         for (const Um of mm) Hm += AH.test(Um) ? 2 : 1;
-         return Hm
-       }(mm.label)))), sm = xm && (0, Zm.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, Zm.jsx)(Cm, {
-           status: xm
+         reportOffGameLoss: xm
+       } = await Qm.e(359).then((() => Qm(45676)));
+       for (const Qm of mm) xm(Qm);
+       FQ = !0
+     }
+ 
+     function hQ(mm) {
+       let {
+         noGraphics: xm,
+         help: Qm
+       } = mm;
+       return void 0 === xm ? null : `${xm}:${Qm.slice(Qm.indexOf(":")+1)}`
+     }
+ 
+     function UQ(mm, xm) {
+       return null === xm ? mm : {
+ ... (121 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L984-L1021` → after: `L1005-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1005-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1005-L1104) · [Before (L984-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L984-L1021)

```diff
-       }), pm = (0, Zm.jsxs)("div", {
-         className: "SliderText",
-         children: [am, void 0 !== km && (0, Zm.jsx)(xH.c, {
-           className: "SettingsTextInputCircleInfo",
-           hoverInfo: km
-         })]
-       });
-       return "toggle" === Um.kind ? (0, Zm.jsxs)(Zm.Fragment, {
-         children: [(0, Zm.jsx)(dH.c, {
-           label: am,
-           checked: !0 === dm,
-           circleInfoText: km,
-           disabled: Am,
-           onClick: Fm
-         }), sm]
-       }) : "choice" === Um.kind && lm.length <= 3 ? (0, Zm.jsxs)(Zm.Fragment, {
- ... (22 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function iQ(mm, xm) {
+       const Qm = {
+           ...mm
+         },
+         am = "link_read" === mm.twinsCall ? (0, Tm.U)(xm) : null;
+       return null !== am && (Qm.twinsProgram = am), WQ(Qm)
+     }
+ 
+     function WQ(mm) {
+       const xm = (0, cm.f)();
+       return null !== xm && (mm.gpuFamily = xm), mm
+     }
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1023-L1030` → after: `L1106-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1106-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1106-L1120) · [Before (L1023-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1023-L1030)

```diff
-         }), ("number" === Um.kind || "text" === Um.kind) && (0, Zm.jsx)(om, {
-           value: null === dm ? "" : String(dm),
-           placeholder: Rm,
-           ariaLabel: am,
-           onSave: mm => {
-             const Hm = mm.trim(),
-               dm = Number(Hm);
-             return Fm("number" === Um.kind && "" !== Hm && Number.isFinite(dm) ? dm : Hm)
+         }))
+       }
+       void 0 !== nm && ym.push(`memory=${nm}`);
+       const em = mm.error instanceof aa;
+       return ZQ({
+         kind: "crash",
+         code: Ym,
+         site: mm.site,
+         fatal: Xm,
+         message: [...ym, Km].join("; "),
+         details: {
+           ...cm,
+           ...Om,
+           ...void 0 === nm ? {} : {
+             memoryStep: nm
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1032-L1064` → after: `L1122-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1122-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1122-L1124) · [Before (L1032-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1032-L1064)

```diff
-         }), "action" === Um.kind && (0, Zm.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [lm.length > 3 && (0, Zm.jsx)(cm.d, {
-             options: lm,
-             value: {
-               value: "",
-               label: null !== Rm && void 0 !== Rm ? Rm : am
-             },
-             disabled: Am,
-             revealOnOpen: !0,
-             onChange: mm => {
-               bm(mm.value)
-             }
-           }), lm.length > 0 && lm.length <= 3 && lm.map((mm => (0, Zm.jsx)(Nm.e, {
-             className: "SmallTextLight",
-             disabled: Am,
- ... (17 more removed lines; see GitHub link above)
+         },
+         error: mm.error,
+         screen: em ? Oa("graphicsLost") : void 0 !== nm ? Oa("memory") : Qa(mm.error, Ym)
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1066` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1126) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1066)

```diff
-     }));
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1068` → after: `L1128-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1128-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1128-L1140) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1068)

```diff
-     function BH(mm) {
+     function Qa(mm, xm) {
+       if (!(mm instanceof Jx.d) && (0, Dx.f)(mm) && (0, Nm.isMobileAndIOS)() && !(0, Um.isDiscordClient)()) return {
+         text: (0, ux.g)({
+           code: xm
+         }, (0, Nm.isMobileApp)(), Nm.featureFlags.useDiscord),
+         reload: !0,
+         stillBlocked: null
+       }
+     }
+     class aa extends Error {}
+ 
+     function Xa(mm, xm, Qm) {
+       var am;
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1070-L1073` → after: `L1142-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1142-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1142-L1198) · [Before (L1070-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1070-L1073)

```diff
-         names: Hm,
-         pending: Um,
-         onAction: xm
-       } = mm;
+         details: Xm = {},
+         stillNone: Om = !1,
+         facts: nm
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const gm = Oa(mm, Om);
+       return ZQ({
+         kind: "unsupported",
+         code: xm,
+         site: Sx,
+         fatal: !0,
+         message: Qm,
+         details: {
+           ...Xm,
+           cause: mm,
+           status: xm
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1075-L1078` → after: `L1200-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1200-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1200-L1237) · [Before (L1075-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1075-L1078)

```diff
-         t: Am
-       } = (0, hm.I)(), Dm = (0, dm.useRef)(null), [Bm, Pm] = (0, dm.useState)(""), Lm = () => {
-         const mm = Bm.trim();
-         "" !== mm && (xm(mm, "add"), Dm.current && (Dm.current.value = ""), Pm(""))
+         step: xm,
+         outcome: Qm,
+         tries: am,
+         detail: Xm,
+         details: Om = {}
+       } = mm, nm = "load" === mm.step ? {
+         stage: mm.stage,
+         ...mm.oom ? {
+           oom: "true"
+         } : {}
+       } : {};
+       return ZQ({
+         kind: "recovered",
+         code: Ya(mm),
+         site: Sx,
+         fatal: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1080-L1117` → after: `L1239-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1239-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1239-L1261) · [Before (L1080-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1080-L1117)

```diff
-       return (0, Zm.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [Hm.map((mm => (0, Zm.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, Zm.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: mm
-           }), (0, Zm.jsx)(Nm.e, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: Am("lobbyManage:removeName", {
-               name: mm
-             }),
-             disabled: Um,
-             onClick: () => {
-               xm(mm, "remove")
-             },
- ... (22 more removed lines; see GitHub link above)
+       null === (0, pm.s)() ? (0, pm.j)(Qm) : Qm()
+     }
+ 
+     function Ka(mm) {
+       return ZQ({
+         kind: "recovered",
+         code: "WEBGPU-unknownLimits",
+         site: px,
+         fatal: !1,
+         message: "WebGPU dropped required limits the browser doesn't name",
+         details: {
+           limits: mm.join(",")
+         }
+       })
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1129-L1138` → after: `L1266-L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1266-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L1266-L3413) · [Before (L1129-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1129-L1138)

```diff
-       return PH.map((Um => {
-         let {
-           group: dm,
-           title: xm
-         } = Um;
-         const Am = mm.filter((mm => mm.group === dm && void 0 === mm.parent)).map((Um => {
-           const dm = !0 === Hm(Um) ? mm.filter((mm => mm.parent === Um.key)) : [];
-           return {
-             rule: Um,
-             children: dm
+       if ((0, yx.e)((0, pm.s)())) {
+         const {
+           game: Qm,
+           plain: am,
+           webgl1: Xm
+         } = bx(mm, xm);
+         ba("gl_open_probe", `${"webgl"===mm?"first version ":""}game options ${Qm}, plain ${am}, first version ${Xm}`)
+       }
+     }
+ 
+     function Fa() {
+       const mm = (0, yx.k)((0, pm.s)());
+       null !== mm && ba("gl_open_back", `${mm.how}, ${mm.after}`)
+     }
+ 
+     function ba(mm, xm) {
+ ... (2132 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1146` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3416) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1146)

```diff
-       }))
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1150-L1161` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3420) · [Before (L1150-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1150-L1161)

```diff
-       return mm.flatMap((mm => {
-         let {
-           items: Hm
-         } = mm;
-         return Hm.flatMap((mm => {
-           let {
-             rule: Hm,
-             children: Um
-           } = mm;
-           return [Hm, ...Um]
-         }))
-       }))
+       return new Am(`presentation refused ${om(mm)}`)
```

#### 36. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1165-L1244` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3424) · [Before (L1165-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1165-L1244)

```diff
-       let {
-         manage: Hm,
-         rowsShown: Um
-       } = mm;
-       const {
-         t: Am
-       } = (0, hm.I)(), Dm = (0, lm.h)("hiddenPlayerNames"), {
-         rules: Bm
-       } = Hm.state, Lm = (0, Pm.e)(), Fm = mm => {
-         const Hm = Lm.get(mm.key);
-         return void 0 === Hm ? mm.value : Hm
-       }, bm = LH(Bm, Fm), [am] = (0, dm.useState)((() => FH(bm).map((mm => mm.key)))), km = Um === 1 / 0 ? null : new Set(am.slice(0, Um)), Rm = mm => null === km || km.has(mm.key), {
-         hold: Nm
-       } = Lm, sm = (0, dm.useCallback)(((mm, Um) => {
-         (0, xm.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (64 more removed lines; see GitHub link above)
+       return mm.startsWith("data:") ? `${mm.slice(0,Math.min(Math.max(mm.indexOf(","),5),64))},...` : mm
```

#### 37. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1246-L1247` → after: `L3426-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3426-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3426-L3439) · [Before (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1246-L1247)

```diff
-     var bH = Um(39830),
-       aH = Um(39828);
+   },
+   42361: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm,
+       h: () => Om,
+       k: () => Km,
+       m: () => gm,
+       q: () => cm,
+       s: () => Ym
+     });
+     var am = Qm(4176),
+       Xm = Qm(6875);
+     const Om = 2147483648,
+       nm = 1073741824;
```

#### 38. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1250-L1268` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3442) · [Before (L1250-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1250-L1268)

```diff
-       let {
-         sectionRef: Hm,
-         held: Um,
-         heading: dm,
-         children: xm
-       } = mm;
-       return (0, Zm.jsxs)("section", {
-         ref: Hm,
-         className: "ScrollSection",
-         "data-pad-initial-area": Um || void 0,
-         children: [dm && (0, Zm.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": Um || void 0,
-           "data-pad-unavailable": Um || void 0,
-           children: (0, Zm.jsx)(Im.f, {
-             label: dm
- ... (3 more removed lines; see GitHub link above)
+       return mm.startsWith("data:")
```

#### 39. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1319-L1328` → after: `L3447-L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3447-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3447-L3466) · [Before (L1319-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1319-L1328)

```diff
-         page: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, hm.I)(), dm = lH[Hm];
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [(0, Zm.jsx)(am.d, {
-           name: dm.icon
-         }), " ", Um(dm.title)]
-       })
+         onTableFailed: xm,
+         packUrl: Qm
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       cm().catch((mm => {
+         null === xm || void 0 === xm || xm(mm)
+       }));
+       const am = async xm => (await cm()).fileUrl((xm & ~Om) >>> 0, mm);
+       return {
+         startup: [],
+         url: async mm => {
+           if (Qm && 0 === (mm & Om)) {
+             const xm = await cm(),
+               am = xm.filePackName(mm),
+               Xm = null === am || "lifeform" === xm.fileSource(mm) ? null : Qm(am);
+             if (null !== Xm) return Xm
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1331-L1423` → after: `L3469-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3469-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3469-L3475) · [Before (L1331-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1331-L1423)

```diff
-     function pH(mm) {
-       var Hm;
-       const {
-         t: Um
-       } = (0, hm.I)(), {
-         pages: Am,
-         landing: Dm
-       } = mm, Bm = (0, dm.useRef)(null), Pm = (0, dm.useRef)(null), Lm = (0, dm.useRef)(null), [am] = (0, dm.useState)(null !== (Hm = null === Dm || void 0 === Dm ? void 0 : Dm.page) && void 0 !== Hm ? Hm : null), km = null !== am && Am.includes(am) ? [am, ...Am.filter((mm => mm  … [truncated]
-         const Hm = FH(LH(mm.manage.state.rules, (mm => mm.value)));
-         return Math.max(1, Math.ceil(Hm.length / IH))
-       })), Im = km.flatMap((mm => "rules" === mm ? Array(lm).fill(mm) : [mm])), Nm = function(mm, Hm) {
-         const [Um, xm] = (0, dm.useState)(mm), Am = Um >= Hm;
-         return Am && Um !== 1 / 0 && xm(1 / 0), (0, dm.useLayoutEffect)((() => {
-           if (Am) return;
-           let mm = !0;
-           return (0, Rm.g)().then((() => {
- ... (77 more removed lines; see GitHub link above)
+     function cm() {
+       return Qm.e(60).then((() => Qm(45712)))
+     }
+     async function Km(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+       return mm.startsWith("data:") ? (0, Xm.b)(mm.slice(mm.indexOf(",") + 1), xm) : (0, am.C)(mm, {
+         spare: xm
```

#### 41. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1428-L1431` → after: `L3521-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3521-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3521-L3524) · [Before (L1428-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1428-L1431)

```diff
-       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.page) ? null : {
-         page: mm.page,
-         seq: mm.seq
-       }
+       const xm = cm;
+       if (mm.byteLength < xm + 8) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) !== Xm
```

#### 42. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1435-L1460` → after: `L3528-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3528-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3528-L3531) · [Before (L1435-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1435-L1460)

```diff
-       let {
-         leaderboard: Hm
-       } = mm;
-       const Um = (0, Pm.b)(),
-         Lm = (0, Bm.j)((0, Am.e)()),
-         Fm = (0, Dm.j)(),
-         [hm, bm] = (0, dm.useState)((() => MH(Fm))),
-         [am, km] = (0, dm.useState)(null);
-       return (0, dm.useEffect)((() => {
-         null === Fm && (0, xm.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, dm.useEffect)((() => {
-         null !== Fm && (bm((mm => (null === mm || void 0 === mm ? void 0 : mm.seq) === Fm.seq ? mm : MH(Fm))), void 0 !== Fm.focusName && "players" === Fm.page ? km({
-           name: Fm.focusName,
- ... (10 more removed lines; see GitHub link above)
+       const xm = cm;
+       if (mm.byteLength < xm + 12) return !1;
+       const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
+       return Qm.getUint32(xm, !0) === am && Qm.getUint32(xm + 4, !0) === Om && Qm.getUint32(xm + 8, !0) === gm
```

#### 43. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1463` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3534) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1463)

```diff
-   43111: (mm, Hm, Um) => {
+   42145: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1465-L1466` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3536-L3539) · [Before (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1465-L1466)

```diff
-       e: () => Fm,
-       h: () => Pm
+       d: () => Xm,
+       h: () => Km,
+       j: () => nm,
+       l: () => Ym
```

#### 45. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1468-L1472` → after: `L3541-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3541-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3541-L3550) · [Before (L1468-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1468-L1472)

```diff
-     var dm = Um(1972),
-       xm = Um(2727),
-       Am = Um(2704);
-     const Dm = 1e4;
-     let Bm = 0;
+     var am = Qm(41938);
+     class Xm extends Error {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${mm}: the module trapped${Qm?" in an earlier call":""}: ${String(xm)}`, {
+           cause: xm
+         }), this.site = mm, this.trap = xm, this.earlier = Qm, this.name = "ModuleTrapError", xm instanceof Error && void 0 !== xm.stack && (this.stack = `${this.name}: ${this.message}\n${xm.stack}`)
+       }
+     }
+     const Om = new WeakMap;
```

#### 46. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1475-L1476` → after: `L3553-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3553-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3553-L3570) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1475-L1476)

```diff
-       const Hm = ++Bm;
-       return new Promise((Um => {
+       return Om.has(mm)
+     }
+ 
+     function gm(mm, xm) {
+       Om.has(mm) || Om.set(mm, xm)
+     }
+ 
+     function Ym(mm, xm) {
+       return !!(0, am.c)(xm) && (gm(mm, xm), !0)
+     }
+     const cm = [
+       ["error", mm => mm.error],
+       ["unhandledrejection", mm => mm.reason]
+     ];
+ 
+     function Km(mm, xm, Qm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1478-L1481` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3572) · [Before (L1478-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1478-L1481)

```diff
-             Pm(), clearTimeout(Lm), !1 === (null === Hm || void 0 === Hm ? void 0 : Hm.ok) && (0, dm.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: mm.type
-             }), Um(Hm)
+             gm(mm, Qm), Fm(), Ym(new Xm(xm, Qm))
```

#### 48. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1483-L1488` → after: `L3574-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3574-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3574-L3582) · [Before (L1483-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1483-L1488)

```diff
-           Pm = xm.c.subscribe("lobbyManage", (mm => {
-             const Um = function(mm, Hm) {
-               var Um;
-               return null !== (Um = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === Hm))) && void 0 !== Um ? Um : null
-             }(mm, Hm);
-             null !== Um && Bm(Um)
+           ym = mm => {
+             mm instanceof WebAssembly.RuntimeError ? Km(mm) : (Fm(), Ym(mm))
+           },
+           em = cm.map((mm => {
+             let [xm, Qm] = mm;
+             return [xm, mm => {
+               const xm = Qm(mm);
+               (0, am.c)(xm) && Km(xm)
+             }]
```

#### 49. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1490-L1547` → after: `L3584-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3584-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3584-L3592) · [Before (L1490-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1490-L1547)

```diff
-           Lm = setTimeout((() => {
-             Bm(null)
-           }), Dm);
-         Am.gameBridge.send("lobbyManage", {
-           ...mm,
-           requestId: Hm
-         })
-       }))
-     }
-     const Lm = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
-     class Fm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
-         this.onChange = mm, this.sendAction = Hm, this.pending = new Map, this.statuses = new Map
- ... (42 more removed lines; see GitHub link above)
+           Fm = () => {
+             for (const [mm, xm] of em) null === nm || void 0 === nm || nm.removeEventListener(mm, xm)
+           };
+         for (const [mm, xm] of em) null === nm || void 0 === nm || nm.addEventListener(mm, xm);
+         let bm;
+         try {
+           bm = Qm()
+         } catch (Vm) {
+           return void ym(Vm)
```

#### 50. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1549-L1552` → after: `L3594-L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3594-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3594-L3597) · [Before (L1549-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1549-L1552)

```diff
-       }
-       isPending(mm) {
-         return this.pending.has(mm)
-       }
+         bm.then((mm => {
+           Fm(), Om(mm)
+         }), ym)
+       }))
```

#### 51. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1555` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3600) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1555)

```diff
-   43481: (mm, Hm, Um) => {
+   42251: (mm, xm, Qm) => {
```

#### 52. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1557-L1558` → after: `L3602-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3602-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3602-L3620) · [Before (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1557-L1558)

```diff
-       c: () => Am,
-       f: () => Dm
+       A: () => lm,
+       C: () => km,
+       E: () => Am,
+       F: () => Zm,
+       J: () => Rm,
+       L: () => ax,
+       N: () => Qx,
+       R: () => Xx,
+       U: () => Um,
+       V: () => pm,
+       W: () => hm,
+       b: () => Im,
+       e: () => Em,
+       h: () => Hm,
+       k: () => zm,
+       o: () => jm,
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1560-L1561` → after: `L3622-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3622-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3622-L3661) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1560-L1561)

```diff
-     var dm = Um(151),
-       xm = Um(1471);
+     var am = Qm(896),
+       Xm = Qm(8532),
+       Om = Qm(42254),
+       nm = Qm(42260);
+     const gm = 1,
+       Ym = 18,
+       cm = 19,
+       Km = 20,
+       ym = 21,
+       em = 22,
+       Fm = 25,
+       bm = 23,
+       Vm = 24,
+       Dm = {
+         [gm]: "link",
+         2: "draw",
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1564-L1568` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3664) · [Before (L1564-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1564-L1568)

```diff
-       return Hm.map((Hm => {
-         if ("string" === typeof Hm) return Hm;
-         const dm = "str" in Hm ? Hm.str : Hm;
-         return "string" === typeof dm ? dm : "entityName" in dm ? dm.entityName : "translationKey" in dm ? mm(dm.translationKey, (0, xm.v)(dm.params, Um)) : ""
-       })).join("")
+       return mm === Ym ? "program retry" : mm === gm ? "program link" : mm === ym ? "program link stall" : mm === em ? "program link pending" : mm === Fm ? "program preview link pending" : mm === cm || mm === Km || mm === bm || mm === Vm ? `program ${xm} ${Qm}` : "program"
```

#### 55. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1571-L1574` → after: `L3678-L3679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3678-L3679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3678-L3679) · [Before (L1571-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1571-L1574)

```diff
-     function Dm(mm, Hm, Um, Am, Dm) {
-       return Dm - Am < 6e4 ? mm(`${Um}JustNow`) : mm(Um, {
-         time: (0, dm.O)((0, xm.s)(Hm, Um), Am, Dm)
-       })
+     function Am(mm, xm) {
+       return mm !== Xm.I.RenderInternal ? null : xm === Pm ? "recovered" : xm === tm ? "failed" : null
```

#### 56. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1589-L1593` → after: `L3682-L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3682-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3682-L3723) · [Before (L1589-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1589-L1593)

```diff
-     function xm(mm, Hm, Um) {
-       const dm = mm.filter((mm => mm.name !== Hm)),
-         xm = dm.filter((mm => "none" === mm.role)).sort(((mm, Hm) => Hm.at - mm.at)),
-         Am = dm.filter((mm => "none" !== mm.role)).sort(((mm, Hm) => Um.indexOf(mm.role) - Um.indexOf(Hm.role) || Hm.at - mm.at));
-       return [...mm.some((mm => mm.name === Hm)) && null !== Hm ? [Hm] : [], ...[...xm, ...Am].map((mm => mm.name))]
+     function Zm(mm, xm) {
+       return void 0 !== mm && null !== xm && mm.includes("model code") ? `${xm} pack: ${mm}` : mm
+     }
+ 
+     function km(mm) {
+       return "recovered" === mm ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+     }
+     const om = {
+         0: "transform",
+         1: "object",
+         2: "instance batch",
+         3: "material",
+         4: "terrain part",
+         5: "particle system",
+         6: "geometry",
+         7: "texture",
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1597-L1603` → after: `L3727-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3727-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3727-L3737) · [Before (L1597-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1597-L1603)

```diff
-       const Um = mm.banned.map((mm => mm.name)),
-         dm = new Set(Um);
-       return {
-         here: xm(mm.here, Hm, mm.roles.map((mm => mm.role))),
-         away: mm.away.filter((mm => !dm.has(mm.name))).map((mm => mm.name)),
-         banned: Um
-       }
+       if (mm !== Xm.I.RenderSerialLinks || (255 & xm) !== Tm) return null;
+       const Qm = Gm(xm);
+       if (0 === Qm) return "twins_on";
+       const am = fm(Qm);
+       return null === am ? null : `twins_off_${am}`
+     }
+ 
+     function Um(mm) {
+       var xm;
+       const Qm = null === (xm = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== mm && void 0 !== mm ? mm : "")) || void 0 === xm ? void 0 : xm[1];
+       return null !== Qm && void 0 !== Qm ? Qm : null
```

#### 58. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1607-L1618` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3765) · [Before (L1607-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1607-L1618)

```diff
-       const dm = new Set([...mm.here, ...mm.away, ...mm.banned]),
-         xm = Am(Hm, Um),
-         Dm = Hm => {
-           const Um = xm[Hm].filter((mm => !dm.has(mm)));
-           for (const mm of Um) dm.add(mm);
-           return [...mm[Hm], ...Um]
-         };
-       return {
-         here: Dm("here"),
-         away: Dm("away"),
-         banned: Dm("banned")
-       }
+       return mm === Xm.I.RenderSerialLinks && (xm & (1 << Bm) - 1) === Qm ? xm >>> Bm : null
```

#### 59. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1622-L1637` → after: `L3769-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3769-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3769-L3927) · [Before (L1622-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1622-L1637)

```diff
-       const Um = mm.here.find((mm => mm.name === Hm));
-       if (Um) return {
-         section: "here",
-         player: Um
-       };
-       const dm = mm.banned.find((mm => mm.name === Hm));
-       if (dm) return {
-         section: "banned",
-         bannedAt: dm.at
-       };
-       const xm = mm.away.find((mm => mm.name === Hm));
-       return xm ? {
-         section: "away",
-         player: xm
-       } : {
-         section: "gone"
+       return mm === Xm.I.RenderSerialLinks && (255 & xm) === rm
+     }
+ 
+     function Mm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && (void 0 !== sm[255 & xm] || null !== pm(mm, xm, Im) || null !== pm(mm, xm, Em))
+     }
+     const im = {
+       8: "view",
+       9: "minute",
+       10: "loss"
+     };
+ 
+     function Wm(mm, xm) {
+       return mm === Xm.I.RenderSerialLinks && void 0 !== Nm[xm]
+     }
+ 
+ ... (143 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1640-L1647` → after: `L3930-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3930-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3930-L3931) · [Before (L1640-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1640-L1647)

```diff
-     const Pm = {
-       gamemode: !1,
-       roles: [],
-       fixedRole: null,
-       kick: !1,
-       ban: !1,
-       unban: !1
-     };
+     const mx = 2,
+       xx = new Map;
```

#### 61. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1650-L1651` → after: `L3934-L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3934-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3934-L3938) · [Before (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1650-L1651)

```diff
-       const Hm = mm.can.roles.filter((Hm => "none" !== Hm || "none" !== mm.role));
-       return Hm.some((Hm => Hm !== mm.role)) ? Hm : []
+       let {
+         group: xm,
+         instance: Qm
+       } = mm, am = xx.get(xm);
+       return void 0 === am && (am = [], xx.set(xm, am)), !am.includes(Qm) && (am.length >= mx || (am.push(Qm), !1))
```

#### 62. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1654-L1670` → after: `L3941-L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3941-L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3941-L3942) · [Before (L1654-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1654-L1670)

```diff
-     function Fm(mm, Hm) {
-       if ("banned" === mm.section) return {
-         ...Pm,
-         unban: !0
-       };
-       if ("gone" === mm.section) return Pm;
-       const {
-         player: Um
-       } = mm, dm = "here" === mm.section, xm = Lm(Um), Am = dm && Hm && null !== Um.gamemode && Um.can.gamemode;
-       return {
-         gamemode: Am,
-         roles: xm,
-         fixedRole: 0 !== xm.length || "none" === Um.role && !Am ? null : Um.role,
-         kick: dm && Um.can.kick,
-         ban: Um.can.ban,
-         unban: !1
- ... (1 more removed lines; see GitHub link above)
+     function ax() {
+       return xx.size > 0
```

#### 63. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1673-L1674` → after: `L3945-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3945-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3945-L3946) · [Before (L1673-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1673-L1674)

```diff
-     function hm(mm, Hm) {
-       return mm.here.filter((mm => mm.name !== Hm && "none" === mm.role && mm.can.kick)).length
+     function Xx() {
+       xx.clear()
```

#### 64. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1677` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3949) · [Before (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1677)

```diff
-   43335: (mm, Hm, Um) => {
+   42334: (mm, xm, Qm) => {
```

#### 65. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1680` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3952) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1680)

```diff
-       e: () => Bm
+       d: () => Um
```

#### 66. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1682-L1684` → after: `L3954-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3954-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3954-L3963) · [Before (L1682-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1682-L1684)

```diff
-     var dm = Um(50),
-       xm = Um(4965),
-       Am = Um(43111);
+     var am = Qm(6531),
+       Xm = Qm(6538),
+       Om = Qm(2365),
+       nm = Qm(23),
+       gm = Qm(7347),
+       Ym = Qm(6444),
+       cm = Qm(941),
+       Km = Qm(32),
+       ym = (Qm(6485), Qm(6502));
+     const em = "lowFullModelDraw";
```

#### 67. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1687-L1710` → after: `L3966-L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3966-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3966-L3975) · [Before (L1687-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1687-L1710)

```diff
-       const mm = (0, xm.n)("lobbyManage"),
-         [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0),
-         [Dm] = (0, dm.useState)((() => new Am.e(Um)));
-       return (0, dm.useEffect)((() => {
-         const mm = Dm.nextDeadline();
-         if (null === mm) return;
-         const Hm = setTimeout((() => {
-           Dm.expire(Date.now()), Um()
-         }), Math.max(0, mm - Date.now()));
-         return () => {
-           clearTimeout(Hm)
-         }
-       })), (0, dm.useMemo)((() => null === mm ? null : {
-         state: mm,
-         send: (mm, Hm, dm) => {
-           const xm = Dm.send(mm, Hm, null !== dm && void 0 !== dm ? dm : null);
- ... (8 more removed lines; see GitHub link above)
+       const mm = (0, cm.y)(),
+         xm = null === mm ? void 0 : function(mm) {
+           return "adreno_6" === mm ? (0, ym.f)() ? .1 : 1 : "adreno_7" === mm ? .1 : void 0
+         }(mm);
+       return void 0 !== xm && function() {
+         const mm = Km.f.getItem(em);
+         if ("number" === typeof mm && mm >= 0 && mm < 1) return mm;
+         const xm = Math.random();
+         return Km.f.setItem(em, xm), xm
+       }() >= xm
```

#### 68. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1713-L1724` → after: `L3982-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L3982-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L3982-L3997) · [Before (L1713-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1713-L1724)

```diff
-     function Bm() {
-       const [mm, Hm] = (0, dm.useState)(new Map);
-       return {
-         get: Hm => mm.get(Hm),
-         hold: (0, dm.useCallback)(((mm, Um, dm) => {
-           Hm((Hm => new Map(Hm).set(mm, Um))), dm.then((() => {
-             Hm((Hm => {
-               const Um = new Map(Hm);
-               return Um.delete(mm), Um
-             }))
-           }))
-         }), [])
+     function Pm(mm, xm) {
+       const Qm = Dm.o[xm.policy];
+       if (void 0 !== xm.builtIn) return mm.setShaderPackPreset((0, am.h)(xm.builtIn, xm.plantless), Qm);
+       const Xm = (0, um.b)(xm.variants);
+       return mm.setShaderPack(Xm.variantFlags, Xm.hooks, Xm.moduleCodes, (0, Dm.D)(xm.layers), Qm, xm.keepCircleShadows)
+     }
+     var tm = Qm(42346);
+     const Jm = 0,
+       Am = 1,
+       Zm = 2,
+       km = 3,
+       om = 4,
+       Sm = "shaderPack:failedToCompile";
+     class Tm extends Error {
+       constructor(mm) {
+         super(`the shader pack can't run in this game: ${mm}`), this.messageKey = mm, this.name = "ShaderPackJoinError"
```

#### 69. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1727-L1732` → after: `L4000-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4000-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4000-L4001) · [Before (L1727-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1727-L1732)

```diff
-   },
-   45354: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => xm
-     });
-     var dm = Um(50);
+     let rm = !1;
+     const dm = "strict";
```

#### 70. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1735-L1791` → after: `L4004-L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4004-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4004-L4047) · [Before (L1735-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1735-L1791)

```diff
-       let {
-         pages: Hm,
-         bodyRef: Um,
-         innerRef: xm,
-         tabsRef: Am,
-         mountedCount: Dm,
-         lastMounted: Bm,
-         placeFocused: Pm
-       } = mm;
-       const Lm = (0, dm.useRef)(new Map),
-         [Fm, hm] = (0, dm.useState)(null),
-         bm = (0, dm.useRef)(Fm),
-         am = (0, dm.useRef)(0),
-         [km, Rm] = (0, dm.useState)(Hm[0]),
-         lm = null !== Fm && void 0 !== Fm ? Fm : Hm.includes(km) ? km : Hm[0],
-         Im = (0, dm.useRef)(Pm);
- ... (41 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = mm.harnessPolicy) && void 0 !== xm ? xm : dm
+     }
+     class Gm {
+       constructor(mm) {
+         this.deps = mm, this.pagePack = void 0, this.loaded = null, this.policy = dm, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async mm => (this.loaded = mm, "active" === mm.status && (this.handOverToPreviews(mm.pack, sm(mm)), this.policy = await this.homePolicy(mm), this.handOver()), mm)))
+       }
+       async join(mm) {
+         this.leave();
+         const xm = this.game,
+           [Qm, Om] = await Promise.all([this.pagePack, this.policyOf(mm)]);
+         if (xm !== this.game || "none" === Qm.status || rm) return null;
+         const nm = "active" === Qm.status ? (0, am.v)(Qm.pack, Om) : (0, Xm.p)(Qm.variants, Om);
+         if (nm && "active" === Qm.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+ ... (28 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1793-L1819` → after: `L4049-L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4049-L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4049-L4086) · [Before (L1793-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1793-L1819)

```diff
-       }), []);
-       const Qm = (0, dm.useRef)(new Map);
-       return {
-         lit: lm,
-         held: Fm,
-         jumpTo: mm => {
-           Nm(mm), sm(mm)
-         },
-         placeHeld: pm,
-         sectionRef: mm => {
-           let Hm = Qm.current.get(mm);
-           return void 0 === Hm && (Hm = Hm => {
-             Hm ? Lm.current.set(mm, Hm) : Lm.current.delete(mm)
-           }, Qm.current.set(mm, Hm)), Hm
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         return this.refused || this.failedPolicies.has(xm) ? Sm : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame && !rm
+       }
+       joinedGlLook() {
+         return this.runsInJoinedGame() ? "low" : "classic"
+       }
+       reachInJoinedGame() {
+         const mm = this.codeInJoinedGame();
+         return null === mm ? null : (0, tm.f)(mm, this.policy)
+       }
+       implInJoinedGame() {
+         const mm = this.codeInJoinedGame();
+         return null === mm ? null : (0, tm.e)(mm)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1824-L1836` → after: `L4171-L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4171-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4171-L4172) · [Before (L1824-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1824-L1836)

```diff
-   },
-   43240: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(2317),
-       Bm = Um(1946),
-       Pm = Um(1957),
-       Lm = Um(1844),
-       Fm = Um(1361);
+     const fm = "wasmShaderPackNotice";
+     let hm = !1;
```

#### 73. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1838-L1884` → after: `L4174-L4238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4174-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4174-L4238) · [Before (L1838-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1838-L1884)

```diff
-     function hm(mm) {
-       let {
-         label: Hm,
-         icon: Um,
-         placeholder: xm,
-         onSubmit: hm
-       } = mm;
-       const bm = (0, dm.useRef)(null),
-         [am, km] = (0, dm.useState)(""),
-         [Rm, lm] = (0, dm.useState)("Enter"),
-         [Im, Nm] = (0, dm.useState)(null);
-       (0, dm.useEffect)((() => {
-         if ("Success" !== Rm && "Error" !== Rm) return;
-         const mm = setTimeout((() => {
-           "Success" === Rm && bm.current && (bm.current.value = "", km("")), lm("Enter")
-         }), "Success" === Rm ? 1e3 : 4e3);
- ... (31 more removed lines; see GitHub link above)
+     function Um(mm, xm, Xm, Om, cm) {
+       let Km = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       const ym = "compatibility_mode" === (null === cm || void 0 === cm ? void 0 : cm.reason),
+         em = ym ? null : mm,
+         bm = ym ? null : xm,
+         Dm = Promise.all([Promise.resolve().then((() => Qm(6464))), Promise.resolve().then((() => Qm(6511)))]).then((mm => {
+           let [{
+             noteShaderPackPresetRenderer: xm
+           }, {
+             noteShaderPackPresetV2Renderer: Qm,
+             presetV2RendererOf: am
+           }] = mm;
+           xm((() => Promise.resolve(null !== em && "webgpu" === (null === cm || void 0 === cm ? void 0 : cm.backend)))), Qm(am(null !== em, cm))
+         })).catch((mm => {
+           Om("the shader pack preset test could not load", mm)
+         }));
+ ... (49 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1886-L1895` → after: `L4240-L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4240-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4240-L4277) · [Before (L1886-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1886-L1895)

```diff
-             onEnter: sm
-           }), (0, Fm.jsxs)(Bm.d, {
-             className: "PlayerSearchInputButton SmallTextLight",
-             disabled: "Enter" !== Rm || "" === am.trim(),
-             onClick: sm,
-             children: [(0, Fm.jsx)(Lm.d, {
-               name: Um
-             }), " ", Hm]
-           })]
-         })]
+             harnessPolicy: Om()
+           }
+         }(Km, Om)),
+         policyOf: Nm,
+         likelyGame: Vm.i,
+         core: em,
+         previews: bm,
+         noWebGpu: Xm,
+         notify: (mm, xm, Qm) => {
+           const am = {
+             translationKey: mm,
+             stillCurrent: xm,
+             reasonKey: Qm
+           };
+           nm.k.LK(fm, am, !0)
+         },
+ ... (22 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1899` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4291) · [Before (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1899)

```diff
-   43222: (mm, Hm, Um) => {
+   42268: (mm, xm, Qm) => {
```

#### 76. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1901` → after: `L4293-L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4293-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4293-L4294) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1901)

```diff
-       d: () => hm
+       e: () => nm,
+       f: () => Om
```

#### 77. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1903-L1915` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4296-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4296-L4307) · [Before (L1903-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1903-L1915)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(1844),
-       Pm = Um(1361);
-     const Lm = {
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
-       },
-       Fm = ["unlisted", "public", "whitelist", "private"];
+     var am = Qm(8528);
+     const Xm = new Map([
+       [1, "entities"],
+       [2, "particle bursts"],
+       [3, "particle systems"],
+       [4, "particle rings"],
+       [5, "particle opts"],
+       [6, "particle updates"],
+       [7, "view model"],
+       [8, "animations"],
+       [9, "text"]
+     ]);
```

#### 78. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1918-L1968` → after: `L4310-L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4310-L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4310-L4311) · [Before (L1918-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1918-L1968)

```diff
-       let {
-         visibility: Hm,
-         onPick: Um
-       } = mm;
-       const {
-         t: xm
-       } = (0, Dm.I)(), hm = (0, dm.useRef)([]);
-       return (0, Pm.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": xm("worldSocial:whoCanJoin"),
-         children: Fm.map(((mm, dm) => {
-           const Dm = mm === Hm;
-           return (0, Pm.jsxs)("button", {
-             ref: mm => {
-               hm.current[dm] = mm
- ... (35 more removed lines; see GitHub link above)
+       const xm = Xm.get(mm >>> am.Hd.STORE_SHIFT);
+       return void 0 === xm ? "unnamed store full" : `${xm} full at ${mm&am.Hd.ROWS}`
```

#### 79. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L2019` → after: `L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4315) · [Before (L1981-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L1981-L2019)

```diff
-       let {
-         Rb: Hm,
-         children: Um,
-         ...Bm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, dm.I)();
-       return (0, Dm.jsx)("div", {
-         className: "WhitelistTickRow",
-         "data-click-sound": "on",
-         onClick: () => {
-           Hm.onChange(!Hm.on)
-         },
-         children: (0, Dm.jsx)(xm.f, {
-           ...Bm,
- ... (23 more removed lines; see GitHub link above)
+       return "store " + (mm >>> am.Hd.STORE_SHIFT)
```

#### 80. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2022` → after: `L4318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4318) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2022)

```diff
-   43220: (mm, Hm, Um) => {
+   42371: (mm, xm, Qm) => {
```

#### 81. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2024` → after: `L4320-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4320-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4320-L4325) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2024)

```diff
-       c: () => Nm
+       c: () => gm,
+       e: () => Dm,
+       f: () => Ym,
+       h: () => cm,
+       l: () => Km,
+       m: () => em
```

#### 82. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2026-L2040` → after: `L4327-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4327-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4327-L4377) · [Before (L2026-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2026-L2040)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(1471),
-       Bm = Um(2202),
-       Pm = Um(92),
-       Lm = Um(14),
-       Fm = Um(1972),
-       hm = Um(6127),
-       bm = Um(7343),
-       am = Um(39895),
-       km = Um(1946),
-       Rm = Um(1844),
-       lm = Um(1544),
-       Im = Um(1361);
+     var am = Qm(42e3),
+       Xm = Qm(42373);
+     const Om = "atlas:",
+       nm = 3e4;
+     class gm extends Error {
+       constructor(mm, xm) {
+         super(`fetching ${mm} answered HTTP ${xm}`), this.url = mm, this.status = xm, this.name = "TerrainTextureFetchError"
+       }
+     }
+ 
+     function Ym(mm) {
+       if (!mm.startsWith(Om)) return null;
+       const xm = Number(mm.slice(Om.length));
+       return Number.isInteger(xm) && xm >= 0 ? xm : null
+     }
+     async function cm() {
+ ... (35 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2050-L2060` → after: `L4381-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4381-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4381-L4384) · [Before (L2050-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2050-L2060)

```diff
-         t: sm
-       } = (0, Dm.I)(), {
-         isTouchScreen: pm
-       } = (0, Lm.l)(["isTouchScreen"]), [Mm] = (0, dm.useState)(pm), Km = Pm.featureFlags.canUseInviteLinks || (0, hm.d)(), Qm = (0, am.j)(Km && null === Um), [qm, cm] = (0, hm.k)(), Xm = (0, dm.useRef)(null);
-       if (null !== Um) return (0, Im.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, Im.jsx)(Rm.d, {
-           name: "lock"
-         }), (0, Im.jsx)("span", {
-           children: Um
-         })]
+         width: xm,
+         height: Qm
+       } = mm, Xm = Math.max(1, Math.min(Qm, ym)), Om = (0, am.h)(xm, Xm, {
+         willReadFrequently: !0
```

#### 84. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2062-L2073` → after: `L4386-L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4386-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4386-L4406) · [Before (L2062-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2062-L2073)

```diff
-       const tm = Km ? Qm : Hm,
-         jm = Mm && Km && (0, hm.e)(),
-         Zm = mm => {
-           null !== tm && (0, hm.g)(tm, {
-             useShareSheet: mm,
-             shareText: sm("socialBar:worldLinkShareText"),
-             onOutcome: mm => {
-               if ((0, Fm.reportAnalyticsClick)({
-                   id: "world_social.copy_link",
-                   value: "copied" !== mm || Km ? mm : "code"
-                 }), "copied" === mm) cm();
-               else if ("failed" === mm) {
+       if (!Om) throw new Error("no 2D context to read the texture back");
+       Om.globalCompositeOperation = "copy";
+       const nm = new Uint8Array(xm * Qm * 4);
+       for (let am = 0; am < Qm; am += Xm) {
+         const gm = Math.min(Xm, Qm - am);
+         Om.drawImage(mm, 0, am, xm, gm, 0, 0, xm, gm), nm.set(Om.getImageData(0, 0, xm, gm).data, am * xm * 4)
+       }
+       return {
+         width: xm,
+         height: Qm,
+         pixels: nm
+       }
+     }
+     async function Fm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Km;
+       const am = [],
+ ... (5 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2075-L2077` → after: `L4408-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4408-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4408-L4409) · [Before (L2075-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2075-L2077)

```diff
-                 null === (Hm = Xm.current) || void 0 === Hm || Hm.focus(), Bm.h.showMessage({
-                   translationKey: "partyBar:copyFailed"
-                 })
+                 const am = Ym(mm);
+                 return null === am ? null : null !== (Qm = xm.atlasSheets[am]) && void 0 !== Qm ? Qm : null
```

#### 86. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2080` → after: `L4426-L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4426-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4426-L4502) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2080)

```diff
-           })
+           } catch (ym) {
+             return am.push({
+               name: mm,
+               url: cm,
+               error: ym
+             }), null
+           }
+         }))),
+         nm = Xm.filter((mm => null !== mm)),
+         gm = new Uint32Array(2 * nm.length);
+       nm.forEach(((mm, xm) => {
+         let {
+           texture: Qm
+         } = mm;
+         gm[2 * xm] = Qm.width, gm[2 * xm + 1] = Qm.height
+       }));
+ ... (61 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2082-L2099` → after: `L4504-L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4504-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4504-L4654) · [Before (L2082-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2082-L2099)

```diff
-       return (0, Im.jsxs)("div", {
-         className: Am()("WorldSocialLinkRow", {
-           WorldSocialLinkRowShares: jm
-         }),
-         children: [!Km && (0, Im.jsx)("span", {
-           className: "WorldSocialCodeLabel",
-           children: sm("worldSocial:worldCode")
-         }), (0, Im.jsx)(lm.d, {
-           as: "input",
-           level: 2,
-           surface: "input",
-           ref: Xm,
-           className: "WorldSocialLink",
-           readOnly: !0,
-           value: null !== tm && void 0 !== tm ? tm : "",
-           "aria-label": sm(Km ? "worldSocial:worldLink" : "worldSocial:worldCode"),
- ... (2 more removed lines; see GitHub link above)
+         return this.restoring = am, am.done
+       }
+       get isRestoring() {
+         return null !== this.restoring && this.restoring.mine === this.landed
+       }
+       async restoreLanded(mm, xm) {
+         const Qm = () => this.landed !== mm.mine,
+           {
+             RK: am
+           } = mm;
+         if (null !== am) return this.stopped() ? null : this.core.setTerrainTextures(am.names, am.textures, am.sizes);
+         let Xm = xm;
+         for (let Om = 0;; Om++) {
+           const xm = this.retryMs.at(Om),
+             am = {
+               allOrNothingExcept: void 0 === xm ? void 0 : mm.failed
+ ... (135 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2101-L2105` → after: `L4656-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4656-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4656-L4668) · [Before (L2101-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2101-L2105)

```diff
-         }), (0, Im.jsxs)(km.d, {
-           className: "WorldSocialCopy",
-           disabled: Nm || null === tm,
-           onClick: () => {
-             Zm(!1)
+         },
+         framed: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelp",
+             still: "wasmUnsupported:graphicsLostStillHelp"
+           },
+           iphone: Om.iphone,
+           chromebook: Om.chromebook
+         },
+         last: {
+           closeBrowser: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgain",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgain"
```

#### 89. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2107-L2121` → after: `L4670-L4672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4670-L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4670-L4672) · [Before (L2107-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2107-L2121)

```diff
-           children: [(0, Im.jsx)(Rm.d, {
-             name: qm ? "check" : "copy"
-           }), " ", sm(qm ? "general:copied" : "general:copy")]
-         }), xm && (0, Im.jsxs)(km.d, {
-           className: "WorldSocialCopy",
-           disabled: Nm,
-           onClick: bm.openDiscordInvite,
-           children: [(0, Im.jsx)(Rm.d, {
-             name: "user-plus"
-           }), " ", sm("general:invite")]
-         }), jm && (0, Im.jsxs)(km.d, {
-           className: "WorldSocialShare",
-           disabled: Nm || null === tm,
-           onClick: () => {
-             Zm(!0)
+           iphone: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainIphone"
```

#### 90. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2123-L2127` → after: `L4674-L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4674-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4674-L4682) · [Before (L2123-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2123-L2127)

```diff
-           children: [(0, Im.jsx)(Rm.d, {
-             name: "up-from-bracket"
-           }), " ", sm("worldSocial:share")]
-         })]
-       })
+           chromebook: {
+             first: "wasmUnsupported:graphicsLostHelpTryAgainDevice",
+             still: "wasmUnsupported:graphicsLostStillHelpTryAgainChromebook"
+           }
+         }
+       };
+ 
+     function Ym(mm, xm, Qm) {
+       return "noContext" === mm || "openBrowser" === xm ? Om[xm] : "app" === xm ? nm : gm[Qm]["iphone" === xm || "chromebook" === xm ? xm : "closeBrowser"]
```

#### 91. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2146-L2154` → after: `L4686-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4686-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4686-L4704) · [Before (L2146-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2146-L2154)

```diff
-       var Um;
-       return {
-         isError: !1,
-         name: mm,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Hm && void 0 !== Hm ? Hm : {},
-         nameColour: null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.nameColour) && void 0 !== Um ? Um : dm.e,
-         location: {
-           status: "offline"
+       const Qm = "app" === xm;
+       return "download" === mm ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === mm || "noContext" === mm || "graphicsLost" === mm ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${mm}Title`,
+         help: "memory" === mm ? "wasmUnsupported:memory" + (Qm ? "HelpApp" : "Help") : Ym(mm, xm, "last").first,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (3 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2159-L2202` → after: `L4717-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4717-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4717-L4721) · [Before (L2159-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2159-L2202)

```diff
-     function bm(mm) {
-       let {
-         player: Hm,
-         isFriend: Um = !1,
-         status: dm,
-         showLocation: Pm = void 0 === dm,
-         Rb: hm,
-         onSendFriendRequest: bm,
-         actions: am,
-         zIndex: km
-       } = mm;
-       const {
-         t: Rm
-       } = (0, xm.I)();
-       let lm = dm;
-       null !== hm && void 0 !== hm && hm.on && (lm = (0, Fm.jsxs)(Fm.Fragment, {
- ... (28 more removed lines; see GitHub link above)
+     function Km(mm, xm) {
+       return {
+         ...cm(mm, xm),
+         help: Ym(mm, xm, "last").still
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2205` → after: `L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4724) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2205)

```diff
-     function am(mm) {
+     function ym(mm, xm, Qm) {
```

#### 94. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2207-L2213` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4726-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4726-L4728) · [Before (L2207-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2207-L2213)

```diff
-         row: Hm,
-         Rb: Um,
-         canInvite: dm,
-         pending: Am,
-         invited: Dm,
-         onInvite: Bm,
-         zIndex: Lm
+         stillNone: am,
+         keepsTrying: Xm,
+         framed: Om
```

#### 95. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2215-L2232` → after: `L4730-L4738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4730-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4730-L4738) · [Before (L2215-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2215-L2232)

```diff
-       const {
-         t: hm
-       } = (0, xm.I)(), am = "online" === Hm.place ? Pm.d : Pm.e;
-       return (0, Fm.jsx)(bm, {
-         player: Hm.friend,
-         isFriend: !0,
-         status: "here" === Hm.place ? hm("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         Rb: Um,
-         zIndex: Lm,
-         actions: dm && (0, Fm.jsx)(am, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: Am || Dm,
-           onClick: Bm,
-           ariaLabel: `${hm("worldSocial:invite")} ${Hm.friend.name}`,
-           children: hm(Dm ? "worldSocial:invited" : "worldSocial:invite")
- ... (2 more removed lines; see GitHub link above)
+       const nm = Ym(mm, xm, Om ? "framed" : "waiting"),
+         gm = {
+           ...cm(mm, xm),
+           help: am ? nm.still : nm.first
+         };
+       return Xm ? {
+         ...gm,
+         note: "wasmUnsupported:keepsTrying"
+       } : gm
```

#### 96. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2247-L2255` → after: `L4741-L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4741-L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4741-L4752) · [Before (L2247-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2247-L2255)

```diff
-     function Pm(mm) {
-       const Hm = {
-         lobbyName: mm,
-         answer: null,
-         response: xm.c.getSocialSettings(mm)
-       };
-       return Hm.response.then((mm => {
-         Hm.answer = mm
-       })), Hm
+     function em(mm, xm) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: xm ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: mm.code
+         },
+         discordLink: xm,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 97. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2259-L2260` → after: `L4755-L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4755-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4755-L4760) · [Before (L2259-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2259-L2260)

```diff
-     function Fm(mm) {
-       Lm.set(mm.lobbyName, mm)
+     function Fm(mm, xm, Qm) {
+       const am = xm ? "wasmScreens:glOpenLostHelpApp" : Qm ? "wasmScreens:glOpenLostHelp" : "wasmScreens:glOpenLostHelpNoDiscord";
+       return {
+         ...em(mm, Qm),
+         help: am
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2332-L2364` → after: `L4765-L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4765-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4765-L4771) · [Before (L2332-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2332-L2364)

```diff
-         settings: Dm,
-         unconfirmed: Fm,
-         loading: km,
-         retry: qm,
-         refresh: cm,
-         change: async function(Hm, Um) {
-           let {
-             quiet: dm = !1,
-             onAnswer: Am
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const Dm = lm.current;
-           if (null === Dm) return !1;
-           const Pm = bm();
-           Xm(Um(Dm)), sm.current > 0 && (pm.current = !0), sm.current++;
-           const Lm = await xm.c.setSocialSettings(mm, Hm);
-           sm.current--;
- ... (17 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 99. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2394-L2401` → after: `L4776-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4776-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4776-L4786) · [Before (L2394-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2394-L2401)

```diff
-       const xm = [],
-         Am = mm.flatMap((mm => "here" === mm.place ? [mm.friend.name] : []));
-       for (const Dm of [...Am, ...Hm]) dm(xm, Dm) || dm(Um, Dm) || xm.push(Dm);
-       return xm
-     }
- 
-     function Dm(mm, Hm) {
-       return null === mm || void 0 === mm || !mm.canManage || dm(mm.whitelist, Hm) ? "none" : "whitelist" === mm.visibility ? "required" : "quiet"
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Qm ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: mm.reason
+         },
+         discordLink: null === mm.name,
+         confirm: xm ? "general:reconnect" : mm.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

#### 100. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2405-L2409` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4799) · [Before (L2405-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2405-L2409)

```diff
-       if (null === mm) return !0;
-       const {
-         visibility: Hm
-       } = mm;
-       return "public" === Hm || "unlisted" === Hm || "whitelist" === Hm && mm.canManage
+       return mm.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
```

#### 101. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2412-L2422` → after: `L4803-L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4803-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4803-L4807) · [Before (L2412-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2412-L2422)

```diff
-     function Pm(mm, Hm, Um) {
-       if (Um) {
-         const Um = Hm.filter((Hm => !dm(mm.whitelist, Hm)));
-         return {
-           ...mm,
-           whitelist: [...mm.whitelist, ...Um]
-         }
-       }
-       return {
-         ...mm,
-         whitelist: mm.whitelist.filter((mm => !dm(Hm, mm)))
+     function Ym() {
+       if (null === gm) try {
+         mm = (0, am.getBrowserName)(), xm = (0, am.getBrowserVersion)(), Qm = (0, am.getOperatingSystem)(), Xm = (0, am.getOperatingSystemVersion)(), gm = `${mm.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===xm?"unknown":nm(xm)}-${Qm}${void 0===Xm?"":`_${nm(Xm)}`}`
+       } catch (Om) {
+         console.warn("The user agent couldn't be read for its browser code", Om), gm = "unknown"
```

#### 102. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2424-L2428` → after: `L4809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4809) · [Before (L2424-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2424-L2428)

```diff
-     }
- 
-     function Lm(mm, Hm) {
-       const Um = [];
-       for (let dm = 0; dm < mm.length; dm += Hm) Um.push(mm.slice(dm, dm + Hm));
+       var mm, xm, Qm, Xm;
```

#### 103. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2449-L2461` → after: `L4814-L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4814-L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4814-L4855) · [Before (L2449-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2449-L2461)

```diff
-       const mm = (0, xm.n)("lobbyLeaderboardInfo");
-       return (0, dm.useMemo)((() => function(mm) {
-         if (null === mm) return null;
-         const Hm = Object.entries(mm),
-           Um = Hm.filter((mm => {
-             let [, Hm] = mm;
-             return void 0 !== Hm
-           }));
-         if (Um.length === Hm.length) return mm;
-         const dm = Object.fromEntries(Um),
-           xm = Object.keys(mm).filter((mm => !Object.hasOwn(dm, mm)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${xm.join(", ")}`), dm
-       }(mm)), [mm])
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+       const xm = `WGPU-${Ym()}`,
+         am = (mm, am) => {
+           const {
+             reason: nm,
+             message: gm
+           } = am, Ym = String(gm);
+           if ((0, Xm.z)(nm, Ym)) return;
+           const cm = {
+             pipeline: null !== mm && void 0 !== mm ? mm : "",
+             reason: String(nm),
+             browserMessage: Ym
+           };
+           Promise.resolve().then((() => Qm(42237))).then((mm => {
+             let {
+               reportCrash: Qm
+ ... (26 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2464` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4858) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2464)

```diff
-   8729: (mm, Hm, Um) => {
+   8682: (mm, xm, Qm) => {
```

#### 105. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2468-L2470` → after: `L4861-L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4861-L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4861-L4863) · [Before (L2468-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2468-L2470)

```diff
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
```

#### 106. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2472-L2473` → after: `L4865-L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4865-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4865-L4866) · [Before (L2472-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2472-L2473)

```diff
-       i: () => hm,
-       k: () => bm,
+       f: () => Xm,
+       j: () => ym,
```

#### 107. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2477-L2478` → after: `L4870-L4872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4870-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/153.js#L4870-L4872) · [Before (L2477-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/153.js#L2477-L2478)

```diff
-       v: () => am,
-       x: () => km
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154];
+ export const ids = [151, 154];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   10392: (mm, Hm, Um) => {
+   44998: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L6)

```diff
-       default: () => bU
+       LobbyManageView: () => Ax
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L51` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L8-L34) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L8-L51)

```diff
-     Um(8670);
-     var dm = Um(50),
-       xm = Um(2008),
-       Am = Um(1471),
-       Dm = Um(1844),
-       Bm = Um(1957),
-       Pm = Um(1946),
-       Lm = Um(1373),
-       Fm = Um(1376),
-       hm = Um(1140),
-       bm = Um(10395),
-       am = Um(10400),
-       km = Um(7965),
-       Rm = Um(10412),
-       lm = Um(10360),
-       Im = Um(10369),
- ... (28 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(43124),
+       nm = Qm(5088),
+       gm = Qm(5092),
+       Ym = Qm(42958),
+       cm = Qm(1349),
+       Km = Qm.n(cm),
+       ym = Qm(1469),
+       em = Qm(39801),
+       Fm = Qm(1835),
+       bm = Qm(1949),
+       Vm = Qm(1139);
+     var Dm = Qm(2762),
+       um = Qm(4014),
+       Pm = Qm(1934),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L56-L60` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L38) · [Before (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L56-L60)

```diff
-         game: dm,
-         opening: xm,
-         dimmed: Pm,
-         failed: Lm,
-         onOpen: Fm
+         status: xm
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L62-L104` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L40-L46) · [Before (L62-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L62-L104)

```diff
-       const {
-         t: hm
-       } = (0, Am.I)();
-       return (0, Zm.jsxs)("li", {
-         children: [(0, Zm.jsxs)("button", {
-           type: "button",
-           className: "StudioMonetiseGame",
-           "aria-disabled": xm || Pm,
-           "aria-busy": xm,
-           onClick: Fm,
-           children: [(0, Zm.jsx)("span", {
-             className: "StudioMonetiseFoundThumbnail",
-             children: (0, Zm.jsx)(qm.c, {
-               game: dm
-             })
-           }), (0, Zm.jsxs)("span", {
- ... (27 more removed lines; see GitHub link above)
+       return (0, sm.jsx)("span", {
+         className: Km()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !xm.ok
+         }),
+         children: (0, sm.jsx)(rm.b, {
+           text: xm.text
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L110` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L52-L57) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L110)

```diff
-         games: Hm
+         names: xm,
+         cap: Qm,
+         filterFrom: Xm,
+         moreLabel: Om,
+         reveal: nm = null,
+         renderRow: gm
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L113-L134` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L60-L69) · [Before (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L113-L134)

```diff
-         userContext: Um
-       } = (0, Fm.e)(), xm = (0, Qm.useNavigatePreserveSearch)(), [Am, Dm] = (0, dm.useState)(null), [Bm, Pm] = (0, dm.useState)(null), Lm = (0, jm.b)();
-       return (0, Zm.jsx)(Zm.Fragment, {
-         children: Hm.map((mm => (0, Zm.jsx)(zm, {
-           game: mm,
-           opening: Am === mm.schematicId,
-           dimmed: null !== Am && Am !== mm.schematicId,
-           failed: Bm === mm.schematicId,
-           onOpen: () => {
-             (async mm => {
-               if (null === Am) {
-                 Dm(mm), Pm(null);
-                 try {
-                   const {
-                     ownerDbId: Hm
-                   } = await (0, Rm.i)(Um, mm);
- ... (6 more removed lines; see GitHub link above)
+         t: Ym
+       } = (0, ym.A)(), [cm, Km] = (0, am.useState)(!1), [em, bm] = (0, am.useState)(""), Vm = cm || null !== nm && xm.indexOf(nm) >= Qm, Dm = (Vm || xm.length <= Qm) && null !== Xm && xm.length > Xm, Pm = em.trim().toLowerCase();
+       let tm = Vm ? xm : xm.slice(0, Qm);
+       return Dm && "" !== Pm && (tm = tm.filter((mm => mm.toLowerCase().includes(Pm)))), (0, sm.jsxs)(sm.Fragment, {
+         children: [Dm && (0, sm.jsx)(dm.b, {
+           className: "LobbyManageFilter",
+           placeholderText: Ym("lobbyManage:findName"),
+           ariaLabel: Ym("lobbyManage:findName"),
+           onValueChange: mm => {
+             bm(mm)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L136` → after: `L71-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L71-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L71-L86) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L136)

```diff
-         }, mm.schematicId)))
+         }), tm.length > 0 && (0, sm.jsx)("div", {
+           className: "PlayerRows",
+           children: tm.map(((mm, xm) => gm(mm, tm.length - xm)))
+         }), !Vm && xm.length > Qm && (0, sm.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, sm.jsx)(um.f, {
+             label: (0, sm.jsxs)(sm.Fragment, {
+               children: [Om, " ", (0, sm.jsx)(Fm.d, {
+                 name: "angle-down"
+               })]
+             }),
+             onClick: () => {
+               Km(!0)
+             }
+           })
+         })]
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L139-L140` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L89-L90) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L139-L140)

```diff
-     const um = (0, dm.memo)((function(mm) {
-       var Hm;
+ 
+     function hm(mm) {
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L142-L143` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L92-L97) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L142-L143)

```diff
-         player: Um,
-         games: dm
+         value: xm,
+         placeholder: Qm,
+         ariaLabel: Xm,
+         maxLength: Om,
+         wide: nm = !1,
+         onSave: gm
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L145-L198` → after: `L99-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L99-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L99-L114) · [Before (L145-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L145-L198)

```diff
-       const {
-         t: xm
-       } = (0, Am.I)(), Bm = "fulfilled" === Um.status ? Um.value : null, Pm = "fulfilled" === dm.status ? dm.value : [], Lm = null === Bm && 0 === Pm.length, Fm = "rejected" === Um.status && "rejected" === dm.status, hm = [Lm && !Fm ? (bm = "rejected" === Um.status, am = "rejecte … [truncated]
-       var bm, am;
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [!Lm && (0, Zm.jsxs)("ul", {
-           className: "StudioMonetiseGames",
-           children: [null !== Bm && (0, Zm.jsx)("li", {
-             children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
-               className: "StudioMonetiseGame",
-               to: (0, Im.e)(Bm.dbId, !0),
-               children: [(0, Zm.jsxs)("span", {
-                 className: "StudioMonetiseGameText",
-                 children: [(0, Zm.jsx)("span", {
-                   className: "StudioMonetiseGameTitle",
-                   children: null !== (Hm = Bm.name) && void 0 !== Hm ? Hm : Bm.dbId
- ... (38 more removed lines; see GitHub link above)
+       const Ym = (0, am.useRef)(null),
+         [cm, ym] = (0, am.useState)(0),
+         em = (0, am.useRef)(!0),
+         Fm = (0, am.useRef)(null),
+         bm = (0, am.useRef)({
+           value: xm,
+           onSave: gm
+         });
+       bm.current = {
+         value: xm,
+         onSave: gm
+       };
+       const Vm = () => {
+         const mm = Fm.current;
+         Fm.current = null, null !== mm && mm !== bm.current.value && bm.current.onSave(mm).then((() => {
+           em.current && ym((mm => mm + 1))
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L207-L241` → after: `L118-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L118-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L118-L136) · [Before (L207-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L207-L241)

```diff
-         am(hm), null !== Mm.current && (Mm.current.value = hm), "" === hm ? (pm.current++, Nm(null), lm(!1)) : qm(hm)
-       }), [hm]), (0, tm.e)(Qm, Rm), (0, Zm.jsxs)(cm.d, {
-         level: 2,
-         surface: "panel",
-         as: "section",
-         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
-         children: [(0, Zm.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "magnifying-glass"
-           }), Um("creatorMonetise:findTitle")]
-         }), (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseCreatorFinderSearch",
-           children: [(0, Zm.jsx)(Xm.b, {
-             domRef: Mm,
-             defaultValue: hm,
- ... (19 more removed lines; see GitHub link above)
+         null === Fm.current && Ym.current && (Ym.current.value = xm)
+       }), [xm, cm]), (0, am.useEffect)((() => () => {
+         em.current = !1, Vm()
+       }), []), (0, sm.jsx)("div", {
+         className: Km()("LobbyManageRuleInput", {
+           LobbyManageRuleInputWide: nm
+         }),
+         onBlur: Vm,
+         children: (0, sm.jsx)(dm.b, {
+           domRef: Ym,
+           defaultValue: xm,
+           placeholderText: Qm,
+           ariaLabel: Xm,
+           maxLength: Om,
+           onValueChange: mm => {
+             Fm.current = mm
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L244-L249` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L139-L145) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L244-L249)

```diff
-     var em = Um(10429),
-       Sm = Um(2028),
-       rm = Um(10436),
-       gm = Um(10420),
-       ym = Um(10622);
-     const Em = em.i - 5;
+     const Um = ["mod", "coOwner"],
+       Nm = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L253` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L150-L156) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L253)

```diff
-         canEdit: Hm
+         name: gm,
+         place: cm,
+         openedIn: Km,
+         isYou: em,
+         manage: bm,
+         hiddenNames: Vm,
+         zIndex: Dm
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L256-L260` → after: `L159-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L159-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L159-L180) · [Before (L256-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L256-L260)

```diff
-         t: Um
-       } = (0, Am.I)(), dm = (0, lm.k)(), xm = (0, Zm.jsxs)(Zm.Fragment, {
-         children: [Um("creatorMonetise:noGamesLink"), (0, Zm.jsx)(Dm.d, {
-           name: "arrow-right"
-         })]
+         t: um,
+         selectedLanguage: rm
+       } = (0, ym.A)(), [dm, fm] = (0, am.useState)(null), {
+         state: hm
+       } = bm, wm = `player:${gm}`, Im = (0, tm.i)(cm, null !== hm.gamemodes), Em = bm.statusOf(wm), Bm = bm.isPending(wm), pm = (0, Ym.c)(), lm = Date.now(), Mm = mm => {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = (mm => hm.roles.find((xm => xm.role === mm)))(mm)) || void 0 === Qm ? void 0 : Qm.label) && void 0 !== xm ? xm : mm
+       }, im = mm => {
+         const xm = Nm[mm];
+         return void 0 === xm ? void 0 : um(xm)
+       }, Wm = "here" === cm.section || "away" === cm.section ? cm.player : null, jm = null !== (xm = pm.get("role")) && void 0 !== xm ? xm : null === Wm || void 0 === Wm ? void 0 : Wm.role, qm = "here" === cm.section ? cm.player.id : null, zm = (0, Zm.e)(gm), Lm = null === qm ? n … [truncated]
+         bm.send(...arguments)
+       }, Rm = (mm, xm) => {
+         pm.hold("role", mm, bm.send({
+           type: "setRole",
+           name: gm,
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L262-L277` → after: `L182-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L182-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L182-L351) · [Before (L262-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L262-L277)

```diff
-       return (0, Zm.jsxs)(cm.d, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, Zm.jsx)(Dm.d, {
-           name: "gamepad"
-         }), (0, Zm.jsx)("p", {
-           children: Um(Hm ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), Hm && dm && (0, Zm.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
-           children: xm
-         }), Hm && !dm && (0, Zm.jsx)(Qm.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: Sm.A.myGames,
-           children: xm
-         })]
+       else if ("role" === (null === dm || void 0 === dm ? void 0 : dm.kind)) {
+         var mx;
+         Hm = `${um("lobbyManage:roleConfirm",{playerName:gm,role:Mm(dm.role)})} ${null!==(mx=im(dm.role))&&void 0!==mx?mx:""}`
+       } else if (Em) Hm = (0, sm.jsx)(Gm, {
+         status: Em
+       });
+       else if (em) Hm = um("lobbyManage:you");
+       else if ("here" === cm.section) "none" === cm.player.role && lm - cm.player.at < 6e5 && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:joinedAgo", cm.player.at, lm));
+       else if ("away" === cm.section) {
+         if (cm.player.at > 0) {
+           const mm = "kicked" === cm.player.why ? "lobbyManage:kickedAgo" : "lobbyManage:leftAgo";
+           Hm = (0, Tm.g)(um, rm.code, mm, cm.player.at, lm)
+         }
+       } else "banned" === cm.section ? null !== cm.bannedAt && (Hm = (0, Tm.g)(um, rm.code, "lobbyManage:bannedAgo", cm.bannedAt, lm)) : "banned" === Km && (Hm = um("lobbyManageEntry:unbanned"));
+       return (0, sm.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+ ... (154 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L283` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L359-L361) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L283)

```diff
-         game: Hm
+         manage: nm,
+         focusRequest: gm,
+         onFocused: Ym
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L287-L293` → after: `L365-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L365-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L365-L409) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L287-L293)

```diff
-       } = (0, Am.I)(), dm = (0, lm.k)(), xm = Hm.products.filter((mm => "membership" === mm.kind)).length, Bm = Hm.products.filter(em.g).length, Pm = Hm.products.filter(ym.r).length;
-       return (0, Zm.jsx)("li", {
-         children: (0, Zm.jsxs)(Qm.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, Im.g)(Hm.schematicId, dm),
-           children: [(0, Zm.jsxs)("span", {
-             className: "StudioMonetiseGameText",
+       } = (0, ym.A)(), Km = (0, Dm.k)("players"), em = (0, Dm.k)("hiddenPlayerNames"), bm = (0, am.useRef)(null), {
+         state: Vm
+       } = nm, Jm = null === Km.localId ? null : null !== (xm = null === (Qm = Km.byId[Km.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, [Am] = (0, am.useState)((() => (0, tm.s)(Vm, Jm))), Zm = (0, tm.l)(Am, Vm, Jm), [km, om] = (0, am.useState)(!1), S … [truncated]
+       (0, am.useEffect)((() => {
+         var mm, xm;
+         if (null === gm) return;
+         const Qm = null === (mm = bm.current) || void 0 === mm ? void 0 : mm.querySelector(`[data-lobby-manage-row="${CSS.escape(gm.name)}"]`);
+         null === Qm || void 0 === Qm || Qm.scrollIntoView({
+           block: "center"
+         }), null === Qm || void 0 === Qm || null === (xm = Qm.querySelector(".ProfilePreview")) || void 0 === xm || xm.focus({
+           preventScroll: !0
+         }), Ym(gm.seq)
+       }), [null === gm || void 0 === gm ? void 0 : gm.seq]);
+       const rm = mm => (xm, Qm) => (0, sm.jsx)(wm, {
+         name: xm,
+         place: (0, tm.c)(Vm, xm),
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L295-L297` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L411-L413) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L295-L297)

```diff
-               className: "StudioMonetiseGameTitle",
-               children: Hm.published ? Hm.name : Um("creatorMonetise:gameDraft", {
-                 name: Hm.name
+               className: "LobbyManageConfirmText",
+               children: cm("lobbyManage:kickAllConfirm", {
+                 count: Sm
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L313` → after: `L415-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L415-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L415-L433) · [Before (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L299-L313)

```diff
-             }), (0, Zm.jsxs)("span", {
-               className: "StudioMonetiseGameCounts",
-               children: [Um("creatorMonetise:gameCounts", {
-                 products: Hm.products.length - xm,
-                 memberships: xm
-               }), Pm > 0 && (0, Zm.jsx)("span", {
-                 className: "StudioMonetiseGameRejected",
-                 children: Um("creatorMonetise:gameRejected", {
-                   count: Pm
-                 })
-               }), Bm > 0 && (0, Zm.jsx)("span", {
-                 className: "StudioMonetiseGameInReview",
-                 children: Um("creatorMonetise:gameInReview", {
-                   count: Bm
-                 })
+             }), (0, sm.jsxs)("div", {
+               className: "LobbyManageButtons",
+               children: [(0, sm.jsx)(Pm.T, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 analyticsClick: {
+                   id: "lobby_manage.kick_all"
+                 },
+                 onClick: () => {
+                   om(!1), nm.send({
+                     type: "kickAll"
+                   }, "kickAll")
+                 },
+                 children: cm("lobbyManage:kickAll")
+               }), (0, sm.jsx)(Pm.g, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 onClick: () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L316-L317` → after: `L436-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L436-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L436-L446) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L316-L317)

```diff
-           }), (0, Zm.jsx)(Dm.d, {
-             name: "arrow-right"
+           }), Tm && (0, sm.jsx)("div", {
+             className: "LobbyManageBoxStatus",
+             children: (0, sm.jsx)(Gm, {
+               status: Tm
+             })
+           }), (0, sm.jsx)(fm, {
+             names: Zm.here,
+             cap: Zm.here.length,
+             filterFrom: 20,
+             moreLabel: "",
+             renderRow: rm("here")
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L319` → after: `L448-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L448-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L448-L478) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L319)

```diff
-         })
+         }), Zm.away.length > 0 && (0, sm.jsxs)(Im.d, {
+           className: "LobbyManageBox",
+           children: [(0, sm.jsx)(um.f, {
+             label: cm("lobbyManage:notHere"),
+             meta: Zm.away.length
+           }), (0, sm.jsx)(fm, {
+             names: Zm.away,
+             cap: 5,
+             filterFrom: null,
+             moreLabel: cm("lobbyManage:allCount", {
+               count: Zm.away.length
+             }),
+             reveal: null !== (Xm = null === gm || void 0 === gm ? void 0 : gm.name) && void 0 !== Xm ? Xm : null,
+             renderRow: rm("away")
+           })]
+         }), Zm.banned.length > 0 && (0, sm.jsxs)(Im.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L325-L327` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L499-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L499-L505) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L325-L327)

```diff
-         owner: Hm,
-         justAccepted: Um,
-         state: dm
+         state: Xm,
+         lobbyName: Om,
+         listed: nm,
+         isListed: gm,
+         qP: Ym,
+         hG: cm,
+         statusOf: Km
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L330-L374` → after: `L508-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L508-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L508-L605) · [Before (L330-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L330-L374)

```diff
-         t: xm
-       } = (0, Am.I)(), Pm = null === Hm, Lm = "loaded" === dm.status ? dm.data : null, Fm = null === Lm ? 0 : (0, gm.b)(Lm);
-       return (0, Zm.jsxs)(Zm.Fragment, {
-         children: [Um && (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "circle-check"
-           }), xm("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === Hm || void 0 === Hm ? void 0 : Hm.tab) && (0, Zm.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, Zm.jsx)(Dm.d, {
-             name: "ban"
-           }), xm("creatorMonetise:offForCreator")]
-         }), "loading" === dm.status && (0, Zm.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, Zm.jsx)(Bm.e, {})
- ... (29 more removed lines; see GitHub link above)
+         t: em,
+         selectedLanguage: Fm
+       } = (0, ym.A)(), bm = (0, om.i)(), Vm = (0, Dm.k)("players"), Pm = null === Vm.localId ? null : null !== (xm = null === (Qm = Vm.byId[Vm.localId]) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : null, tm = (0, am.useMemo)((() => (0, im.h)(bm.friends, Om, Xm.her … [truncated]
+         let {
+           refused: xm,
+           listed: Qm,
+           here: am,
+           friends: Xm,
+           excluded: Om
+         } = mm;
+         const nm = zm(Om),
+           gm = mm => mm.filter((mm => {
+             const xm = mm.toLowerCase();
+             return !nm.has(xm) && (nm.add(xm), !0)
+           }));
+         return {
+ ... (82 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L390-L391` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L612-L613) · [Before (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L390-L391)

```diff
-         items: Hm,
-         games: Um
+         manage: xm,
+         listing: Qm
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L393-L399` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L615-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L615-L671) · [Before (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L393-L399)

```diff
-       return Um.flatMap((mm => {
-         const Um = Hm.filter((Hm => Hm.product.schematicId === mm));
-         return 0 === Um.length ? [] : [{
-           schematicId: mm,
-           items: Um
-         }]
-       }))
+       const {
+         t: am
+       } = (0, ym.A)(), Om = (mm, Qm) => ((0, Xm.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: mm
+       }), xm.send({
+         type: "setListing",
+         field: mm,
+         value: Qm
+       }, `listing:${mm}`)), nm = mm => {
+         const Qm = xm.statusOf(`listing:${mm}`);
+         return Qm && !Qm.ok && (0, sm.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, sm.jsx)(Gm, {
+             status: Qm
+           })
+ ... (41 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L405-L406` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L676-L678) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L405-L406)

```diff
-         schematicId: Um,
-         items: dm
+         value: xm,
+         ariaLabel: Qm,
+         onSave: Xm
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L408` → after: `L680-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L680-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L680-L716) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L408)

```diff
-       return null !== (Hm = dm[0].gameName) && void 0 !== Hm ? Hm : Um
+       const Om = (0, am.useRef)(null),
+         nm = (0, am.useRef)({
+           value: xm,
+           onSave: Xm
+         });
+       nm.current = {
+         value: xm,
+         onSave: Xm
+       };
+       const gm = (0, am.useRef)(null),
+         Ym = (0, am.useRef)(!1),
+         cm = mm => {
+           Ym.current && mm.value !== nm.current.value && mm.value !== gm.current && (gm.current = mm.value, nm.current.onSave(mm.value))
+         };
+       return (0, am.useEffect)((() => {
+         Om.current && document.activeElement !== Om.current && (Om.current.value = xm)
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L413-L415` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L721) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L413-L415)

```diff
-         items: Hm,
-         gamesWithMore: Um,
-         cursor: dm
+         manage: xm
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L417-L428` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L723-L734) · [Before (L417-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L417-L428)

```diff
-       return {
-         games: im({
-           items: Hm,
-           games: Ym([], Hm)
-         }).map((mm => ({
-           ...mm,
-           more: Um.includes(mm.schematicId) ? {
-             from: null
-           } : null
-         }))),
-         cursor: dm
-       }
+       const {
+         lobbyName: Qm,
+         shownLobbyName: am
+       } = (0, Dm.k)("connectedGame");
+       return xm.state.you.canSetVisibility && null !== Qm ? (0, sm.jsx)(xx, {
+         manage: xm,
+         lobbyName: Qm,
+         worldCode: null !== am && void 0 !== am ? am : Qm
+       }, Qm) : (0, sm.jsx)(Qx, {
+         manage: xm,
+         lobbyName: null !== Qm && void 0 !== Qm ? Qm : ""
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L436` → after: `L737-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L737-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L737-L742) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L434-L436)

```diff
-     function AH() {}
-     const DH = (0, dm.memo)((function(mm) {
-       var Hm, Um;
+     function mx(mm) {
+       return mm.map((mm => mm.toLowerCase())).sort().join(",")
+     }
+ 
+     function xx(mm) {
+       var xm;
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L438-L443` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/154.js#L744-L746) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/154.js#L438-L443)

```diff
-         game: dm,
-         counts: xm,
-         players: Bm,
-         assets: Pm,
-         review: Lm,
-         footer: Fm
+         manage: Qm,
+         lobbyName: Om,
+         worldCode: nm
```
