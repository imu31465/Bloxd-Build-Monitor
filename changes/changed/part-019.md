# Changed — Bundle Modifications Report (Part 019 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `19 / 100` (**436** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L123` → after: `L319-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L319-L322) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L123)

```diff
-         children: [(0, tD.jsx)("div", {
+         children: [(0, DU.jsx)("h2", {
+           className: "MemberCoresSectionTitle",
+           children: MU("memberCores:biggerPlans")
+         }), (0, DU.jsx)("div", {
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L125-L126` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L324-L325) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L125-L126)

```diff
-           children: mD("memberCores:getNote")
-         }), (0, tD.jsx)(GD.e, {
+           children: MU((lU = (0, EU.getBillingStore)(), "googlePlay" === lU ? "memberCores:upgradeKeepsRenewalDate" : "appStore" === lU ? "memberCores:upgradeRefundsUnused" : "memberCores:upgradeStartsToday"))
+         }), (0, DU.jsx)(hU.d, {
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L128-L129` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L327-L331) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L128-L129)

```diff
-           loadingLevels: cD,
-           actionLabel: DD => mD("payments:subscribe", {
+           loadingLevels: pU.levels,
+           quiet: aU,
+           mM: vU,
+           startOnCores: !0 === (null === WU || void 0 === WU ? void 0 : WU.some((UU => UU.cores >= AU))) ? AU : 0,
+           actionLabel: UU => MU("payments:upgrade", {
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L134` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L336-L340) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L134)

```diff
-           notice: uD,
+           notice: null !== TU && void 0 !== TU ? TU : qU && nU ? {
+             kind: "info",
+             key: XU.g
+           } : null,
+           closed: qU,
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L137` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L343) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L137)

```diff
-             value: "memberCores"
+             value: "memberCores_upgrade"
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L141` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L346-L348) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L141)

```diff
-             SD(DD, "memberCores")
+             fU(pU, UU, "memberCores").then((UU => {
+               "failed" === (null === UU || void 0 === UU ? void 0 : UU.kind) && UU.errorKey === XU.d && pU.reload()
+             }))
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L144` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L351-L352) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L144)

```diff
-       })
+       });
+       var lU
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L146-L152` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L354-L361) · [Before (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L146-L152)

```diff
-     var HD = aD(2883),
-       QD = aD(10762),
-       rD = aD(5903),
-       qD = aD(1870),
-       BD = aD(3132),
-       JD = aD(10800),
-       RD = aD(10816);
+   },
+   10931: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(1609),
+       cU = aU(5038),
+       XU = aU(1455);
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L156-L159` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L365-L366) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L156-L159)

```diff
-         management: ED,
-         renewalMoves: aD,
-         ownedCores: cD,
-         delegations: mD
+         mine: pU,
+         amountClassName: aU
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L162-L270` → after: `L369-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L369-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L369-L376) · [Before (L162-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L162-L270)

```diff
-         t: kD,
-         selectedLanguage: vD
-       } = (0, yD.H)(), [ID, uD] = (0, TD.useState)(!1), {
-         plans: SD,
-         loadFailed: CD,
-         retry: FD
-       } = (0, sD.e)(ND.d), {
-         subscription: jD,
-         levels: VD,
-         movingTo: eD
-       } = aD, {
-         busy: bD,
-         change: WD
-       } = ED, wD = DD => (0, JD.e)(vD.code, DD, jD.info.currentPeriodEnd), MD = null === SD ? null : (0, nD.f)(SD, VD), AD = VD.every((DD => DD < cD)), PD = jD.actions.planChangedToday;
-       return (0, tD.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (93 more removed lines; see GitHub link above)
+         t: dU
+       } = (0, EU.J)();
+       return (0, XU.jsxs)(XU.Fragment, {
+         children: [(0, XU.jsx)(cU.c, {
+           amount: pU.freeCores,
+           className: aU
+         }), dU(1 === pU.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
+           owned: String(pU.ownedCores)
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L274-L275` → after: `L380-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L380-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L380-L401) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L274-L275)

```diff
-     var oD = aD(10818),
-       LD = aD(6326);
+   },
+   10895: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => vU
+     });
+     var EU = aU(2894),
+       cU = aU(2865),
+       XU = aU(1609),
+       dU = aU(6052),
+       HU = aU(1455);
+     const sU = {
+         keepsUntil: "memberCores:cancelKeepsUntil",
+         endsNow: "memberCores:cancelEndsNow"
+       },
+       hU = {
+         appStore: {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L280` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L405) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L280)

```diff
-         whereToLook: aD
+         subscription: pU
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L282-L300` → after: `L407-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L407-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L407-L414) · [Before (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L282-L300)

```diff
-       const {
-         t: cD
-       } = (0, yD.H)(), mD = null !== (ED = (0, MD.i)()) && void 0 !== ED ? ED : [];
-       return 0 !== mD.length || aD ? (0, tD.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === mD.length && (0, tD.jsx)("div", {
-           className: "MemberCoresNote",
-           children: cD("memberCores:emptyNote")
-         }), mD.length > 0 && (0, tD.jsxs)(tD.Fragment, {
-           children: [(0, tD.jsx)("h2", {
-             className: "MemberCoresSectionTitle",
-             children: cD("memberCores:storePitch")
-           }), (0, tD.jsx)(WD.d, {
-             games: mD,
-             layout: "page",
-             analyticsValue: "page_game"
- ... (3 more removed lines; see GitHub link above)
+       if ("googlePlay" !== (0, cU.getBillingStore)() || null === pU || 0 === pU.actions.changeTo.length || !(0, cU.storeChangesPlansHere)()) return hU;
+       const aU = (0, EU.Q)(pU.info.productId) === EU.G[0];
+       return {
+         ...hU,
+         googlePlay: aU ? {} : {
+           renewingNote: "memberCores:smallerPlanAfterCancel"
+         }
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L303-L304` → after: `L417-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L417-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L417-L421) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L303-L304)

```diff
-     function iD() {
-       var DD, ED, aD, cD, WD;
+     function vU(UU) {
+       let {
+         management: pU,
+         backsMemberships: aU
+       } = UU;
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L307-L430` → after: `L424-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L424-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L424-L429) · [Before (L307-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L307-L430)

```diff
-       } = (0, yD.H)(), {
-         isUserContextUpdating: GD
-       } = (0, eD.d)(), {
-         data: HD,
-         failed: QD
-       } = (0, vD.h)(), rD = (0, ID.i)(nD.k, !0), qD = (0, sD.k)(rD), BD = (0, sD.g)(rD), JD = (0, LD.i)(), RD = (0, VD.d)(null !== (DD = null === JD || void 0 === JD ? void 0 : JD.gamePath) && void 0 !== DD ? DD : null), [iD, zD] = (0, TD.useState)(!1), fD = null !== (ED = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, tD.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: ND("memberCores:noCores")
-         })
-       });
-       return (0, tD.jsxs)("div", {
-         className: mD()("MemberCoresPage", (0, kD.p)()),
-         children: [(0, tD.jsx)("div", {
-           className: "MemberCoresPageBackground",
- ... (108 more removed lines; see GitHub link above)
+       } = (0, XU.J)();
+       return (0, HU.jsx)(dU.f, {
+         management: pU,
+         name: EU("memberCores:planName"),
+         cancelSubtitleKeys: aU ? sU : void 0,
+         storePageKeys: DU(pU)
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L434` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L433) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L434)

```diff
-   10816: (DD, ED, aD) => {
+   10922: (UU, pU, aU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L436` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L435) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L436)

```diff
-       e: () => mD
+       c: () => XU
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L438` → after: `L437-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L437-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L437-L441) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L438)

```diff
-     var cD = aD(1522);
+     var EU = aU(1609);
+ 
+     function cU(UU) {
+       return 6e4 * Math.ceil(UU / 6e4)
+     }
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L441-L454` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L444-L447) · [Before (L441-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L441-L454)

```diff
-       const mD = (0, cD.p)(DD, ED),
-         kD = aD.map((DD => {
-           let {
-             membershipName: ED,
-             game: aD
-           } = DD;
-           return null === aD ? ED : (0, cD.z)(mD, "memberCores:membershipInGame", {
-             membership: ED,
-             game: aD.name
-           })
-         }));
-       return new Intl.ListFormat(mD, {
-         type: "conjunction"
-       }).format(kD)
+       return (0, EU.g)(UU, pU, cU(aU), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L457` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L450) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L457)

```diff
-   8683: (DD, ED, aD) => {
+   8768: (UU, pU, aU) => {
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L459` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L452) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L459)

```diff
-       d: () => yD
+       c: () => AU
```

#### 33. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L461` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L454) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L461)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 34. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L463-L469` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L456-L462) · [Before (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L463-L469)

```diff
-       kD = aD(1911),
-       TD = aD(2025),
-       vD = aD(6015),
-       nD = aD(806),
-       sD = aD(5988),
-       ID = aD(7240),
-       uD = aD(1435);
+       XU = aU(1932),
+       dU = aU(2027),
+       HU = aU(6115),
+       sU = aU(871),
+       hU = aU(6086),
+       DU = aU(7324),
+       vU = aU(1455);
```

#### 35. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L477-L478` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L470-L471) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L477-L478)

```diff
-         yD = (0, sD.f)(ED, cD),
-         SD = (0, vD.h)(yD, {
+         AU = (0, hU.g)(pU, EU),
+         nU = (0, HU.g)(AU, {
```

#### 36. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L487` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L480) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L487)

```diff
-           className: mD()("SchematicImage", ID.m, {
+           className: cU()("SchematicImage", DU.h, {
```

#### 37. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L490-L491` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L483-L484) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L490-L491)

```diff
-           style: (0, ID.i)(SD),
-           children: (0, uD.jsx)(ID.e, {
+           style: (0, DU.f)(nU),
+           children: (0, vU.jsx)(DU.b, {
```

#### 38. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L496` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/148.js#L489) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/148.js#L496)

```diff
-           children: (0, uD.jsx)(kD.e, {
+           children: (0, vU.jsx)(XU.d, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (221 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L4)

```diff
-   8714: (DD, ED, aD) => {
+   8791: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L7-L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L7-L8)

```diff
-       i: () => uD,
-       j: () => SD
+       h: () => nU
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L10-L12)

```diff
-     var cD = aD(1583),
-       mD = (aD(8716), aD(1522)),
-       kD = aD(1399),
+     var EU = aU(1651),
+       cU = (aU(8794), aU(1609)),
+       XU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L14-L17` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L14-L17) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L14-L17)

```diff
-       vD = aD(1883),
-       nD = (aD(70), aD(7544)),
-       sD = aD(1911),
-       ID = aD(1435);
+       HU = aU(1906),
+       sU = (aU(76), aU(7609)),
+       hU = aU(1932),
+       DU = aU(1455);
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L30)

```diff
-       } = (0, mD.H)(), CD = (0, ID.jsxs)(cD.c, {
+       } = (0, cU.J)(), MU = (0, DU.jsxs)(EU.e, {
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L38)

```diff
-         children: [SD(aD), nD && (0, ID.jsx)(sD.e, {
+         children: [nU(aU), sU && (0, DU.jsx)(hU.d, {
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L47)

```diff
-         children: [nD && (0, ID.jsx)(vD.d, {
+         children: [sU && (0, DU.jsx)(HU.g, {
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L64)

```diff
-       return (0, ID.jsx)(cD.c, {
+       return (0, DU.jsx)(EU.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L73)

```diff
-         children: (0, ID.jsx)(nD.d, {
+         children: (0, DU.jsx)(sU.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L98)

```diff
-         children: (0, ID.jsx)(nD.d, {
+         children: (0, DU.jsx)(sU.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L108)

```diff
-   8719: (DD, ED, aD) => {
+   8801: (UU, pU, aU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L110)

```diff
-       c: () => ID
+       d: () => DU
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L112)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L114-L117` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L114-L117) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L114-L117)

```diff
-       kD = aD(8726),
-       TD = aD(1522),
-       vD = aD(1583),
-       nD = aD(1435);
+       XU = aU(8806),
+       dU = aU(1609),
+       HU = aU(1651),
+       sU = aU(1455);
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L126)

```diff
-       } = (0, TD.H)(), mD = (DD.advancedMode ? sD.map((ED => [ED, DD.callbacks[ED]])) : kD.m.map((ED => [ED, DD.callbacks[ED]]))).map((DD => {
+       } = (0, dU.J)(), cU = (UU.advancedMode ? hU.map((pU => [pU, UU.callbacks[pU]])) : XU.m.map((pU => [pU, UU.callbacks[pU]]))).map((UU => {
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L142)

```diff
-         }), (0, nD.jsx)(vD.c, {
+         }), (0, sU.jsx)(HU.e, {
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L155)

```diff
-           nG: cD
+           mq: EU
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L161-L162` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L161-L162) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L161-L162)

```diff
-       } = (0, TD.H)(), ID = aD();
-       return (0, nD.jsxs)(vD.c, {
+       } = (0, dU.J)(), DU = aU();
+       return (0, sU.jsxs)(HU.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L176)

```diff
-             src: `/textures/games/classic/customGames/${ED}.png`,
+             src: `/textures/games/classic/customGames/${pU}.png`,
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L213)

```diff
-   8746: (DD, ED, aD) => {
+   8831: (UU, pU, aU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L217)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L219-L221` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L219-L221) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L219-L221)

```diff
-       kD = aD(1522),
-       TD = aD(1911),
-       vD = aD(1435);
+       XU = aU(1609),
+       dU = aU(1932),
+       HU = aU(1455);
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L230)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L233)

```diff
-         children: [(0, vD.jsx)(TD.e, {
+         children: [(0, HU.jsx)(dU.d, {
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L258)

```diff
-   8738: (DD, ED, aD) => {
+   8822: (UU, pU, aU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L261)

```diff
-       g: () => VD
+       f: () => bU
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L263-L274` → after: `L263-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L263-L274) · [Before (L263-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L263-L274)

```diff
-     var cD = aD(70),
-       mD = aD(3916),
-       kD = aD(1522),
-       TD = aD(8714),
-       vD = aD(1911),
-       nD = aD(1877),
-       sD = aD(2012),
-       ID = aD(8743),
-       uD = aD(8746),
-       yD = aD(1435);
-     const SD = mD.B.map((DD => `worldBuilder:publishingPolicy_${DD}`)),
-       CD = Object.keys(mD.E).map((DD => `worldBuilder:publishingPolicy_${DD}`));
+     var EU = aU(76),
+       cU = aU(3913),
+       XU = aU(1609),
+       dU = aU(8791),
+       HU = aU(1932),
+       sU = aU(1901),
+       hU = aU(2018),
+       DU = aU(8824),
+       vU = aU(8831),
+       AU = aU(1455);
+     const nU = cU.D.map((UU => `worldBuilder:publishingPolicy_${UU}`)),
+       MU = Object.keys(cU.F).map((UU => `worldBuilder:publishingPolicy_${UU}`));
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L280)

```diff
-       return (0, yD.jsx)(ID.b, {
+       return (0, AU.jsx)(DU.d, {
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L297)

```diff
-       return (0, yD.jsxs)(nD.h, {
+       return (0, AU.jsxs)(sU.g, {
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L319)

```diff
-         }), (0, yD.jsx)(TD.i, {
+         }), (0, AU.jsx)(dU.e, {
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L326)

```diff
-           children: (0, yD.jsx)(TD.e, {
+           children: (0, AU.jsx)(dU.c, {
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L338)

```diff
-       } = (0, kD.H)(), [ED, aD] = (0, cD.useState)(!1);
+       } = (0, XU.J)(), [pU, aU] = (0, EU.useState)(!1);
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L340)

```diff
-         children: [(0, yD.jsxs)(sD.Y, {
+         children: [(0, AU.jsxs)(hU.V, {
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L345)

```diff
-           children: [(0, yD.jsx)(vD.e, {
+           children: [(0, AU.jsx)(HU.d, {
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L348)

```diff
-         }), ED && (0, yD.jsx)(nD.h, {
+         }), pU && (0, AU.jsx)(sU.g, {
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L360)

```diff
-   8710: (DD, ED, aD) => {
+   8786: (UU, pU, aU) => {
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L366-L367)

```diff
-     aD(70);
-     var cD = aD(1399),
+     aU(76);
+     var EU = aU(1423),
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L369-L378` → after: `L369-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L369-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L369-L378) · [Before (L369-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L369-L378)

```diff
-       kD = aD(442),
-       TD = aD(8726),
-       vD = aD(727),
-       nD = aD(8714),
-       sD = aD(6082),
-       ID = aD(1911),
-       uD = aD(1522),
-       yD = aD(8719),
-       SD = aD(1583),
-       CD = aD(1435);
+       XU = aU(467),
+       dU = aU(8806),
+       HU = aU(789),
+       sU = aU(8791),
+       hU = aU(6170),
+       DU = aU(1932),
+       vU = aU(1609),
+       AU = aU(8801),
+       nU = aU(1651),
+       MU = aU(1455);
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L387)

```diff
-       return (0, CD.jsxs)(SD.c, {
+       return (0, MU.jsxs)(nU.e, {
```

#### 40. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L397)

```diff
-             children: (0, CD.jsx)(ID.e, {
+             children: (0, MU.jsx)(DU.d, {
```

#### 41. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L474)

```diff
-       } = (0, uD.H)(), eD = !ID, bD = {
+       } = (0, vU.J)(), CU = !DU, rU = {
```

#### 42. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L477)

```diff
-           nG: DD => mD("disableTpRequests", !DD)
+           mq: UU => cU("disableTpRequests", !UU)
```

#### 43. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L481)

```diff
-           nG: DD => mD("disableSpawnProtection", !DD)
+           mq: UU => cU("disableSpawnProtection", !UU)
```

#### 44. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L485)

```diff
-           nG: DD => mD("enableSpawnReset", DD)
+           mq: UU => cU("enableSpawnReset", UU)
```

#### 45. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L489)

```diff
-           nG: DD => mD("enableSmpMarketplace", DD)
+           mq: UU => cU("enableSmpMarketplace", UU)
```

#### 46. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L493) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L493)

```diff
-           nG: DD => mD("enableSurvivalGuns", DD)
+           mq: UU => cU("enableSurvivalGuns", UU)
```

#### 47. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L497)

```diff
-           nG: DD => mD("disableFallDamage", !DD)
+           mq: UU => cU("disableFallDamage", !UU)
```

#### 48. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L501)

```diff
-           nG: DD => mD("enableDayNight", DD)
+           mq: UU => cU("enableDayNight", UU)
```

#### 49. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L518) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L518)

```diff
-               children: (0, CD.jsx)(sD.c, {
+               children: (0, MU.jsx)(hU.d, {
```

#### 50. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L520)

```diff
-                 options: TD.E.map((DD => ({
+                 options: dU.F.map((UU => ({
```

#### 51. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L522)

```diff
-                   label: kD.B[DD]
+                   label: XU.E[UU]
```

#### 52. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L535-L536) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L535-L536)

```diff
-                   max: vD.E,
-                   value: null !== (ED = cD.voidDeathHeight) && void 0 !== ED ? ED : "",
+                   max: HU.A,
+                   value: null !== (pU = EU.voidDeathHeight) && void 0 !== pU ? pU : "",
```

#### 53. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L554-L555` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L554-L555) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L554-L555)

```diff
-                   min: vD.I,
-                   max: vD.F,
+                   min: HU.G,
+                   max: HU.B,
```

#### 54. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L557)

```diff
-                   value: null !== (aD = cD.worldBorder) && void 0 !== aD ? aD : "",
+                   value: null !== (aU = EU.worldBorder) && void 0 !== aU ? aU : "",
```

#### 55. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L571)

```diff
-               children: (0, CD.jsx)(nD.j, {
+               children: (0, MU.jsx)(sU.h, {
```

#### 56. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L585)

```diff
-               children: (0, CD.jsx)(nD.j, {
+               children: (0, MU.jsx)(sU.h, {
```

#### 57. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L594)

```diff
-               children: (0, CD.jsx)(sD.c, {
+               children: (0, MU.jsx)(hU.d, {
```

#### 58. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L598)

```diff
-                   label: kD.g[DD]
+                   label: XU.j[UU]
```

#### 59. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L607)

```diff
-               children: (0, CD.jsx)(nD.j, {
+               children: (0, MU.jsx)(sU.h, {
```

#### 60. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L616)

```diff
-               children: (0, CD.jsx)(nD.j, {
+               children: (0, MU.jsx)(sU.h, {
```

#### 61. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L625)

```diff
-               children: (0, CD.jsx)(nD.j, {
+               children: (0, MU.jsx)(sU.h, {
```

#### 62. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L636)

```diff
-           children: (0, CD.jsx)(yD.c, {
+           children: (0, MU.jsx)(AU.d, {
```

#### 63. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L646)

```diff
-   8705: (DD, ED, aD) => {
+   8781: (UU, pU, aU) => {
```

#### 64. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L648)

```diff
-       g: () => jE,
+       d: () => Wp,
```

#### 65. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L650-L651` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L650-L651) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L650-L651)

```diff
-       e: () => CE,
-       j: () => VE
+       c: () => Tp,
+       f: () => qp
```

#### 66. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L653-L664` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L653-L664) · [Before (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L653-L664)

```diff
-     var cD = aD(70),
-       mD = aD(1870),
-       kD = aD(2012),
-       TD = aD(2361),
-       vD = aD(1522),
-       nD = aD(2025),
-       sD = aD(1883),
-       ID = aD(1911),
-       uD = aD(715),
-       yD = aD(8710),
-       SD = aD(8731),
-       CD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1897),
+       XU = aU(2018),
+       dU = aU(2370),
+       HU = aU(1609),
+       sU = aU(2027),
+       hU = aU(1906),
+       DU = aU(1932),
+       vU = aU(768),
+       AU = aU(8786),
+       nU = aU(8814),
+       MU = aU(1423),
```

#### 67. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L666-L679` → after: `L666-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L666-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L666-L679) · [Before (L666-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L666-L679)

```diff
-       jD = aD(2154),
-       VD = aD(2062),
-       eD = aD(3166),
-       bD = aD(1454),
-       WD = aD(8683),
-       wD = aD(8762),
-       MD = aD(7544),
-       AD = aD(2017),
-       PD = aD(8755),
-       ND = aD(8746),
-       GD = aD(1642),
-       tD = aD(2536),
-       KD = aD(412),
-       HD = aD(2308);
+       VU = aU(2153),
+       bU = aU(2056),
+       CU = aU(3212),
+       rU = aU(1482),
+       TU = aU(8768),
+       fU = aU(8840),
+       WU = aU(7609),
+       qU = aU(2020),
+       lU = aU(8835),
+       RU = aU(8831),
+       FU = aU(1702),
+       PU = aU(2526),
+       IU = aU(434),
+       ZU = aU(2314);
```

#### 68. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L686` → after: `L686-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L686-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L686-L739) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L686)

```diff
-     var XD = aD(1435);
+ 
+     function LU(UU, pU) {
+       const aU = Math.min(1, xU / Math.max(UU, pU));
+       return {
+         width: Math.max(1, Math.round(UU * aU)),
+         height: Math.max(1, Math.round(pU * aU))
+       }
+     }
+ 
+     function GU(UU, pU) {
+       if (UU instanceof uU) return {
+         key: "thumbnail:portraitImagesNotAllowed",
+         reportCode: null
+       };
+       if (UU instanceof YU) return {
+         key: "thumbnail:couldNotCompressImage",
+ ... (38 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L695-L701` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L758) · [Before (L695-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L695-L701)

```diff
-         } = function(DD, ED) {
-           const aD = Math.min(1, QD / Math.max(DD, ED));
-           return {
-             width: Math.max(1, Math.round(DD * aD)),
-             height: Math.max(1, Math.round(ED * aD))
-           }
-         }(DD.naturalWidth, DD.naturalHeight);
+         } = LU(UU.naturalWidth, UU.naturalHeight);
```

#### 70. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L704` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L761) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L704)

```diff
-       if (!kD) throw new Error(`No 2d context for a ${cD}x${mD} canvas`);
+       if (!XU) throw new Error(`No 2d context for a ${EU}x${cU} canvas`);
```

#### 71. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L709` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L766) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L709)

```diff
-       if (!vD.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${cD}x${mD} canvas`);
+       if (!HU.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${EU}x${cU} canvas`);
```

#### 72. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L716-L732` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L780-L782) · [Before (L716-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L716-L732)

```diff
-       const ED = await
-       function(DD) {
-         return new Promise(((ED, aD) => {
-           const cD = new FileReader;
-           cD.onload = () => ED(cD.result), cD.onerror = () => {
-             var DD;
-             return aD(null !== (DD = cD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
-           }, cD.readAsDataURL(DD)
-         }))
-       }(DD), aD = await
-       function(DD) {
-         return new Promise(((ED, aD) => {
-           const cD = new Image;
-           cD.onload = () => ED(cD), cD.onerror = () => aD(new RD("Failed to load image")), cD.src = DD
-         }))
-       }(ED);
- ... (1 more removed lines; see GitHub link above)
+       const pU = await QU(UU),
+         aU = await JU(pU);
+       if (0 === aU.naturalWidth || 0 === aU.naturalHeight) throw new NU(`Image has no size (${aU.naturalWidth}x${aU.naturalHeight})`);
```

#### 73. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L756` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L806) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L756)

```diff
-       } = (0, vD.H)(), [SD, CD] = (0, cD.useState)(null), [jD, VD] = (0, cD.useState)(""), [eD, bD] = (0, cD.useState)(""), [WD, AD] = (0, cD.useState)(!0), [PD, ND] = (0, cD.useState)(!1), GD = (0, cD.useRef)(!1), [QD, oD] = (0, cD.useState)(null), [LD, xD] = (0, cD.useState)(!1 … [truncated]
+       } = (0, HU.J)(), [nU, MU] = (0, EU.useState)(null), [VU, bU] = (0, EU.useState)(""), [CU, rU] = (0, EU.useState)(""), [TU, qU] = (0, EU.useState)(!0), [lU, RU] = (0, EU.useState)(!1), FU = (0, EU.useRef)(!1), [IU, ZU] = (0, EU.useState)(null), [xU, BU] = (0, EU.useState)(!1 … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L760` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L810) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L760)

```diff
-       } = (0, wD.b)({
+       } = (0, fU.e)({
```

#### 75. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L778-L801` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L828) · [Before (L778-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L778-L801)

```diff
-             const DD = function(DD, ED) {
-               if (DD instanceof BD) return {
-                 key: "thumbnail:portraitImagesNotAllowed",
-                 reportCode: null
-               };
-               if (DD instanceof JD) return {
-                 key: "thumbnail:couldNotCompressImage",
-                 reportCode: null
-               };
-               if (DD instanceof RD) {
-                 const DD = ED.name.toLowerCase();
-                 return qD.has(ED.type) || rD.some((ED => DD.endsWith(ED))) ? {
-                   key: "thumbnail:failedToUploadImage",
-                   reportCode: "thumbnail_decode"
-                 } : {
-                   key: "feedback:fileTypeImages",
- ... (8 more removed lines; see GitHub link above)
+             const UU = GU(EU, pU);
```

#### 76. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L806` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L833) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L806)

```diff
-       }), gD = jD.length <= 30 ? jD : `${jD.slice(0,27)}...`, ZD = null !== (ED = null === SD || void 0 === SD ? void 0 : SD.base64Jpg) && void 0 !== ED ? ED : null, OD = eD.trim(), dD = OD.length >= uD.k && OD.length <= uD.g, DE = zD && !SD && !QD, EE = zD && !dD;
+       }), tU = VU.length <= 30 ? VU : `${VU.slice(0,27)}...`, JU = null !== (pU = null === nU || void 0 === nU ? void 0 : nU.base64Jpg) && void 0 !== pU ? pU : null, kU = CU.trim(), oU = kU.length >= vU.f && kU.length <= vU.e, gU = uU && !nU && !IU, mU = uU && !oU;
```

#### 77. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L858` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L885) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L858)

```diff
-               children: (0, XD.jsx)(ID.e, {
+               children: (0, iU.jsx)(DU.d, {
```

#### 78. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L869` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L896) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L869)

```diff
-         }), (0, XD.jsx)(TD.c, {
+         }), (0, iU.jsx)(dU.e, {
```

#### 79. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L878` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L905) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L878)

```diff
-           maxLength: uD.g
+           maxLength: vU.e
```

#### 80. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L882-L883` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L909-L910) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L882-L883)

```diff
-             min: uD.k,
-             max: uD.g
+             min: vU.f,
+             max: vU.e
```

#### 81. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L887` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L914) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L887)

```diff
-           children: [(0, XD.jsx)(MD.d, {
+           children: [(0, iU.jsx)(WU.b, {
```

#### 82. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L899` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L926) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L899)

```diff
-         }), (0, XD.jsx)(kD.m, {
+         }), (0, iU.jsx)(XU.j, {
```

#### 83. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L906` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L933) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L906)

```diff
-                 await sD(SD.base64Jpg, OD, WD ? aD : null)
+                 await hU(nU.base64Jpg, kU, TU ? aU : null)
```

#### 84. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L908-L926` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L935) · [Before (L908-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L908-L926)

```diff
-                 const ED = function(DD) {
-                   var ED;
-                   if (DD instanceof KD.e && DD.errorMessageForUser) return {
-                     key: DD.errorMessageForUser,
-                     params: null !== (ED = DD.errorMessageTranslationParams) && void 0 !== ED ? ED : void 0,
-                     reportCode: null
-                   };
-                   const aD = `thumbnail_upload_${(0,HD.e)(DD)}`;
-                   return DD instanceof KD.e && 429 === DD.httpCode ? {
-                     key: "homePage:changeNameTooFast",
-                     reportCode: aD
-                   } : (0, HD.b)(DD) ? {
-                     key: "homePage:onboardingNameNoAccount",
-                     reportCode: aD
-                   } : {
-                     key: "thumbnail:failedToUploadImage",
- ... (3 more removed lines; see GitHub link above)
+                 const pU = SU(UU);
```

#### 85. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L948` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L957) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L948)

```diff
-       } = (0, vD.H)(), {
+       } = (0, HU.J)(), {
```

#### 86. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L953` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L962) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L953)

```diff
-       } = (0, PD.e)(), KD = (0, PD.g)();
+       } = (0, lU.c)(), IU = (0, lU.e)();
```

#### 87. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L958-L959` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L967-L968) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L958-L959)

```diff
-       sD.isLoggedIn() || HD.push(TD("thumbnail:mustBeLoggedInToUpload")), aD >= uD.Q && HD.push(TD("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: uD.Q
+       hU.isLoggedIn() || ZU.push(dU("thumbnail:mustBeLoggedInToUpload")), aU >= vU.P && ZU.push(dU("thumbnail:thumbnailLimitReachedPleaseDelete", {
+         max: vU.P
```

#### 88. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L963` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L972) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L963)

```diff
-         children: [(0, XD.jsx)(GD.e, {
+         children: [(0, iU.jsx)(FU.c, {
```

#### 89. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L971` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L980) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L971)

```diff
-             children: [(0, XD.jsx)(ID.e, {
+             children: [(0, iU.jsx)(DU.d, {
```

#### 90. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L980` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L989) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L980)

```diff
-         children: [(0, XD.jsx)(GD.e, {
+         children: [(0, iU.jsx)(FU.c, {
```

#### 91. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L990` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L999) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L990)

```diff
-         children: [(0, XD.jsx)(GD.e, {
+         children: [(0, iU.jsx)(FU.c, {
```

#### 92. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1002` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1011) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1002)

```diff
-               children: [(0, XD.jsx)(ID.e, {
+               children: [(0, iU.jsx)(DU.d, {
```

#### 93. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1004` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1013) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1004)

```diff
-               }), (0, XD.jsx)(AD.c, {})]
+               }), (0, iU.jsx)(qU.b, {})]
```

#### 94. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1040` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1049) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1040)

```diff
-                 children: [(0, XD.jsx)(MD.d, {
+                 children: [(0, iU.jsx)(WU.b, {
```

#### 95. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1055` → after: `L1064-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1064-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1064-L1084) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1055)

```diff
-     var hD = aD(1583);
+ 
+     function mU(UU) {
+       let {
+         schematicId: pU,
+         ownedThumbnailCount: aU,
+         onThumbnailReady: EU,
+         onClose: XU
+       } = UU;
+       cU.NotificationProvider.showCustomPopup({
+         body: UU => (0, iU.jsx)(gU, {
+           schematicId: pU,
+           ownedThumbnailCount: aU,
+           onClose: UU,
+           onThumbnailReady: EU
+         }),
+         middleScreenPopupClassName: "SchematicThumbnailPopup",
+ ... (5 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1065` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1094) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1065)

```diff
-       } = (0, vD.H)();
+       } = (0, HU.J)();
```

#### 97. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1068` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1097) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1068)

```diff
-         children: [(0, XD.jsx)(GD.e, {
+         children: [(0, iU.jsx)(FU.c, {
```

#### 98. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1070` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1099) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1070)

```diff
-         }), (0, XD.jsxs)(hD.c, {
+         }), (0, iU.jsxs)(wU.e, {
```

#### 99. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1086` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1115) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1086)

```diff
-           children: [(0, XD.jsxs)(kD.R, {
+           children: [(0, iU.jsxs)(XU.K, {
```

#### 100. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1089` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1118) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1089)

```diff
-             children: [(0, XD.jsx)(ID.e, {
+             children: [(0, iU.jsx)(DU.d, {
```

#### 101. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1092` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1121) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1092)

```diff
-           }), (0, XD.jsx)(kD.i, {
+           }), (0, iU.jsx)(XU.e, {
```

#### 102. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1100` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1129) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1100)

```diff
-     var UD = aD(140);
+     var Up = aU(139);
```

#### 103. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1148` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1177) · [Before (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1148)

```diff
-       } = (0, vD.H)();
+       } = (0, HU.J)();
```

#### 104. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1156` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1185) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1156)

```diff
-         }, DD.thumbnail.id))), (0, XD.jsx)(kD.m, {
+         }, UU.thumbnail.id))), (0, iU.jsx)(XU.j, {
```

#### 105. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1175` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1204) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1175)

```diff
-       } = (0, vD.H)(), kD = null !== (ED = (0, UD.b)(gD, cD.policyId)) && void 0 !== ED ? ED : gD["custom-game-bad-thumbnail"], TD = new Date(cD.at).toLocaleDateString();
+       } = (0, HU.J)(), XU = null !== (pU = (0, Up.c)(ap, EU.policyId)) && void 0 !== pU ? pU : ap["custom-game-bad-thumbnail"], dU = new Date(EU.at).toLocaleDateString();
```

#### 106. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1183` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1212) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1183)

```diff
-           }), null === aD.preview && (0, XD.jsx)(ID.e, {
+           }), null === aU.preview && (0, iU.jsx)(DU.d, {
```

#### 107. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1203` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1232) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1203)

```diff
-               children: [(0, XD.jsx)(ID.e, {
+               children: [(0, iU.jsx)(DU.d, {
```

#### 108. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1210` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1239) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1210)

```diff
-             children: [null !== kD.example && null === cD.reason && `${mD(kD.example)} `, mD(kD.fix)]
+             children: [null !== XU.example && null === EU.reason && `${cU(XU.example)} `, cU(XU.fix)]
```

#### 109. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1215` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1244) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1215)

```diff
-     var dD = aD(1530);
+     var Xp = aU(1577);
```

#### 110. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1218` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1247) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1218)

```diff
-       return null !== DD.preview ? DD.preview : DD.approved ? `${dD.clientSideServerUrls.s3Url}/${(0,jD.h)(DD.id)}` : null
+       return null !== UU.preview ? UU.preview : UU.approved ? `${Xp.clientSideServerUrls.s3Url}/${(0,VU.h)(UU.id)}` : null
```

#### 111. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1239` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1268) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1239)

```diff
-       } = (0, vD.H)(), {
+       } = (0, HU.J)(), {
```

#### 112. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1242` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1271) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1242)

```diff
-       } = (0, bD.d)(), wD = (0, eD.e)(), [MD, AD] = (0, cD.useState)([]), [PD, ND] = (0, cD.useState)([]), [GD, tD] = (0, cD.useState)(!0), [KD, HD] = (0, cD.useState)(!1), [QD, rD] = (0, cD.useState)(null !== (ED = TD.customThumbnailId) && void 0 !== ED ? ED : null), [qD, BD] =  … [truncated]
+       } = (0, rU.d)(), fU = (0, CU.b)(), [WU, qU] = (0, EU.useState)([]), [lU, RU] = (0, EU.useState)([]), [FU, PU] = (0, EU.useState)(!0), [IU, ZU] = (0, EU.useState)(!1), [xU, zU] = (0, EU.useState)(null !== (pU = dU.customThumbnailId) && void 0 !== pU ? pU : null), [BU, uU] =  … [truncated]
```

#### 113. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1252` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1281) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1252)

```diff
-         tD(!0), VD.b.getOwnedThumbnails(CD).then((DD => {
+         PU(!0), bU.e.getOwnedThumbnails(MU).then((UU => {
```

#### 114. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1262` → after: `L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1291) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1262)

```diff
-             return 0 !== cD ? cD : ED.lastUpdatedAt - DD.lastUpdatedAt
+             return 0 !== EU ? EU : pU.lastUpdatedAt - UU.lastUpdatedAt
```

#### 115. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1271` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1300) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1271)

```diff
-         return VD.b.uploadSchematicThumbnail(CD, DD, ED, aD).then((() => {
+         return bU.e.uploadSchematicThumbnail(MU, UU, pU, aU).then((() => {
```

#### 116. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1285` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1314) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1285)

```diff
-         }, !1), VD.b.setSchematicThumbnail(CD, TD.schematicId, DD).then((() => {
+         }, !1), bU.e.setSchematicThumbnail(MU, dU.schematicId, UU).then((() => {
```

#### 117. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1315` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1373) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1315)

```diff
-             className: FD()("ThumbnailActionMsg", `ThumbnailActionMsg--${qD.type}`),
+             className: KU()("ThumbnailActionMsg", `ThumbnailActionMsg--${BU.type}`),
```

#### 118. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1318` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1376) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1318)

```diff
-         }), (0, XD.jsxs)(hD.c, {
+         }), (0, iU.jsxs)(wU.e, {
```

#### 119. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1330` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1388) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1330)

```diff
-                 return VD.b.deleteSchematicThumbnail(CD, EE(ED))
+                 return bU.e.deleteSchematicThumbnail(MU, Hp(pU))
```

#### 120. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1342` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1400) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1342)

```diff
-             children: [(0, XD.jsxs)(hD.c, {
+             children: [(0, iU.jsxs)(wU.e, {
```

#### 121. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1350` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1408) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1350)

```diff
-               children: [(0, XD.jsx)(WD.d, {
+               children: [(0, iU.jsx)(TU.c, {
```

#### 122. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1362` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1420) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1362)

```diff
-               return (0, XD.jsxs)(hD.c, {
+               return (0, iU.jsxs)(wU.e, {
```

#### 123. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1376` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1434) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1376)

```diff
-                 }), (0, XD.jsx)(kD.R, {
+                 }), (0, iU.jsx)(XU.K, {
```

#### 124. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1378-L1407` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1436-L1437) · [Before (L1378-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1378-L1407)

```diff
-                   onClick: ED => async function(DD, ED) {
-                     DD.stopPropagation();
-                     const aD = await mD.NotificationProvider.showCustomPopup({
-                         body: DD => (0, XD.jsx)(YD, {
-                           imageUrl: DE(ED),
-                           thumbnailName: ED.name,
-                           onClose: ED => {
-                             ED && (iD.current = !0), DD()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
-                         onClose: yD
-                       }).getResult(),
-                       cD = iD.current;
-                     iD.current = !1, cD && !0 === aD && (wD.current && zD({
-                       text: SD("thumbnail:deletingThumbnail"),
- ... (14 more removed lines; see GitHub link above)
+                   onClick: pU => yU(pU, UU),
+                   children: (0, iU.jsx)(DU.d, {
```

#### 125. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1415` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1445) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1415)

```diff
-                   children: (0, XD.jsx)(ID.e, {
+                   children: (0, iU.jsx)(DU.d, {
```

#### 126. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1422` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1452) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1422)

```diff
-               }, null !== (ED = DD.id) && void 0 !== ED ? ED : DD.pendingKey)
+               }, null !== (pU = UU.id) && void 0 !== pU ? pU : UU.pendingKey)
```

#### 127. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1429-L1447` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1459) · [Before (L1429-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1429-L1447)

```diff
-                 uD && function(DD) {
-                   let {
-                     schematicId: ED,
-                     ownedThumbnailCount: aD,
-                     onThumbnailReady: cD,
-                     onClose: kD
-                   } = DD;
-                   mD.NotificationProvider.showCustomPopup({
-                     body: DD => (0, XD.jsx)(lD, {
-                       schematicId: ED,
-                       ownedThumbnailCount: aD,
-                       onClose: DD,
-                       onThumbnailReady: cD
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
-                     onClose: kD,
- ... (3 more removed lines; see GitHub link above)
+                 vU && mU({
```

#### 128. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1454` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1466) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1454)

```diff
-               children: [(0, XD.jsx)(ID.e, {
+               children: [(0, iU.jsx)(DU.d, {
```

#### 129. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1465-L1468` → after: `L1477-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1477-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1477-L1480) · [Before (L1465-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1465-L1468)

```diff
-     var cE = aD(3196),
-       mE = aD(8782),
-       kE = aD(8791),
-       TE = aD(8800);
+     var hp = aU(3255),
+       Dp = aU(8878),
+       vp = aU(8885),
+       Ap = aU(8892);
```

#### 130. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1479` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1491) · [Before (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1479)

```diff
-       } = (0, vD.H)(), [nD, sD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(null), [yD, SD] = (0, cD.useState)(!1), CD = (0, eD.e)(), jD = kD && !yD, VD = ED.customTexturePackKey;
+       } = (0, HU.J)(), [sU, hU] = (0, EU.useState)(null), [DU, vU] = (0, EU.useState)(null), [AU, nU] = (0, EU.useState)(!1), MU = (0, CU.b)(), VU = XU && !AU, bU = pU.customTexturePackKey;
```

#### 131. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1483` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1495) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1483)

```diff
-         sD(DD.metaData.id), uD(null !== (ED = DD.metaData.fromFolderName) && void 0 !== ED ? ED : null), (DD.metaData.id !== cE.q.CUSTOM || DD.metaData.fromFolderName) && aD(DD)
+         hU(UU.metaData.id), vU(null !== (pU = UU.metaData.fromFolderName) && void 0 !== pU ? pU : null), (UU.metaData.id !== hp.u.CUSTOM || UU.metaData.fromFolderName) && aU(UU)
```

#### 132. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1486` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1498) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1486)

```diff
-         VD && (SD(!0), (0, mE.e)(VD).then((DD => {
+         bU && (nU(!0), (0, Dp.b)(bU).then((UU => {
```

#### 133. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1488` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1500) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1488)

```diff
-           CD.current && (DD ? (sD(DD.metaData.id), uD(null !== (ED = DD.metaData.fromFolderName) && void 0 !== ED ? ED : null), mD(DD)) : console.error(`No texture pack at ${VD}`))
+           MU.current && (UU ? (hU(UU.metaData.id), vU(null !== (pU = UU.metaData.fromFolderName) && void 0 !== pU ? pU : null), cU(UU)) : console.error(`No texture pack at ${bU}`))
```

#### 134. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1501` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1513) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1501)

```diff
-           children: [(0, XD.jsx)(hD.c, {
+           children: [(0, iU.jsx)(wU.e, {
```

#### 135. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1515` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1527) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1515)

```diff
-           }), Object.values(cE.q).map((DD => (0, XD.jsx)(kE.g, {
+           }), Object.values(hp.u).map((UU => (0, iU.jsx)(vp.g, {
```

#### 136. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1521` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1533) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1521)

```diff
-         }), nD === cE.q.CUSTOM && (0, XD.jsx)(TE.b, {
+         }), sU === hp.u.CUSTOM && (0, iU.jsx)(Ap.e, {
```

#### 137. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1530-L1533` → after: `L1542-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1542-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1542-L1545) · [Before (L1530-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1530-L1533)

```diff
-     var nE = aD(8842),
-       sE = aD(442),
-       IE = aD(8714),
-       uE = aD(6082);
+     var Mp = aU(8929),
+       Kp = aU(467),
+       Vp = aU(8791),
+       bp = aU(6170);
```

#### 138. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1542` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1554) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1542)

```diff
-       const TD = null !== (ED = (0, sE.tb)(aD)) && void 0 !== ED ? ED : "other";
+       const dU = null !== (pU = (0, Kp.Db)(aU)) && void 0 !== pU ? pU : "other";
```

#### 139. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1545` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1557) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1545)

```diff
-         children: [(0, XD.jsx)(IE.i, {
+         children: [(0, iU.jsx)(Vp.e, {
```

#### 140. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1549-L1550` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1561-L1562) · [Before (L1549-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1549-L1550)

```diff
-           children: (0, XD.jsx)(uE.c, {
-             options: sE.fb.map((DD => ({
+           children: (0, iU.jsx)(bp.d, {
+             options: Kp.qb.map((UU => ({
```

#### 141. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1552` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1564) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1552)

```diff
-               label: sE.cb[DD]
+               label: Kp.mb[UU]
```

#### 142. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1556` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1568) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1556)

```diff
-               DD.value !== TD && cD(sE.$[DD.value][0])
+               UU.value !== dU && EU(Kp.eb[UU.value][0])
```

#### 143. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1559` → after: `L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1571) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1559)

```diff
-         }), (0, XD.jsx)(IE.i, {
+         }), (0, iU.jsx)(Vp.e, {
```

#### 144. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1563` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1575) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1563)

```diff
-           children: (0, XD.jsx)(hD.c, {
+           children: (0, iU.jsx)(wU.e, {
```

#### 145. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1567` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1579) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1567)

```diff
-             children: sE.$[TD].map((DD => (0, XD.jsx)(kD.Y, {
+             children: Kp.eb[dU].map((UU => (0, iU.jsx)(XU.V, {
```

#### 146. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1572` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1584) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1572)

```diff
-               children: (0, sE.sb)(DD)
+               children: (0, Kp.Cb)(UU)
```

#### 147. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1578` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1590) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1578)

```diff
-     var SE = aD(8738);
+     var rp = aU(8822);
```

#### 148. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1587` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1599) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1587)

```diff
-       } = (0, vD.H)(), {
+       } = (0, HU.J)(), {
```

#### 149. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1594` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1606) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1594)

```diff
-         children: [(0, XD.jsxs)(yD.d, {
+         children: [(0, iU.jsxs)(AU.e, {
```

#### 150. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1598` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1610) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1598)

```diff
-           children: [(0, XD.jsx)(yD.e, {
+           children: [(0, iU.jsx)(AU.g, {
```

#### 151. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1601` → after: `L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1613) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1601)

```diff
-             children: (0, XD.jsx)(TD.c, {
+             children: (0, iU.jsx)(dU.e, {
```

#### 152. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1606` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1618) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1606)

```diff
-               maxLength: uD.bb
+               maxLength: vU.db
```

#### 153. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1608` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1620) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1608)

```diff
-           }), (0, XD.jsx)(yD.e, {
+           }), (0, iU.jsx)(AU.g, {
```

#### 154. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1610` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1622) · [Before (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1610)

```diff
-             children: (0, XD.jsx)(TD.c, {
+             children: (0, iU.jsx)(dU.e, {
```

#### 155. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1616` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1628) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1616)

```diff
-               maxLength: uD.Z
+               maxLength: vU.bb
```

#### 156. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1629` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1641) · [Before (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1629)

```diff
-           }), (0, XD.jsx)(SE.g, {})]
+           }), (0, iU.jsx)(rp.f, {})]
```

#### 157. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1635` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1647) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1635)

```diff
-         }), !0 === mD.gamePublished && (0, XD.jsx)(yD.d, {
+         }), !0 === cU.gamePublished && (0, iU.jsx)(AU.e, {
```

#### 158. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1655` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1667) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1655)

```diff
-       } = (0, vD.H)(), {
+       } = (0, HU.J)(), {
```

#### 159. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1660` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1672) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1660)

```diff
-       } = ED, yD = (0, PD.k)(), SD = !0 === cD.gamePublished ? uD : null, CD = mD && TD && null === SD;
+       } = pU, AU = (0, lU.f)(), nU = !0 === EU.gamePublished ? vU : null, MU = cU && dU && null === nU;
```

#### 160. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1671` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1683) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1671)

```diff
-         }), (0, XD.jsx)(sD.d, {
+         }), (0, iU.jsx)(hU.g, {
```

#### 161. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1676` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1688) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1676)

```diff
-           children: (0, XD.jsxs)(kD.h, {
+           children: (0, iU.jsxs)(XU.c, {
```

#### 162. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1682` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1694) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1682)

```diff
-               children: [(0, XD.jsx)(ID.e, {
+               children: [(0, iU.jsx)(DU.d, {
```

#### 163. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1701` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1713) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1701)

```diff
-       } = (0, vD.H)();
+       } = (0, HU.J)();
```

#### 164. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1706` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1718) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1706)

```diff
-       const uD = (0, nE.c)(ED, {
+       const vU = (0, Mp.b)(pU, {
```

#### 165. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1717` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1729) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1717)

```diff
-           children: [(0, XD.jsx)(kD.d, {
+           children: [(0, iU.jsx)(XU.b, {
```

#### 166. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1720` → after: `L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1732) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1720)

```diff
-           }), (0, XD.jsx)(yD.d, {
+           }), (0, iU.jsx)(AU.e, {
```

#### 167. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1759` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1771) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1759)

```diff
-   8731: (DD, ED, aD) => {
+   8814: (UU, pU, aU) => {
```

#### 168. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1763-L1764` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1775-L1776) · [Before (L1763-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1763-L1764)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 169. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1766-L1774` → after: `L1778-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1778-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1778-L1786) · [Before (L1766-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1766-L1774)

```diff
-       TD = aD(1522),
-       vD = aD(1911),
-       nD = aD(2012),
-       sD = aD(1883),
-       ID = aD(2025),
-       uD = aD(8738),
-       yD = aD(1877),
-       SD = aD(8755),
-       CD = aD(1435);
+       dU = aU(1609),
+       HU = aU(1932),
+       sU = aU(2018),
+       hU = aU(1906),
+       DU = aU(2027),
+       vU = aU(8822),
+       AU = aU(1901),
+       nU = aU(8835),
+       MU = aU(1455);
```

#### 170. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1784` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1796) · [Before (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1784)

```diff
-       } = (0, TD.H)(), {
+       } = (0, dU.J)(), {
```

#### 171. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1789` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1801) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1789)

```diff
-       } = ED, WD = !VD || !eD, wD = (0, SD.k)(), [MD, AD] = (0, cD.useState)(!1), PD = () => {
+       } = pU, TU = !bU || !CU, fU = (0, nU.f)(), [WU, qU] = (0, EU.useState)(!1), lU = () => {
```

#### 172. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1794` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1806) · [Before (L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1794)

```diff
-         children: [ED.canEditSourceWorld && (0, CD.jsxs)(nD.h, {
+         children: [pU.canEditSourceWorld && (0, MU.jsxs)(sU.c, {
```

#### 173. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1797` → after: `L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1809) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1797)

```diff
-           children: [(0, CD.jsx)(vD.e, {
+           children: [(0, MU.jsx)(HU.d, {
```

#### 174. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1800` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1812) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1800)

```diff
-         }), !jD.gamePublished && (0, CD.jsx)(sD.d, {
+         }), !VU.gamePublished && (0, MU.jsx)(hU.g, {
```

#### 175. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1803` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1815) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1803)

```diff
-             children: null !== mD && void 0 !== mD ? mD : FD("worldBuilder:publishAsGameDescription")
+             children: null !== cU && void 0 !== cU ? cU : KU("worldBuilder:publishAsGameDescription")
```

#### 176. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1805` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1817) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1805)

```diff
-           children: (0, CD.jsxs)(nD.m, {
+           children: (0, MU.jsxs)(sU.j, {
```

#### 177. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1811` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1823) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1811)

```diff
-             children: [(0, CD.jsx)(vD.e, {
+             children: [(0, MU.jsx)(HU.d, {
```

#### 178. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1813` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1825) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1813)

```diff
-             }), " ", FD("worldBuilder:publishAsGame"), " ", (0, CD.jsx)(vD.e, {
+             }), " ", KU("worldBuilder:publishAsGame"), " ", (0, MU.jsx)(HU.d, {
```

#### 179. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1818` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1830) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1818)

```diff
-           children: [(0, CD.jsx)(sD.d, {
+           children: [(0, MU.jsx)(hU.g, {
```

#### 180. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1823` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1835) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1823)

```diff
-             children: (0, CD.jsxs)(nD.R, {
+             children: (0, MU.jsxs)(sU.K, {
```

#### 181. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1826` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1838) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1826)

```diff
-               children: [(0, CD.jsx)(vD.e, {
+               children: [(0, MU.jsx)(HU.d, {
```

#### 182. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1828` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1840) · [Before (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1828)

```diff
-               }), " ", FD("worldBuilder:unpublishAsGame"), " ", (0, CD.jsx)(vD.e, {
+               }), " ", KU("worldBuilder:unpublishAsGame"), " ", (0, MU.jsx)(HU.d, {
```

#### 183. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1832` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1844) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1832)

```diff
-           }), (0, CD.jsxs)(nD.h, {
+           }), (0, MU.jsxs)(sU.c, {
```

#### 184. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1835` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1847) · [Before (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1835)

```diff
-             children: [(0, CD.jsx)(vD.e, {
+             children: [(0, MU.jsx)(HU.d, {
```

#### 185. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1846` → after: `L1858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1858) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1846)

```diff
-         }), MD && (0, CD.jsx)(yD.h, {
+         }), WU && (0, MU.jsx)(AU.g, {
```

#### 186. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1857` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1869) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1857)

```diff
-   8782: (DD, ED, aD) => {
+   8878: (UU, pU, aU) => {
```

#### 187. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1859-L1860` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1871-L1872) · [Before (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1859-L1860)

```diff
-       e: () => TD,
-       i: () => kD
+       b: () => dU,
+       f: () => XU
```

#### 188. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1862-L1863` → after: `L1874-L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1874-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1874-L1875) · [Before (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1862-L1863)

```diff
-     var cD = aD(1530),
-       mD = aD(2062);
+     var EU = aU(1577),
+       cU = aU(2056);
```

#### 189. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1866` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1878) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1866)

```diff
-         return await mD.b.getGame(DD, ED, !0)
+         return await cU.e.getGame(UU, pU, !0)
```

#### 190. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1868-L1869` → after: `L1880-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1880-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1880-L1881) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1868-L1869)

```diff
-         if ((0, mD.c)(aD)) throw aD;
-         return console.error("Failed to get game, asking again", aD), await mD.b.getGame(DD, ED, !0)
+         if ((0, cU.i)(aU)) throw aU;
+         return console.error("Failed to get game, asking again", aU), await cU.e.getGame(UU, pU, !0)
```

#### 191. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1873` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1885) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1873)

```diff
-       const ED = await fetch(`${cD.clientSideServerUrls.s3Url}/${DD}`, {
+       const pU = await fetch(`${EU.clientSideServerUrls.s3Url}/${UU}`, {
```

#### 192. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1879` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1891) · [Before (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1879)

```diff
-       if (!ED.ok) throw new Error(`Failed to download the texture pack (${ED.status})`);
+       if (!pU.ok) throw new Error(`Failed to download the texture pack (${pU.status})`);
```

#### 193. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1883` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1895) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1883)

```diff
-   8755: (DD, ED, aD) => {
+   8835: (UU, pU, aU) => {
```

#### 194. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1886-L1887` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1899) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1886-L1887)

```diff
-       g: () => nD,
-       k: () => sD
+       f: () => hU
```

#### 195. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1889-L1892` → after: `L1901-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1901-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1901-L1904) · [Before (L1889-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1889-L1892)

```diff
-     var cD = aD(70),
-       mD = aD(2062),
-       kD = aD(1522),
-       TD = aD(1454);
+     var EU = aU(76),
+       cU = aU(2056),
+       XU = aU(1609),
+       dU = aU(1482);
```

#### 196. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1908` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1920) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1908)

```diff
-           return mD.b.getCreatorEligibility(ED).then((DD => {
+           return cU.e.getCreatorEligibility(pU).then((UU => {
```

#### 197. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1930-L1931` → after: `L1942-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1942-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1942-L1943) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1930-L1931)

```diff
-           thumbnailUploadWait: null !== nD && nD.until > vD ? nD : null,
-           publishSuspendedUntil: null !== sD && sD > vD ? sD : null
+           thumbnailUploadWait: null !== sU && sU.until > HU ? sU : null,
+           publishSuspendedUntil: null !== hU && hU > HU ? hU : null
```

#### 198. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1940` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1952) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1940)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 199. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1942` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1954) · [Before (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1942)

```diff
-         date: (0, kD.d)(ED.code, aD, cD, {
+         date: (0, XU.g)(pU.code, aU, EU, {
```

#### 200. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1953` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1965) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1953)

```diff
-       } = (0, kD.H)();
+       } = (0, XU.J)();
```

#### 201. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1957` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1969) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1957)

```diff
-           date: (0, kD.d)(ED.code, cD, aD, {
+           date: (0, XU.g)(pU.code, EU, aU, {
```

#### 202. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1966` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1978) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1966)

```diff
-   8842: (DD, ED, aD) => {
+   8929: (UU, pU, aU) => {
```

#### 203. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1968` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1980) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1968)

```diff
-       c: () => bD
+       b: () => rU
```

#### 204. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1970-L1971` → after: `L1982-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1982-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1982-L1983) · [Before (L1970-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1970-L1971)

```diff
-     var cD = aD(70),
-       mD = aD(120),
+     var EU = aU(76),
+       cU = aU(118),
```

#### 205. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L1973-L1984` → after: `L1985-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1985-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L1985-L1996) · [Before (L1973-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L1973-L1984)

```diff
-       TD = aD(412),
-       vD = aD(3916),
-       nD = aD(2116),
-       sD = aD(25),
-       ID = aD(2772),
-       uD = aD(2062),
-       yD = aD(3259),
-       SD = aD(1870),
-       CD = aD(2255),
-       FD = aD(1454),
-       jD = aD(2079),
-       VD = aD(8755);
+       dU = aU(434),
+       HU = aU(3913),
+       sU = aU(2105),
+       hU = aU(28),
+       DU = aU(2760),
+       vU = aU(2056),
+       AU = aU(3308),
+       nU = aU(1897),
+       MU = aU(2265),
+       KU = aU(1482),
+       VU = aU(2071),
+       bU = aU(8835);
```

#### 206. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2024-L2025` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2036-L2037) · [Before (L2024-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2024-L2025)

```diff
-         gameCategory: null !== MD && void 0 !== MD ? MD : DD.gameCategory
-       }), [tD, KD] = (0, cD.useState)("Enter"), [HD, QD] = (0, cD.useState)(void 0), [rD, qD] = (0, cD.useState)(!1), BD = (0, cD.useRef)(eD(DD, DD.gamePublished)), JD = (0, cD.useRef)(void 0), RD = "Enter" === tD, XD = null !== (ED = null === (aD = (0, VD.e)(wD).eligibility) ||  … [truncated]
+         gameCategory: null !== WU && void 0 !== WU ? WU : UU.gameCategory
+       }), [PU, IU] = (0, EU.useState)("Enter"), [ZU, xU] = (0, EU.useState)(void 0), [zU, BU] = (0, EU.useState)(!1), uU = (0, EU.useRef)(CU(UU, UU.gamePublished)), YU = (0, EU.useRef)(void 0), NU = "Enter" === PU, LU = null !== (pU = null === (aU = (0, bU.c)(fU).eligibility) ||  … [truncated]
```

#### 207. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2038` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2050) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2038)

```diff
-         return (0, nD.y)((0, kD.t)(ND.schematicId), ND)
+         return (0, sU.A)((0, XU.w)(RU.schematicId), RU)
```

#### 208. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2044-L2045` → after: `L2056-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2056-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2056-L2057) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2044-L2045)

```diff
-           cD = HD !== JD.current ? HD : void 0;
-         uD.b.updateSchematic(AD, aD, cD, ED).then((ED => {
+           EU = ZU !== YU.current ? ZU : void 0;
+         vU.e.updateSchematic(qU, aU, EU, pU).then((pU => {
```

#### 209. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2049` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2061) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2049)

```diff
-           KD("Success"), xD("customTexturePackKey", cD), BD.current = aD, JD.current = void 0, QD(void 0), !DD || ND.gamePublished || bD || CD.h.showGamePublished(ND.name, zD()), setTimeout((() => {
+           IU("Success"), iU("customTexturePackKey", EU), uU.current = aU, YU.current = void 0, xU(void 0), !UU || RU.gamePublished || rU || MU.k.showGamePublished(RU.name, eU()), setTimeout((() => {
```

#### 210. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2053` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2065) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2053)

```diff
-           if (DD instanceof TD.e && DD.errorMessageForUser === vD.F && void 0 === ED) return KD("Enter"), void qD(!0);
+           if (UU instanceof dU.c && UU.errorMessageForUser === HU.I && void 0 === pU) return IU("Enter"), void BU(!0);
```

#### 211. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2055` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2067) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2055)

```diff
-           (console.error("Failed to save schematic:", DD), KD("Error"), DD instanceof TD.e && DD.errorMessageForUser) && SD.NotificationProvider.showAlertPopup({
+           (console.error("Failed to save schematic:", UU), IU("Error"), UU instanceof dU.c && UU.errorMessageForUser) && nU.NotificationProvider.showAlertPopup({
```

#### 212. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2059` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2071) · [Before (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2059)

```diff
-               subtitle: null !== (aD = DD.errorMessageTranslationParams) && void 0 !== aD ? aD : void 0
+               subtitle: null !== (aU = UU.errorMessageTranslationParams) && void 0 !== aU ? aU : void 0
```

#### 213. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2095` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2107) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2095)

```diff
-           qD(!1), DD && fD(!0, vD.H)
+           BU(!1), UU && QU(!0, HU.M)
```

#### 214. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2098` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2110) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2098)

```diff
-           KD("Loading"), yD.b.getSourceWorld(ND.schematicId).then((DD => {
+           IU("Loading"), AU.d.getSourceWorld(RU.schematicId).then((UU => {
```

#### 215. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2101` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2113) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2101)

```diff
-             }), (0, sD.j)("other"), PD((0, mD.e)("classic", DD)), null === bD || void 0 === bD || bD()
+             }), (0, hU.m)("other"), lU((0, cU.e)("classic", UU)), null === rU || void 0 === rU || rU()
```

#### 216. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2116` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2128) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2116)

```diff
-   8743: (DD, ED, aD) => {
+   8824: (UU, pU, aU) => {
```

#### 217. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2118` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2130) · [Before (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2118)

```diff
-       b: () => nD
+       d: () => sU
```

#### 218. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2120-L2121` → after: `L2132-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2132-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2132-L2133) · [Before (L2120-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2120-L2121)

```diff
-     var cD = aD(70),
-       mD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 219. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2123-L2124` → after: `L2135-L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2135-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2135-L2136) · [Before (L2123-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2123-L2124)

```diff
-       TD = aD(2371),
-       vD = aD(1435);
+       dU = aU(2378),
+       HU = aU(1455);
```

#### 220. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2136` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2148) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2136)

```diff
-         } = (0, TD.j)(sD, "y");
+         } = (0, dU.i)(hU, "y");
```

#### 221. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2152` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/149.js#L2164) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/149.js#L2152)

```diff
-   8716: () => {}
+   8794: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   39703: (DD, ED, aD) => {
+   39959: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L6)

```diff
-       d: () => nD
+       c: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L8)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L10-L12` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L10-L12) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L10-L12)

```diff
-       kD = aD(70),
-       TD = aD(2371),
-       vD = aD(1435);
+       XU = aU(76),
+       dU = aU(2378),
+       HU = aU(1455);
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L20)

```diff
-         nD = (0, TD.j)(cD, "y");
+         sU = (0, dU.i)(EU, "y");
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L32)

```diff
-   42908: (DD, ED, aD) => {
+   43162: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L36-L48` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L36-L48) · [Before (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L36-L48)

```diff
-     aD(8716), aD(39693);
-     var cD = aD(8726),
-       mD = aD(70),
-       kD = aD(3259),
-       TD = aD(1522),
-       vD = aD(1870),
-       nD = aD(39703),
-       sD = aD(8719),
-       ID = aD(2012),
-       uD = aD(1642),
-       yD = aD(3166),
-       SD = aD(39700),
-       CD = aD(1435);
+     aU(8794), aU(39949);
+     var EU = aU(8806),
+       cU = aU(76),
+       XU = aU(3308),
+       dU = aU(1609),
+       HU = aU(1897),
+       sU = aU(39959),
+       hU = aU(8801),
+       DU = aU(2018),
+       vU = aU(1702),
+       AU = aU(3212),
+       nU = aU(39955),
+       MU = aU(1455);
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L78)

```diff
-       } = (0, TD.H)(), [bD, WD] = (0, mD.useState)(cD.v), [wD, MD] = (0, mD.useState)(!1), [AD, PD] = (0, mD.useState)(""), ND = (0, yD.e)(), GD = DD => ({
+       } = (0, dU.J)(), [rU, TU] = (0, cU.useState)(EU.x), [fU, WU] = (0, cU.useState)(!1), [qU, lU] = (0, cU.useState)(""), RU = (0, AU.b)(), FU = UU => ({
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L80)

```diff
-         nG: ED => {
+         mq: pU => {
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L92)

```diff
-         children: [(0, CD.jsx)(uD.e, {
+         children: [(0, MU.jsx)(vU.c, {
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L94)

```diff
-         }), (0, CD.jsx)(nD.d, {
+         }), (0, MU.jsx)(sU.c, {
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L98)

```diff
-             children: [(0, CD.jsx)(SD.c, {
+             children: [(0, MU.jsx)(nU.d, {
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L109)

```diff
-               mapTypes: cD.j,
+               mapTypes: EU.i,
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L112)

```diff
-                 (0, cD.A)(DD) && DD !== bD.mapType && WD({
+                 (0, EU.B)(UU) && UU !== rU.mapType && TU({
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L119)

```diff
-             }), (0, CD.jsx)(sD.c, {
+             }), (0, MU.jsx)(hU.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L131)

```diff
-           children: [(0, CD.jsx)(ID.m, {
+           children: [(0, MU.jsx)(DU.j, {
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L136)

```diff
-               MD(!0), vD(!0), PD(""), kD.b.createPersonalWorld(bD).then((DD => {
+               WU(!0), HU(!0), lU(""), XU.d.createPersonalWorld(rU).then((UU => {
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L151)

```diff
-   8719: (DD, ED, aD) => {
+   8801: (UU, pU, aU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L153)

```diff
-       c: () => ID
+       d: () => DU
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L155)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L157-L160` → after: `L157-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L157-L160) · [Before (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L157-L160)

```diff
-       kD = aD(8726),
-       TD = aD(1522),
-       vD = aD(1583),
-       nD = aD(1435);
+       XU = aU(8806),
+       dU = aU(1609),
+       HU = aU(1651),
+       sU = aU(1455);
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L169)

```diff
-       } = (0, TD.H)(), mD = (DD.advancedMode ? sD.map((ED => [ED, DD.callbacks[ED]])) : kD.m.map((ED => [ED, DD.callbacks[ED]]))).map((DD => {
+       } = (0, dU.J)(), cU = (UU.advancedMode ? hU.map((pU => [pU, UU.callbacks[pU]])) : XU.m.map((pU => [pU, UU.callbacks[pU]]))).map((UU => {
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L185)

```diff
-         }), (0, nD.jsx)(vD.c, {
+         }), (0, sU.jsx)(HU.e, {
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L198)

```diff
-           nG: cD
+           mq: EU
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L204-L205` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L204-L205) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L204-L205)

```diff
-       } = (0, TD.H)(), ID = aD();
-       return (0, nD.jsxs)(vD.c, {
+       } = (0, dU.J)(), DU = aU();
+       return (0, sU.jsxs)(HU.e, {
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L219)

```diff
-             src: `/textures/games/classic/customGames/${ED}.png`,
+             src: `/textures/games/classic/customGames/${pU}.png`,
```

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L256)

```diff
-   39700: (DD, ED, aD) => {
+   39955: (UU, pU, aU) => {
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L258)

```diff
-       c: () => ID,
+       d: () => DU,
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L261-L262` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L261-L262) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L261-L262)

```diff
-     var cD = aD(1583),
-       mD = (aD(70), aD(1399)),
+     var EU = aU(1651),
+       cU = (aU(76), aU(1423)),
```

#### 30. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L264-L267` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L264-L267) · [Before (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L264-L267)

```diff
-       TD = aD(8726),
-       vD = aD(442),
-       nD = aD(1522),
-       sD = aD(1435);
+       dU = aU(8806),
+       HU = aU(467),
+       sU = aU(1609),
+       hU = aU(1455);
```

#### 31. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L278)

```diff
-       } = (0, nD.H)();
+       } = (0, sU.J)();
```

#### 32. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L286)

```diff
-         }), (0, sD.jsx)(cD.c, {
+         }), (0, hU.jsx)(EU.e, {
```

#### 33. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L289)

```diff
-           children: TD.E.map((DD => mD || (0, TD.z)(DD) ? (0, sD.jsx)("button", {
+           children: dU.F.map((UU => cU || (0, dU.z)(UU) ? (0, hU.jsx)("button", {
```

#### 34. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L299)

```diff
-               "--background-image": `url(${vD.C[DD]})`
+               "--background-image": `url(${HU.F[UU]})`
```

#### 35. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L301)

```diff
-             children: vD.B[DD]
+             children: HU.E[UU]
```

#### 36. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L318)

```diff
-       } = (0, nD.H)();
+       } = (0, sU.J)();
```

#### 37. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L326)

```diff
-         }), (0, sD.jsx)(cD.c, {
+         }), (0, hU.jsx)(EU.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L329)

```diff
-           children: ED.map((DD => ID || (0, TD.A)(DD) ? (0, sD.jsx)("button", {
+           children: pU.map((UU => DU || (0, dU.B)(UU) ? (0, hU.jsx)("button", {
```

#### 39. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L339)

```diff
-               "--background-image": `url(${vD.l[DD]})`
+               "--background-image": `url(${HU.p[UU]})`
```

#### 40. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L341)

```diff
-             children: vD.k[DD]
+             children: HU.n[UU]
```

#### 41. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L347)

```diff
-   8726: (DD, ED, aD) => {
+   8806: (UU, pU, aU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L349)

```diff
-       A: () => FD,
+       B: () => KU,
```

#### 43. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L351-L355` → after: `L351-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L351-L355) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L351-L355)

```diff
-       E: () => vD,
-       H: () => sD,
-       c: () => TD,
-       g: () => mD,
-       j: () => uD,
+       F: () => HU,
+       G: () => hU,
+       e: () => dU,
+       h: () => cU,
+       i: () => vU,
```

#### 44. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L358-L360` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L358-L360) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L358-L360)

```diff
-       q: () => nD,
-       s: () => cD,
-       v: () => SD,
+       t: () => sU,
+       w: () => EU,
+       x: () => nU,
```

#### 45. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L401-L402` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/150.js#L401-L402) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/150.js#L401-L402)

```diff
-   8716: () => {},
-   39693: () => {}
+   8794: () => {},
+   39949: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/151.js#L4)

```diff
-   8726: (DD, ED, aD) => {
+   8806: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/151.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/151.js#L6)

```diff
-       A: () => FD,
+       B: () => KU,
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/151.js#L8-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/151.js#L8-L12)

```diff
-       E: () => vD,
-       H: () => sD,
-       c: () => TD,
-       g: () => mD,
-       j: () => uD,
+       F: () => HU,
+       G: () => hU,
+       e: () => dU,
+       h: () => cU,
+       i: () => vU,
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/151.js#L15-L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/151.js#L15-L17)

```diff
-       q: () => nD,
-       s: () => cD,
-       v: () => SD,
+       t: () => sU,
+       w: () => EU,
+       x: () => nU,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (123 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L4)

```diff
-   13845: (DD, ED, aD) => {
+   14014: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L23` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L8) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L8-L23)

```diff
-     var cD = aD(2092),
-       mD = aD(25),
-       kD = aD(7903),
-       TD = aD(70),
-       vD = aD(2e3);
-     var nD = aD(2772),
-       sD = aD(2079),
-       ID = aD(1870),
-       uD = aD(1522),
-       yD = aD(13847),
-       SD = aD(13855),
-       CD = aD(13861),
-       FD = aD(3259),
-       jD = aD(412),
-       VD = aD(1456),
-       eD = aD(1518),
+     var EU = aU(2082),
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L25-L32` → after: `L10-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L10-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L10-L66) · [Before (L25-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L25-L32)

```diff
-       WD = aD(1555),
-       wD = aD(2478),
-       MD = aD(104),
-       AD = aD(806),
-       PD = aD(3104),
-       ND = aD(1803),
-       GD = aD(1991),
-       tD = aD(6782);
+       XU = aU(8030),
+       dU = aU(76),
+       HU = aU(2010);
+ 
+     function sU(UU) {
+       const pU = (0, cU.j)(UU),
+         [aU, EU] = (0, dU.useState)(0),
+         [XU, sU] = (0, dU.useState)(!1);
+       (0, HU.c)("gameJoined", (() => {
+         (0, cU.j)(cU.e.get("gameState")) && (EU((UU => UU + 1)), sU(!0))
+       })), (0, dU.useEffect)((() => {
+         pU || sU(!1)
+       }), [pU]);
+       const hU = "inGame" === UU;
+       return {
+         mounted: hU || pU && XU,
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L35` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L69) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L35)

```diff
-       (0, GD.g)();
+       (0, IU.f)();
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L37` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L71) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L37)

```diff
-           setTimeout(GD.w, 0)
+           setTimeout(IU.t, 0)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L40-L42` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L74) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L40-L42)

```diff
-           (function(DD) {
-             return !/^F\d+$/.test(DD.key) && (0, tD.b)(DD)
-           })(ED) && DD()
+           xU(pU) && UU()
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L48-L57` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L80-L89) · [Before (L48-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L48-L57)

```diff
-     var HD = aD(7154),
-       QD = aD(7685),
-       rD = aD(7536),
-       qD = aD(7443),
-       BD = aD(6930),
-       JD = aD(3274),
-       RD = aD(120),
-       XD = aD(10901),
-       oD = aD(128),
-       LD = aD(721),
+     var BU = aU(7242),
+       uU = aU(7800),
+       YU = aU(7600),
+       NU = aU(7512),
+       LU = aU(7061),
+       GU = aU(3328),
+       SU = aU(118),
+       iU = aU(11024),
+       jU = aU(125),
+       eU = aU(777),
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L59-L65` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L91-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L91-L97) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L59-L65)

```diff
-       iD = aD(7474),
-       zD = aD(715),
-       fD = aD(2062),
-       lD = aD(1877),
-       hD = aD(13866),
-       YD = aD(6723),
-       UD = aD(1435);
+       tU = aU(7534),
+       JU = aU(768),
+       yU = aU(2056),
+       kU = aU(1901),
+       oU = aU(14034),
+       gU = aU(6853),
+       mU = aU(1455);
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L69` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L101) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L69)

```diff
-         YD.i.skipPlayWait()
+         gU.e.skipPlayWait()
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L80-L81` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L112-L113) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L80-L81)

```diff
-       } = (0, uD.H)();
-       return pD(), (0, UD.jsx)(lD.k, {
+       } = (0, nU.J)();
+       return wU(), (0, mU.jsx)(kU.i, {
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L110` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L142) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L110)

```diff
-       return pD(), (0, UD.jsx)(lD.k, {
+       return wU(), (0, mU.jsx)(kU.i, {
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L148` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L180) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L148)

```diff
-       return (0, fD.c)(ED) ? Promise.resolve(!1) : OD(((DD, ED) => (0, UD.jsx)(ZD, {
+       return (0, yU.i)(pU) ? Promise.resolve(!1) : pp(((UU, pU) => (0, mU.jsx)(Up, {
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L163-L174` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L210-L221) · [Before (L163-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L163-L174)

```diff
-     var mE = aD(1233),
-       kE = aD(2662),
-       TE = aD(2643),
-       vE = aD(7429),
-       nE = aD(2571),
-       sE = aD(2597),
-       IE = aD(13874),
-       uE = aD(2536),
-       yE = aD(13876),
-       SE = aD(3178),
-       CE = aD(13879),
-       FE = aD(7191);
+     var hp = aU(1250),
+       Dp = aU(2658),
+       vp = aU(2638),
+       Ap = aU(7505),
+       np = aU(2560),
+       Mp = aU(2593),
+       Kp = aU(14041),
+       Vp = aU(2526),
+       bp = aU(14043),
+       Cp = aU(3233),
+       rp = aU(14047),
+       Tp = aU(7274);
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L180-L187` → after: `L227-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L227-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L227-L258) · [Before (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L180-L187)

```diff
-     var VE = aD(8002),
-       eE = aD(13881),
-       bE = aD(1656),
-       WE = aD(2475),
-       wE = aD(13884),
-       ME = aD(1162),
-       AE = aD(13893),
-       PE = aD(1144);
+ 
+     function Wp(UU, pU, aU, EU) {
+       const cU = (0, rp.i)();
+       XU.matchmakingLibrariesPromise.then((UU => {
+         UU.loadGameAheadOfCode(pU, EU)
+       })).catch((() => {})), (0, rp.m)({
+         key: (0, rp.g)(UU, pU),
+         settled: Promise.all([XU.matchmakingLibrariesPromise, rU.userContextManager.getCurrentUserContext()]).then((EU => {
+           let [XU, dU] = EU;
+           if ((0, rp.i)() !== cU) throw new fp;
+           return aU.mark("phase_ahead_sent"), XU.matchmakeForAhead(UU, pU, dU).then((UU => (aU.markAnswer("ahead", UU), UU)))
+         })).catch((UU => ({
+           result: UU instanceof fp ? WU.c.errorWithCode(UU.message, CU.l.REQUEST_TO_MATCHMAKING, {
+             severity: "low",
+             Fp: !0
+           }) : WU.c.errorWithCode(String(UU), CU.l.REQUEST_TO_MATCHMAKING, {
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L190-L192` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L261-L263) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L190-L192)

```diff
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, XD.g)();
-       const mD = (0, XD.c)((0, RD.e)(DD, ED), cD);
-       return void 0 === aD ? mD : (0, RD.p)(mD, aD)
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, iU.h)();
+       const cU = (0, iU.e)((0, SU.e)(UU, pU), EU);
+       return void 0 === aU ? cU : (0, SU.s)(cU, aU)
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L201` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L287) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L201)

```diff
-       return FD.b.setupDiscordLobby(DD, "classic").then((() => ({
+       return bU.d.setupDiscordLobby(UU, "classic").then((() => ({
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L205` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L291) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L205)

```diff
-         if (console.error("Failed to setup discord lobby", DD), null !== mD.d.get("discordContext") || !ED()) return {
+         if (console.error("Failed to setup discord lobby", UU), null !== cU.e.get("discordContext") || !pU()) return {
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L208` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L294) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L208)

```diff
-         const aD = await (0, TE.c)();
+         const aU = await (0, vp.d)();
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L218` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L325) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L218)

```diff
-       return ED.code === jD.p.REQUEST_TO_MATCHMAKING && !(0, WE.b)(ED.debugResult.error)
+       return pU.code === CU.l.REQUEST_TO_MATCHMAKING && !(0, Pp.b)(pU.debugResult.error)
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L225` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L332) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L225)

```diff
-       const TD = (0, VE.Q)(ED);
+       const XU = (0, qp.K)(pU);
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L228` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L335) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L228)

```diff
-         null === mD.d.get("gameEntrySource") && (0, mD.j)("directPlayUrl"), (0, hD.loadWasmPlay)().catch((() => {})), mD.d.set({
+         null === cU.e.get("gameEntrySource") && (0, cU.m)("directPlayUrl"), (0, oU.loadWasmPlay)().catch((() => {})), cU.e.set({
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L230` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L337) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L230)

```diff
-         }), bD.l.Ou("loadingScreenState", "loadingPage:findingLobby");
+         }), fU.n.Ov("loadingScreenState", "loadingPage:findingLobby");
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L234` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L341) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L234)

```diff
-           discordContext: DD instanceof LD.e ? DD.getSerialisableParams() : null
+           discordContext: UU instanceof eU.g ? UU.getSerialisableParams() : null
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L236-L253` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L343-L347) · [Before (L236-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L236-L253)

```diff
-         const ID = YD.i.playInputAt();
-         (0, nE.i)(null !== ID && void 0 !== ID ? ID : performance.now()), cD.fromTap = null !== ID, cD.mark("phase_join_started");
-         const uD = await async function(DD, ED, aD, cD, mD, TD, vD) {
-           try {
-             await (0, PE.l)(kD.reqLibsLoadedPromise, tE, "Required libraries timed out")
-           } catch (nD) {
-             const DD = nD instanceof PE.f ? `Required libraries still loading after ${tE/1e3} s: ${(0,kD.requiredLibsPending)().join(", ")}` : nD.toString();
-             return WD.c.errorWithCode(DD, jD.p.LOAD_REQUIRED_LIBS, {
-               error: nD,
-               severity: "medium"
-             })
-           }
-           return bD.l.Ou("matchmakeAndPlayStepCompleted", {
-             step: jD.p.LOAD_REQUIRED_LIBS,
-             totalSubSteps: 1
-           }), vD.mark("phase_libs"), (0, kD.matchmakeAndPlayMaybeUnloaded)(DD, ED, aD, cD, mD, TD, vD)
- ... (2 more removed lines; see GitHub link above)
+         const sU = gU.e.playInputAt();
+         (0, np.g)(null !== sU && void 0 !== sU ? sU : performance.now()), EU.fromTap = null !== sU, EU.mark("phase_join_started");
+         const hU = await Lp(UU, pU, aU, HU, dU, XU, EU),
+           vU = hU.isError() ? hU.asError() : null;
+         if (dU.aborted) return vU && (0, bp.g)(hU), DU.gameBridge.send("leaveGame", {
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L256` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L350) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L256)

```diff
-         if (null !== yD && void 0 !== yD && yD.debugResult.ka) return console.log("Join cancelled:", yD.message), null;
+         if (null !== vU && void 0 !== vU && vU.debugResult.Fp) return console.log("Join cancelled:", vU.message), null;
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L262` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L356) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L262)

```diff
-         return GE(), (0, bE.zb)().setGameViewShown(!0), sD.recordJoin(SD, CD), (0, iD.f)(SD), (0, ND.T)(), uD
+         return Yp(), (0, Fp.Bb)().setGameViewShown(!0), HU.recordJoin(AU, nU), (0, tU.d)(AU), (0, PU.S)(), hU
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L264` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L358) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L264)

```diff
-       return TD && (0, mD.j)("updateRejoin"), (0, SE.h)((async mD => {
+       return XU && (0, cU.m)("updateRejoin"), (0, Cp.l)((async cU => {
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L274` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L368) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L274)

```diff
-               DD = VE.m - 1, (0, eE.k)(mD)
+               UU = qp.m - 1, (0, Rp.f)(cU)
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L276-L277` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L370-L371) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L276-L277)

```diff
-             if (!HE(kD) || !await (0, VE.S)((0, VE.y)(DD), mD)) break;
-             cD = (0, VE.A)(cD, DD + 1, "string" === typeof cD && (0, zD.y)(cD)), kD = await vD(cD, ED, aD, mD)
+             if (!jp(HU) || !await (0, qp.M)((0, qp.t)(UU), cU)) break;
+             EU = (0, qp.v)(EU, UU + 1, "string" === typeof EU && (0, JU.y)(EU)), HU = await dU(EU, pU, aU, cU)
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L279` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L373) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L279)

```diff
-           return null !== (sD = kD) && void 0 !== sD && sD.isError() && (0, yE.f)(kD), kD
+           return null !== (sU = HU) && void 0 !== sU && sU.isError() && (0, bp.g)(HU), HU
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L290-L293` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L384-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L384-L387) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L290-L293)

```diff
-         if ((0, sE.k)(), TD) return void(0, sE.j)("rejoin");
-         const cD = (0, ND.G)();
-         null !== cD && (await cD, DD.aborted) || (null !== (aD = oD.c[ED]) && void 0 !== aD && aD.playAdBeforeMatchmaking ? (YD.i.skipPlayWait(), await new Promise((DD => {
-           (0, ND.eb)((() => {
+         if ((0, Mp.q)(), XU) return void(0, Mp.n)("rejoin");
+         const EU = (0, PU.F)();
+         null !== EU && (await EU, UU.aborted) || (null !== (aU = jU.e[pU]) && void 0 !== aU && aU.playAdBeforeMatchmaking ? (gU.e.skipPlayWait(), await new Promise((UU => {
+           (0, PU.hb)((() => {
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L295-L296` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L389-L390) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L295-L296)

```diff
-           }), "video_start", !0, sE.h)
-         }))) : (0, ND.eb)((() => {}), "video_start", !0, sE.j))
+           }), "video_start", !0, Mp.j)
+         }))) : (0, PU.hb)((() => {}), "video_start", !0, Mp.n))
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L303` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L397) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L303)

```diff
-       } = (0, uD.H)(), ED = (0, sD.useNavigatePreserveSearch)(), aD = (0, cD.o)(), FD = (0, cD.z)(), eD = (0, TD.useRef)({
+       } = (0, nU.J)(), pU = (0, vU.useNavigatePreserveSearch)(), aU = (0, EU.u)(), bU = (0, EU.B)(), TU = (0, dU.useRef)({
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L316-L317` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L410-L411) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L316-L317)

```diff
-       } = (0, mD.n)(["gameState", "clientEscMenuOptions"]), iD = (0, TD.useRef)(null), fD = (0, TD.useRef)(!1), lD = (0, TD.useRef)(!1), [pD, gD] = (0, TD.useState)(0);
-       (0, vD.e)(bE.c, (() => {
+       } = (0, cU.o)(["gameState", "clientEscMenuOptions"]), SU = (0, dU.useRef)(null), eU = (0, dU.useRef)(!1), tU = (0, dU.useRef)(!1), [yU, kU] = (0, dU.useState)(0);
+       (0, HU.c)(Fp.d, (() => {
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L320-L321` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L414-L415) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L320-L321)

```diff
-         bD.l.Ou("leftPlayPage")
-       }), []), (0, SE.j)(), (0, SE.n)(), (0, TD.useEffect)((() => {
+         fU.n.Ov("leftPlayPage")
+       }), []), (0, Cp.p)(), (0, Cp.q)(), (0, dU.useEffect)((() => {
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L336` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L430) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L336)

```diff
-         } = eD.current, KD = (0, mE.r)(FD, aD.search);
+         } = TU.current, hU = (0, hp.i)(bU, aU.search);
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L343` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L437) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L343)

```diff
-         const RD = (0, mE.i)(aD.pathname, KD.lobbyName, mD.d.get("discordContext"));
+         const IU = (0, hp.f)(aU.pathname, hU.lobbyName, cU.e.get("discordContext"));
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L346` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L440) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L346)

```diff
-         } else if (!KD.gameNameWithVariation || !(0, zD.x)(KD.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${KD.gameNameWithVariation}`), void GD(-1);
+         } else if (!hU.gameNameWithVariation || !(0, JU.v)(hU.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${hU.gameNameWithVariation}`), void sU(-1);
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L349-L350` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L443-L444) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L349-L350)

```diff
-         if (nD.gameBridge.latest("connectedGame").replay) return void(0, SE.g)(null);
-         if ("releaseCountdown" === (null === (DD = (0, JD.j)(KD.gameNameWithVariation)) || void 0 === DD ? void 0 : DD.type)) return console.error(`Game hasn't been released yet: ${KD.gameNameWithVariation}`), void GD(-1);
+         if (DU.gameBridge.latest("connectedGame").replay) return void(0, Cp.i)(null);
+         if ("releaseCountdown" === (null === (UU = (0, GU.l)(hU.gameNameWithVariation)) || void 0 === UU ? void 0 : UU.type)) return console.error(`Game hasn't been released yet: ${hU.gameNameWithVariation}`), void sU(-1);
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L354` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L448) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L354)

```diff
-         null !== RD ? HD = KE(RD, ZD) : (0, AD.isDiscordClient)() && (0, mE.m)(KD.lobbyName) && (HD = (0, mE.n)(KD.lobbyName, {
+         null !== IU ? nU = Gp(IU, BU) : (0, RU.isDiscordClient)() && (0, hp.g)(hU.lobbyName) && (nU = (0, hp.h)(hU.lobbyName, {
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L357-L373` → after: `L451-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L451-L453) · [Before (L357-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L357-L373)

```diff
-           activityDiscordContextWithin: kE.d,
-           activityDiscordContextByLoggingInAgain: async () => ZD() ? await (0, TE.c)() : null
-         }).then((DD => function(DD, ED) {
-           switch (DD.next) {
-             case "joinWithContext":
-               return KE(DD.discordContext, ED);
-             case "discordLogin":
-             case "home":
-               return {
-                 next: DD.next
-               };
-             case "joinByName":
-               return {
-                 next: "matchmake"
-               }
-           }
- ... (1 more removed lines; see GitHub link above)
+           activityDiscordContextWithin: Dp.b,
+           activityDiscordContextByLoggingInAgain: async () => BU() ? await (0, vp.d)() : null
+         }).then((UU => Sp(UU, BU)), (() => ({
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L377` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L457) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L377)

```diff
-         fD.current = !1, (0, ND.P)(), nD.gameBridge.send("setRequestedReview", null !== (ED = KD.review) && void 0 !== ED ? ED : null), mD.d.set({
+         eU.current = !1, (0, PU.M)(), DU.gameBridge.send("setRequestedReview", null !== (pU = hU.review) && void 0 !== pU ? pU : null), cU.e.set({
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L380-L387` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L460-L461) · [Before (L380-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L380-L387)

```diff
-         const dD = function() {
-             DE.wanted = !1;
-             const DD = {
-               wanted: !0
-             };
-             return DE = DD, () => DD.wanted
-           }(),
-           aE = new IE.d,
+         const kU = cp(),
+           gU = new Kp.e,
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L389` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L463) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L389)

```diff
-           uE = void 0 !== sE && (0, xD.k)(sE);
+           OU = void 0 !== wU && (0, QU.i)(wU);
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L392-L397` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L466) · [Before (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L392-L397)

```diff
-           const DD = function(DD, ED) {
-               const aD = EE;
-               EE = DD;
-               const cD = mD.d.get("gameEntrySource");
-               return "autoReconnect" !== cD && "manualReconnect" !== cD && (null === aD || DD !== aD && !ED && "inGameReplay" !== cD && "partyJoin" !== cD)
-             }(sE, OD),
+           const UU = dp(wU, yU),
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L400` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L469) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L400)

```diff
-               if (aE.mark("phase_pack_begin"), dD()) return (0, wE.h)(), cE(aD), aD.packForGame(sE, cD, dD, DD)
+               if (gU.mark("phase_pack_begin"), kU()) return (0, Ip.k)(), sp(aU), aU.packForGame(wU, EU, kU, UU)
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L407` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L476) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L407)

```diff
-           const aD = uE ? ED : (0, hD.loadWasmPlay)().catch((() => {})),
+           const aU = OU ? pU : (0, oU.loadWasmPlay)().catch((() => {})),
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L414` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L483) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L414)

```diff
-           lobbyName: null !== (cD = KD.lobbyName) && void 0 !== cD ? cD : null,
+           lobbyName: null !== (EU = hU.lobbyName) && void 0 !== EU ? EU : null,
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L416-L418` → after: `L485-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L485-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L485-L487) · [Before (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L416-L418)

```diff
-           discord: null !== RD || (0, mE.m)(KD.lobbyName),
-           adBeforeMatchmaking: void 0 !== sE && !0 === (null === (TD = oD.c[sE]) || void 0 === TD ? void 0 : TD.playAdBeforeMatchmaking),
-           afterAnother: null !== iD.current || (0, SE.c)()
+           discord: null !== IU || (0, hp.g)(hU.lobbyName),
+           adBeforeMatchmaking: void 0 !== wU && !0 === (null === (XU = jU.e[wU]) || void 0 === XU ? void 0 : XU.playAdBeforeMatchmaking),
+           afterAnother: null !== SU.current || (0, Cp.e)()
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L420` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L489) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L420)

```diff
-         (0, CE.h)(null), (0, FE.b)();
+         (0, rp.m)(null), (0, Tp.d)();
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L422-L447` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L491) · [Before (L422-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L422-L447)

```diff
-           (0, nE.f)(function() {
-             var DD;
-             return null !== (DD = YD.i.playInputAt()) && void 0 !== DD ? DD : performance.now()
-           }()),
-           function(DD, ED, aD, cD) {
-             const mD = (0, CE.g)();
-             kD.matchmakingLibrariesPromise.then((DD => {
-               DD.loadGameAheadOfCode(ED, cD)
-             })).catch((() => {})), (0, CE.h)({
-               key: (0, CE.e)(DD, ED),
-               settled: Promise.all([kD.matchmakingLibrariesPromise, VD.userContextManager.getCurrentUserContext()]).then((cD => {
-                 let [kD, TD] = cD;
-                 if ((0, CE.g)() !== mD) throw new jE;
-                 return aD.mark("phase_ahead_sent"), kD.matchmakeForAhead(DD, ED, TD).then((DD => (aD.markAnswer("ahead", DD), DD)))
-               })).catch((DD => ({
-                 result: DD instanceof jE ? WD.c.errorWithCode(DD.message, jD.p.REQUEST_TO_MATCHMAKING, {
- ... (10 more removed lines; see GitHub link above)
+           (0, np.e)(ip()), Wp(pp.lobbyName, pp.game, gU, BU)
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L451` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L495) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L451)

```diff
-         iD.current = null, (0, SE.g)(null);
+         SU.current = null, (0, Cp.i)(null);
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L455` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L499) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L455)

```diff
-         return (0, CE.c)(HD, eE, (DD => {
+         return (0, rp.e)(nU, ap, (UU => {
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L460` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L504) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L460)

```diff
-           ZD() && (aE.mark("phase_gate"), "matchmake" === ED ? rE(null !== aD && void 0 !== aD ? aD : KD.lobbyName, aD ? "classic" : KD.gameNameWithVariation, KD.directJoinVmUrl, aE).then((DD => {
+           BU() && (gU.mark("phase_gate"), "matchmake" === pU ? Qp(null !== aU && void 0 !== aU ? aU : hU.lobbyName, aU ? "classic" : hU.gameNameWithVariation, hU.directJoinVmUrl, gU).then((UU => {
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L465-L467` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L509-L511) · [Before (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L465-L467)

```diff
-                   kD = null !== (ED = cD.debugResult.severity) && void 0 !== ED ? ED : "high";
-                 if (bD.l.Ou("joinFailed", {
-                     step: null !== (aD = cD.code) && void 0 !== aD ? aD : null,
+                   XU = null !== (pU = EU.debugResult.severity) && void 0 !== pU ? pU : "high";
+                 if (fU.n.Ov("joinFailed", {
+                     step: null !== (aU = EU.code) && void 0 !== aU ? aU : null,
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L469-L473` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L513-L517) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L469-L473)

```diff
-                   }), (0, WE.b)(cD.debugResult.error)) return void WE.f.reload();
-                 if (cD.code === jD.p.SHADER_PACK) return void(0, vE.d)(cD.message, GD);
-                 const TD = mD.d.get("gameEntrySource"),
-                   vD = (0, XD.g)(),
-                   sD = cD.code === jD.p.INITIALISE_WEBGL ? (0, rD.d)() : null,
+                   }), (0, Pp.b)(EU.debugResult.error)) return void Pp.e.reload();
+                 if (EU.code === CU.l.SHADER_PACK) return void(0, Ap.b)(EU.message, sU);
+                 const dU = cU.e.get("gameEntrySource"),
+                   vU = (0, iU.h)(),
+                   nU = EU.code === CU.l.INITIALISE_WEBGL ? (0, YU.b)() : null,
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L479-L480` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L523-L524) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L479-L480)

```diff
-                 else if (null !== sD) VD = (0, rD.i)(sD);
-                 else if (FD instanceof BD.k) VD = (0, qD.h)(FD);
+                 else if (null !== nU) rU = (0, YU.f)(nU);
+                 else if (bU instanceof LU.o) rU = (0, NU.e)(bU);
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L494-L495` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L538-L539) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L494-L495)

```diff
-                   let aD = (0, yD.f)(cD.message);
-                   ED ? aD = uD("general:gameFilesStalled") : cD.debugResult.gameServerUnreachable ? aD = uD((0, MD.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, SD.f)(cD.debugResult.joinFailure) && (aD = uD((0, SD.j)()));
+                   let aU = (0, MU.d)(EU.message);
+                   pU ? aU = HU("general:gameFilesStalled") : EU.debugResult.gameServerUnreachable ? aU = HU((0, lU.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, KU.d)(EU.debugResult.joinFailure) && (aU = HU((0, KU.k)()));
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L498` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L542) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L498)

```diff
-                     title: jD.O[cD.code],
+                     title: CU.U[EU.code],
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L505` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L549) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L505)

```diff
-                         children: (0, UD.jsx)(QD.b, {
+                         children: (0, mU.jsx)(uU.d, {
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L516` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L560) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L516)

```diff
-                     (0, mD.j)(TD);
+                     (0, cU.m)(dU);
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L539` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L583) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L539)

```diff
-             bD.l.Ou("joinFailed", {
+             fU.n.Ov("joinFailed", {
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L543` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L587) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L543)

```diff
-             const ED = (0, XD.g)();
+             const pU = (0, iU.h)();
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L553` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L597) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L553)

```diff
-                   children: (0, UD.jsx)(QD.b, {
+                   children: (0, mU.jsx)(uU.d, {
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L563` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L607) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L563)

```diff
-           })) : "discordLogin" === ED ? ((0, PD.e)(), (0, sD.navigateToHomePage)()) : "home" === ED ? (0, sD.navigateToHomePage)() : GD(-1))
+           })) : "discordLogin" === pU ? ((0, FU.c)(), (0, vU.navigateToHomePage)()) : "home" === pU ? (0, vU.navigateToHomePage)() : sU(-1))
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L568-L569` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L612-L613) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L568-L569)

```diff
-         const DD = "inGame" === RD && (0, HD.k)();
-         LD.disableFullscreen && (0, GD.i)() ? (0, GD.p)() : LD.disableFullscreen || !(0, GD.l)() || DD || (0, GD.y)({
+         const UU = "inGame" === ZU && (0, BU.g)();
+         xU.disableFullscreen && (0, IU.i)() ? (0, IU.o)() : xU.disableFullscreen || !(0, IU.l)() || UU || (0, IU.w)({
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L579` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L623) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L579)

```diff
-           ED = (0, bD.m)("appManagerUpdated|isTouchScreen", GE);
+           pU = (0, fU.o)("appManagerUpdated|isTouchScreen", Yp);
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L584-L611` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L628-L629) · [Before (L584-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L584-L611)

```diff
-       const ZD = function(DD) {
-           const ED = (0, mD.i)(DD),
-             [aD, cD] = (0, TD.useState)(0),
-             [kD, nD] = (0, TD.useState)(!1);
-           (0, vD.e)("gameJoined", (() => {
-             (0, mD.i)(mD.d.get("gameState")) && (cD((DD => DD + 1)), nD(!0))
-           })), (0, TD.useEffect)((() => {
-             ED || nD(!1)
-           }), [ED]);
-           const sD = "inGame" === DD;
-           return {
-             mounted: sD || ED && kD,
-             shown: sD,
-             key: aD
-           }
-         }(RD),
- ... (12 more removed lines; see GitHub link above)
+       const gU = sU(ZU),
+         wU = hU();
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L613` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L631) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L613)

```diff
-         children: [(0, mD.i)(RD) && void 0 !== OD && (0, UD.jsx)(OD, {}), ZD.mounted && (0, UD.jsx)(kD.InGameUi, {
+         children: [(0, cU.j)(ZU) && void 0 !== wU && (0, mU.jsx)(wU, {}), gU.mounted && (0, mU.jsx)(XU.InGameUi, {
```

#### 70. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L619` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L637) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L619)

```diff
-   13861: (DD, ED, aD) => {
+   14028: (UU, pU, aU) => {
```

#### 71. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L622` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L640) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L622)

```diff
-       g: () => VD
+       d: () => bU
```

#### 72. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L624-L625` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L642-L643) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L624-L625)

```diff
-     var cD = aD(412),
-       mD = aD(879),
+     var EU = aU(434),
+       cU = aU(951),
```

#### 73. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L627-L636` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L645-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L645-L654) · [Before (L627-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L627-L636)

```diff
-       TD = aD(1366),
-       vD = aD(715),
-       nD = aD(2772),
-       sD = aD(3274),
-       ID = aD(2062),
-       uD = aD(1870),
-       yD = aD(1456),
-       SD = aD(13855),
-       CD = aD(2079),
-       FD = aD(2108);
+       dU = aU(1398),
+       HU = aU(768),
+       sU = aU(2760),
+       hU = aU(3328),
+       DU = aU(2056),
+       vU = aU(1897),
+       AU = aU(1484),
+       nU = aU(14022),
+       MU = aU(2071),
+       KU = aU(2097);
```

#### 74. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L640-L651` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L658-L660) · [Before (L640-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L640-L651)

```diff
-         kD = aD || ED.code === cD.p.REQUEST_TO_MATCHMAKING ? (0, SD.l)(ED.message) : null;
-       if (null !== kD) return wD(DD, DD((0, SD.o)(kD)), DD(SD.m[kD])), !0;
-       if (aD) return async function(DD) {
-         const {
-           gameNameWithVariation: ED,
-           lobbyName: aD,
-           shownLobbyName: cD
-         } = nD.gameBridge.latest("connectedGame"), mD = "classic" === ED && (0, vD.u)(aD) ? cD : await (0, sD.g)(DD, ED, aD);
-         return "" !== mD ? DD("general:cantJoinGame", {
-           game: mD
-         }) : DD("general:cantJoinThisGame")
-       }(DD).then((aD => {
+         XU = aU || pU.code === EU.l.REQUEST_TO_MATCHMAKING ? (0, nU.m)(pU.message) : null;
+       if (null !== XU) return lU(UU, UU((0, nU.q)(XU)), UU(nU.p[XU])), !0;
+       if (aU) return qU(UU).then((aU => {
```

#### 75. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L657-L667` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L666) · [Before (L657-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L657-L667)

```diff
-       return ID === mD.b.reviewLobbyEmpty.code ? (wD(DD, DD("general:cantJoinThisGame"), mD.b.reviewLobbyEmpty.text), !0) : ID === mD.b.schematicNotPublished.code ? (async function(DD, ED) {
-         const aD = eD(),
-           cD = await WD(aD);
-         if (null === cD || cD.gamePublished || !await async function(DD) {
-             const ED = await yD.userContextManager.getCurrentUserContext();
-             return !ED.playerHasRank("developer") || ED.getPlayerName() === DD.owner.name
-           }(cD)) return void wD(DD, DD("general:cantJoinThisGame"), ED);
-         await bD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
-           game: cD.name
-         }), DD("studio:publishInStudio"), aD)
-       }(DD, ED.message), !0) : (ID === mD.b.schematicBanned.code || ID === mD.b.customGameTakenDown.code) && (WD(eD()).then((ED => {
+       return HU === cU.c.reviewLobbyEmpty.code ? (lU(UU, UU("general:cantJoinThisGame"), cU.c.reviewLobbyEmpty.text), !0) : HU === cU.c.schematicNotPublished.code ? (CU(UU, pU.message), !0) : (HU === cU.c.schematicBanned.code || HU === cU.c.customGameTakenDown.code) && (WU(TU()). … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L673` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L672) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L673)

```diff
-       !0 !== (null === ED || void 0 === ED ? void 0 : ED.takenDown) ? wD(DD, DD("general:cantJoinThisGame"), mD.b.customGameTakenDown.text) : bD(DD, "lock", DD("studio:gameTakenDownTitle", {
+       !0 !== (null === pU || void 0 === pU ? void 0 : pU.takenDown) ? lU(UU, UU("general:cantJoinThisGame"), cU.c.customGameTakenDown.text) : fU(UU, "lock", UU("studio:gameTakenDownTitle", {
```

#### 77. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L679` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L689) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L679)

```diff
-       return (0, kD.r)(nD.gameBridge.latest("connectedGame").gameNameWithVariation)
+       return (0, XU.s)(sU.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 78. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L687` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L697) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L687)

```diff
-       }).getResult() && (0, CD.navigatePreserveSearch)((0, FD.r)((0, TD.d)(mD), "manage"))
+       }).getResult() && (0, MU.navigatePreserveSearch)((0, KU.t)((0, dU.d)(cU), "manage"))
```

#### 79. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L691` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L701) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L691)

```diff
-         return await ID.b.getGame(await yD.userContextManager.getCurrentUserContext(), DD, !0)
+         return await DU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
```

#### 80. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L693` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L703) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L693)

```diff
-         return (0, ID.c)(ED) || console.error(`Failed to get game ${DD}`, ED), null
+         return (0, DU.i)(pU) || console.error(`Failed to get game ${UU}`, pU), null
```

#### 81. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L707` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L727) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L707)

```diff
-   10901: (DD, ED, aD) => {
+   11024: (UU, pU, aU) => {
```

#### 82. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L710-L713` → after: `L730-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L730-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L730-L733) · [Before (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L710-L713)

```diff
-       c: () => CD,
-       g: () => SD,
-       i: () => uD,
-       m: () => yD
+       e: () => KU,
+       h: () => MU,
+       k: () => vU,
+       n: () => nU
```

#### 83. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L715-L720` → after: `L735-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L735-L740) · [Before (L715-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L715-L720)

```diff
-     var cD = aD(10905),
-       mD = aD(412),
-       kD = aD(2062),
-       TD = aD(117),
-       vD = aD(1456),
-       nD = aD(10903);
+     var EU = aU(11034),
+       cU = aU(434),
+       XU = aU(2056),
+       dU = aU(116),
+       HU = aU(1484),
+       sU = aU(11029);
```

#### 84. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L728-L729` → after: `L748-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L748-L773) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L728-L729)

```diff
-       } = ED, kD = null !== mD && cD.d.test(mD) ? `~${mD}` : "";
-       return "start" === aD ? "" === kD ? DD : `${DD}${ID}${kD}` : `${DD}${sD}${kD}`
+       } = pU, XU = null !== cU && EU.c.test(cU) ? `~${cU}` : "";
+       return "start" === aU ? "" === XU ? UU : `${UU}${DU}${XU}` : `${UU}${hU}${XU}`
+     }
+ 
+     function AU(UU) {
+       const pU = UU.includes(DU),
+         aU = pU ? DU : hU,
+         cU = UU.indexOf(aU),
+         XU = cU < 0 ? UU : UU.slice(0, cU);
+       if (!(0, EU.o)(XU)) return null;
+       if (cU < 0) return {
+         key: XU,
+         start: {
+           from: "start",
+           followEntityId: null
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L734-L755` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L778) · [Before (L734-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L734-L755)

```diff
-       return null === DD ? null : (TD.currentUrl.removeSearchParam(TD.MATCH_REPLAY_PARAM), function(DD) {
-         const ED = DD.includes(ID),
-           aD = ED ? ID : sD,
-           mD = DD.indexOf(aD),
-           kD = mD < 0 ? DD : DD.slice(0, mD);
-         if (!(0, cD.o)(kD)) return null;
-         if (mD < 0) return {
-           key: kD,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const TD = DD.slice(mD + aD.length);
-         return "" === TD || TD.startsWith("~") ? {
-           key: kD,
- ... (6 more removed lines; see GitHub link above)
+       return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), AU(UU))
```

#### 86. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L769` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L792) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L769)

```diff
-       (0, nD.i)(nD.b.matchDownloading);
+       (0, sU.g)(sU.b.matchDownloading);
```

#### 87. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L772` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L795) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L772)

```diff
-           bytes: await kD.b.getMatchReplay(await vD.userContextManager.getCurrentUserContext(), DD),
+           bytes: await XU.e.getMatchReplay(await HU.userContextManager.getCurrentUserContext(), UU),
```

#### 88. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L779` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L802) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L779)

```diff
-         const DD = ED instanceof mD.e && 435 === ED.httpCode && (0, cD.k)(ED.responseBody) ? nD.b.matchNotKept : nD.b.matchDownloadFailed;
+         const UU = pU instanceof cU.c && 435 === pU.httpCode && (0, EU.k)(pU.responseBody) ? sU.b.matchNotKept : sU.b.matchDownloadFailed;
```

#### 89. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L784` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L807) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L784)

```diff
-         (0, nD.f)(nD.b.matchDownloading)
+         (0, sU.e)(sU.b.matchDownloading)
```

#### 90. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L788` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L811) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L788)

```diff
-   10903: (DD, ED, aD) => {
+   11029: (UU, pU, aU) => {
```

#### 91. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L791-L793` → after: `L814-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L814-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L814-L816) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L791-L793)

```diff
-       f: () => sD,
-       i: () => ID,
-       j: () => nD
+       e: () => hU,
+       g: () => DU,
+       k: () => sU
```

#### 92. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L795` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L818) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L795)

```diff
-     var cD = aD(28);
+     var EU = aU(31);
```

#### 93. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L914` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L937) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L914)

```diff
-       cD.l.Ou("hideBottomMessage", DD.text)
+       EU.n.Ov("hideBottomMessage", UU.text)
```

#### 94. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L919-L920` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L942-L943) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L919-L920)

```diff
-       const aD = null !== (ED = DD.timeoutMs) && void 0 !== ED ? ED : "Error" === DD.type ? mD : kD;
-       cD.l.Ou("showBottomMessage", {
+       const aU = null !== (pU = UU.timeoutMs) && void 0 !== pU ? pU : "Error" === UU.type ? cU : XU;
+       EU.n.Ov("showBottomMessage", {
```

#### 95. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L927` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L950) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L927)

```diff
-   13884: (DD, ED, aD) => {
+   14056: (UU, pU, aU) => {
```

#### 96. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L929-L931` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L952-L954) · [Before (L929-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L929-L931)

```diff
-       d: () => nD,
-       e: () => TD,
-       h: () => vD,
+       c: () => sU,
+       g: () => dU,
+       k: () => HU,
```

#### 97. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L957` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L980) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L957)

```diff
-   13855: (DD, ED, aD) => {
+   14022: (UU, pU, aU) => {
```

#### 98. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L960-L963` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L984-L985) · [Before (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L960-L963)

```diff
-       f: () => nD,
-       i: () => TD,
-       j: () => ID,
-       l: () => uD,
+       g: () => dU,
+       k: () => DU,
```

#### 99. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L965` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L987-L988) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L965)

```diff
-       o: () => yD
+       p: () => nU,
+       q: () => AU
```

#### 100. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L967-L968` → after: `L990-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L990-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L990-L991) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L967-L968)

```diff
-     var cD = aD(879),
-       mD = aD(8726);
+     var EU = aU(951),
+       cU = aU(8806);
```

#### 101. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L971` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L994) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L971)

```diff
-       return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
+       return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 102. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L977` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1000) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L977)

```diff
-     const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);
+     const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);
```

#### 103. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L990` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1013) · [Before (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L990)

```diff
-       return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
+       return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
```

#### 104. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1003` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1026) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1003)

```diff
-   13893: (DD, ED, aD) => {
+   14060: (UU, pU, aU) => {
```

#### 105. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1007-L1009` → after: `L1030-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1030-L1032) · [Before (L1007-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1007-L1009)

```diff
-     var cD = aD(25),
-       mD = aD(1162),
-       kD = aD(104);
+     var EU = aU(28),
+       cU = aU(1193),
+       XU = aU(106);
```

#### 106. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1012-L1013` → after: `L1035-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1035-L1036) · [Before (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1012-L1013)

```diff
-       const DD = cD.d.get("clientEscMenuOptions");
-       return cD.d.get("isTouchScreen") || (0, kD.isMobile)() ? (0, mD.t)(DD) : DD.mouseSensitivity
+       const UU = EU.e.get("clientEscMenuOptions");
+       return EU.e.get("isTouchScreen") || (0, XU.isMobile)() ? (0, cU.u)(UU) : UU.mouseSensitivity
```

#### 107. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1016` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1039) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1016)

```diff
-   13847: (DD, ED, aD) => {
+   14017: (UU, pU, aU) => {
```

#### 108. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1018-L1019` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1041-L1042) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1018-L1019)

```diff
-       b: () => sD,
-       f: () => nD
+       c: () => DU,
+       d: () => hU
```

#### 109. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1021` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1044) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1021)

```diff
-     var cD = aD(148);
+     var EU = aU(153);
```

#### 110. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1031-L1037` → after: `L1054-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1054-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1054-L1062) · [Before (L1031-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1031-L1037)

```diff
-       return function(DD) {
-         if (null === (0, cD.sd)(DD)) return !1;
-         const {
-           params: ED
-         } = DD;
-         return void 0 === ED || "object" === typeof ED && null !== ED && Object.values(ED).every((DD => "string" === typeof DD))
-       }(ED) ? ED : DD
+       return XU(pU) ? pU : UU
+     }
+ 
+     function XU(UU) {
+       if (null === (0, EU.Id)(UU)) return !1;
+       const {
+         params: pU
+       } = UU;
+       return void 0 === pU || "object" === typeof pU && null !== pU && Object.values(pU).every((UU => "string" === typeof UU))
```

#### 111. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1039-L1040` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1064-L1065) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1039-L1040)

```diff
-     var kD = aD(1522),
-       TD = aD(1559);
+     var dU = aU(1609),
+       HU = aU(1628);
```

#### 112. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1043` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1068) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1043)

```diff
-       return (0, kD.z)(TD.g.get().getCurrentLanguageCode(), DD.translationKey, DD.params)
+       return (0, dU.G)(HU.f.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
```

#### 113. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1048` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1073) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1048)

```diff
-       return "string" === typeof ED ? ED : vD(ED)
+       return "string" === typeof pU ? pU : sU(pU)
```

#### 114. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1053` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1078) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1053)

```diff
-       return "string" === typeof ED ? ED : vD({
+       return "string" === typeof pU ? pU : sU({
```

#### 115. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1061` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1086) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1061)

```diff
-   10905: (DD, ED, aD) => {
+   11034: (UU, pU, aU) => {
```

#### 116. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1063` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1088) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1063)

```diff
-       d: () => ID,
+       c: () => DU,
```

#### 117. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1078` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1103) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1078)

```diff
-       nD = new RegExp(`^${kD.replace(/\//g,"\\/")}\\d{8}\\/[${vD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+       sU = new RegExp(`^${XU.replace(/\//g,"\\/")}\\d{8}\\/[${HU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
```

#### 118. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1085` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1110) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1085)

```diff
-     new RegExp(`(${nD.source})|(${uD.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+     new RegExp(`(${sU.source})|(${vU.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
```

#### 119. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1088-L1090` → after: `L1113-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1113-L1117) · [Before (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1088-L1090)

```diff
-       return sD(DD) || function(DD) {
-         return "string" === typeof DD && uD.test(DD)
-       }(DD)
+       return "string" === typeof UU && vU.test(UU)
+     }
+ 
+     function nU(UU) {
+       return hU(UU) || AU(UU)
```

#### 120. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1093` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1120) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1093)

```diff
-   8726: (DD, ED, aD) => {
+   8806: (UU, pU, aU) => {
```

#### 121. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1095` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1122) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1095)

```diff
-       A: () => FD,
+       B: () => KU,
```

#### 122. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1097-L1101` → after: `L1124-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1124-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1124-L1128) · [Before (L1097-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1097-L1101)

```diff
-       E: () => vD,
-       H: () => sD,
-       c: () => TD,
-       g: () => mD,
-       j: () => uD,
+       F: () => HU,
+       G: () => hU,
+       e: () => dU,
+       h: () => cU,
+       i: () => vU,
```

#### 123. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1104-L1106` → after: `L1131-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1131-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/152.js#L1131-L1133) · [Before (L1104-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/152.js#L1104-L1106)

```diff
-       q: () => nD,
-       s: () => cD,
-       v: () => SD,
+       t: () => sU,
+       w: () => EU,
+       x: () => nU,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (445 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   13855: (DD, ED, aD) => {
+   14022: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L7-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L8-L9) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L7-L10)

```diff
-       f: () => nD,
-       i: () => TD,
-       j: () => ID,
-       l: () => uD,
+       g: () => dU,
+       k: () => DU,
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L12` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L11-L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L12)

```diff
-       o: () => yD
+       p: () => nU,
+       q: () => AU
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L14-L15)

```diff
-     var cD = aD(879),
-       mD = aD(8726);
+     var EU = aU(951),
+       cU = aU(8806);
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L18)

```diff
-       return TD(DD) === cD.b.gameOrPluginOnPlayerAuthRejected.code
+       return dU(UU) === EU.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L24)

```diff
-     const vD = new Set([cD.b.failedConnectionArgs.code, cD.b.failedConnectionArgs2.code, cD.b.failedConnectionArgs4.code, cD.b.failedConnectionArgs5.code]);
+     const HU = new Set([EU.c.failedConnectionArgs.code, EU.c.failedConnectionArgs2.code, EU.c.failedConnectionArgs4.code, EU.c.failedConnectionArgs5.code]);
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L37)

```diff
-       return null !== (ED = Object.keys(mD.c).find((ED => mD.c[ED] === DD))) && void 0 !== ED ? ED : null
+       return null !== (pU = Object.keys(cU.e).find((pU => cU.e[pU] === UU))) && void 0 !== pU ? pU : null
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L50)

```diff
-   42623: (DD, ED, aD) => {
+   42850: (UU, pU, aU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L55)

```diff
-       d: () => cD
+       c: () => EU
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L58)

```diff
-   42676: (DD, ED, aD) => {
+   42922: (UU, pU, aU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L60-L61` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L60-L61) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L60-L61)

```diff
-       e: () => kD,
-       f: () => TD
+       b: () => XU,
+       d: () => dU
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L63)

```diff
-     var cD = aD(42664);
+     var EU = aU(42912);
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L104-L107` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L104-L107) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L104-L107)

```diff
-             seenMs: null !== (aD = null === nD || void 0 === nD ? void 0 : nD.spanMs) && void 0 !== aD ? aD : 0,
-             rafs: null !== (cD = null === nD || void 0 === nD ? void 0 : nD.rafs) && void 0 !== cD ? cD : 0,
-             timers: null !== (mD = null === nD || void 0 === nD ? void 0 : nD.timers) && void 0 !== mD ? mD : 0,
-             timerGapMs: null !== (kD = null === nD || void 0 === nD ? void 0 : nD.longestGapMs) && void 0 !== kD ? kD : 0
+             seenMs: null !== (aU = null === sU || void 0 === sU ? void 0 : sU.spanMs) && void 0 !== aU ? aU : 0,
+             rafs: null !== (EU = null === sU || void 0 === sU ? void 0 : sU.rafs) && void 0 !== EU ? EU : 0,
+             timers: null !== (cU = null === sU || void 0 === sU ? void 0 : sU.timers) && void 0 !== cU ? cU : 0,
+             timerGapMs: null !== (XU = null === sU || void 0 === sU ? void 0 : sU.longestGapMs) && void 0 !== XU ? XU : 0
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L126)

```diff
-         ["", `boot unshown, ${DD.step}, ended ${DD.end}`], ...ED.matchmaking ? [
+         ["", `boot unshown, ${UU.step}, ended ${UU.end}`], ...pU.matchmaking ? [
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L131)

```diff
-           [", ", `ad:${ED.videoAd}`]
+           [", ", `ad:${pU.videoAd}`]
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/153.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/153.js#L133-L134)

```diff
-         [", ", `step visible ${(0,cD.l)(DD.stepVisibleMs)}`],
-         [", ", `visible ${(0,cD.l)(DD.visibleMs)}`], ...DD.page.split(" ").filter((DD => "" !== DD)).map(((DD, ED) => [0 === ED ? ", " : " ", DD])), [", ", `waited ${(0,cD.l)(DD.waitedMs)}`], ...DD.hides > 0 ? [
+         [", ", `step visible ${(0,EU.m)(UU.stepVisibleMs)}`],
+         [", ", `visible ${(0,EU.m)(UU.visibleMs)}`], ...UU.page.split(" ").filter((UU => "" !== UU)).map(((UU, pU) => [0 === pU ? ", " : " ", UU])), [", ", `waited ${(0,EU.m)(UU.waitedMs)}`], ...UU.hides > 0 ? [
```
