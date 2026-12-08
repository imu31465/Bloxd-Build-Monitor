# Changed — Bundle Modifications Report (Part 009 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `9 / 85` (**327** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1338-L1365` → after: `L248-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L248-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L248-L267) · [Before (L1338-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1338-L1365)

```diff
-         variation: Lb,
-         isSelected: Qb,
-         children: Yb
-       } = bb;
-       const fb = wL.d[Lb],
-         Ab = (0, Hb.k)(Lb, (0, Hb.m)(fb)),
-         Fb = (0, Vb.c)(Ab),
-         wb = (0, Sb.c)([(0, Hb.h)(Lb, (0, Hb.e)(fb))]);
-       return (0, Eb.jsxs)(db.LinkPreserveSearch, {
-         to: (0, Cb.x)(Lb),
-         replace: !0,
-         className: Gb()("GameInformationVariation", rb.e, {
-           SelectedGameInformationVariation: Qb
-         }),
-         onClick: bb => {
-           if (!(0, LL.b)(bb)) return;
- ... (12 more removed lines; see GitHub link above)
+         footprintBytes: zP,
+         basis: pP,
+         namesLimit: xP
+       } = YP(PP, jP);
+       RP && (zP = OP(zP, jP), pP += "+killed", xP = !0), null !== JP && WP(JP, jP) < zP && (zP = WP(JP, jP), pP += "+learned", xP = !0), pP += (0, vP.A)(null !== (fP = PP.x32) && void 0 !== fP ? fP : null) + (0, gP.f)(null !== (sP = PP.lowRam) && void 0 !== sP ? sP : null) + (0,  … [truncated]
+       const LP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP;
+           const RP = Math.floor((PP - JP) / ZP);
+           return Math.min(yP.c, Math.max(yP.j, RP))
+         }(zP, jP),
+         nP = xP && LP < yP.c ? Math.min(LP, yP.f) : LP,
+         TP = (0, yP.r)(nP);
+       return {
+         footprintBytes: zP,
+         shedFootprintBytes: xP ? Math.max(zP, WP(nP, jP)) : null,
+         chunkCap: nP,
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1367-L1383` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L269-L271) · [Before (L1367-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1367-L1383)

```diff
-   },
-   8501: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => ab
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1811),
-       Hb = Qb(1868),
-       Sb = Qb(2713),
-       rb = Qb(1400),
-       fb = Qb(1821),
-       mb = Qb(1710),
-       Ab = Qb(1729),
-       Fb = Qb(1385),
-       wb = Qb.n(Fb),
-       Xb = Qb(8498),
- ... (1 more removed lines; see GitHub link above)
+     let XP = null,
+       oP = null,
+       NP = null;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1385-L1427` → after: `L273-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L273-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L273-L285) · [Before (L1385-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1385-L1427)

```diff
-     function Tb(bb) {
-       let {
-         info: Lb,
-         className: Qb
-       } = bb;
-       const {
-         statusText: Yb,
-         rowText: Vb
-       } = (0, Xb.g)();
-       return (0, Gb.jsxs)("div", {
-         className: wb()("GameApprovalInfoDetails", Qb),
-         children: [(0, Gb.jsxs)("div", {
-           className: wb()("GameApprovalInfoSummary", Lb.overallPassed ? "Passed" : "Failed"),
-           children: [(0, Gb.jsx)(Ab.b, {
-             name: Lb.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, Gb.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function cP() {
+       var PP, JP, RP;
+       return XP ??= {
+         os: (0, fP.getOperatingSystem)(),
+         deviceMemory: navigator.deviceMemory,
+         ...(0, SP.g)(),
+         oldIosLowMem: (0, jP.d)()
+       }, {
+         ...XP,
+         x32: null !== (PP = (0, vP.y)()) && void 0 !== PP ? PP : void 0,
+         lowRam: null !== (JP = (0, gP.e)()) && void 0 !== JP ? JP : void 0,
+         jsFloor: null !== (RP = (0, GP.d)()) && void 0 !== RP ? RP : void 0
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1432-L1440` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L288-L289) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1432-L1440)

```diff
-     function ab(bb) {
-       ib.NotificationProvider.showCustomPopup({
-         body: () => (0, Gb.jsx)(lb, {
-           ...bb
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function FP() {
+       return rP(cP(), (0, lP.f)(), (0, wP.E)("wasm").length > 0, KP())
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1443-L1533` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L292-L293) · [Before (L1443-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1443-L1533)

```diff
-     function lb(bb) {
-       let {
-         schematicId: Lb,
-         canOverride: Qb,
-         onApprovalChanged: Fb
-       } = bb;
-       const {
-         t: wb
-       } = (0, kb.F)(), {
-         userContext: Xb
-       } = (0, rb.e)(), ib = (0, Sb.e)(), [ab, lb] = (0, Yb.useState)(null), [Nb, sb] = (0, Yb.useState)(null), [xb, zb] = (0, Yb.useState)(!1), Pb = (0, Yb.useCallback)((() => {
-         sb(null), Hb.c.getGameApprovalInfo(Xb, Lb).then((bb => {
-           ib.current && lb(bb)
-         })).catch((bb => {
-           console.error("Failed to get game approval info", bb), ib.current && sb(wb("studio:approvalLoadFailed"))
-         }))
- ... (75 more removed lines; see GitHub link above)
+     function kP() {
+       return NP ??= (0, pP.s)(rP(cP(), null, !1, KP()).chunkCap), NP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1535-L1550` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L295-L299) · [Before (L1535-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1535-L1550)

```diff
-   },
-   8498: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => rb,
-       g: () => Sb
-     });
-     var Yb = Qb(445),
-       Vb = Qb(1477);
-     const Hb = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     const qP = "wasmMemoryRecord",
+       eP = {
+         halvedAt: null,
+         reloadSpent: !1
+       };
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1554-L1556` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L311-L313) · [Before (L1554-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1554-L1556)

```diff
-         t: bb,
-         selectedLanguage: Lb
-       } = (0, Vb.F)();
+         halvedAt: RP,
+         reloadSpent: AP
+       } = PP;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1558-L1610` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L315-L316) · [Before (L1558-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1558-L1610)

```diff
-         statusText: Lb => bb(Hb[Lb]),
-         rowText: Qb => {
-           const Hb = (bb, Qb) => (0, Yb.fb)((0, Vb.p)(Lb.code, bb), 0, Qb),
-             Sb = (Lb, Qb) => null === Qb ? Lb : bb("studio:approvalWithMinDays", {
-               value: Lb,
-               days: Qb
-             });
-           switch (Qb.kind) {
-             case "ownerAccountAge": {
-               const Lb = Qb.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: bb("studio:approvalAccountAgeLabel"),
-                 value: Sb(bb(Lb, {
-                   age: Hb(Lb, Qb.accountAgeMs)
-                 }), Qb.minAccountAgeDays)
-               }
- ... (37 more removed lines; see GitHub link above)
+         halvedAt: "number" === typeof RP && Number.isFinite(RP) ? RP : null,
+         reloadSpent: !0 === AP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1615` → after: `L325-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L325-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L325-L332) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1615)

```diff
-       return null === bb.manualOverride && bb.rows.some((bb => "reportHold" === bb.kind && !bb.passed))
+       const JP = (0, IP.x)(),
+         RP = JSON.stringify(PP);
+       try {
+         null === JP || void 0 === JP || JP.setItem(qP, RP)
+       } catch {
+         return !1
+       }
+       return (0, IP.p)(JP, qP) === RP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1626-L1634` → after: `L336-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L336-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L336-L345) · [Before (L1626-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1626-L1634)

```diff
-       const [bb, Lb] = (0, Yb.useState)(!1);
-       return (0, Yb.useLayoutEffect)((() => {
-         let bb = !0;
-         return (0, Vb.g)().then((() => {
-           bb && Lb(!0)
-         })), () => {
-           bb = !1
-         }
-       }), []), bb
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
+         JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const RP = dP();
+       return null === RP.halvedAt ? BP({
+         halvedAt: PP,
+         reloadSpent: JP
+       }) ? (NP = null, oP = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : RP.reloadSpent ? "spent" : BP({
+         ...RP,
+         reloadSpent: !0
+       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1656-L1687` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L348-L354) · [Before (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1656-L1687)

```diff
-     function kb(bb, Lb) {
-       const Qb = !0 === Lb.debugResult.gameRefused,
-         Hb = Qb || Lb.code === Yb.m.REQUEST_TO_MATCHMAKING ? (0, Xb.m)(Lb.message) : null;
-       if (null !== Hb) return sb(bb, bb((0, Xb.s)(Hb)), bb(Xb.q[Hb])), !0;
-       if (Qb) return async function(bb) {
-         const {
-           gameNameWithVariation: Lb,
-           lobbyName: Qb,
-           shownLobbyName: Yb
-         } = fb.gameBridge.latest("connectedGame"), Vb = "classic" === Lb && (0, rb.z)(Qb) ? Yb : await (0, mb.d)(bb, Lb, Qb);
-         return "" !== Vb ? bb("general:cantJoinGame", {
-           game: Vb
-         }) : bb("general:cantJoinThisGame")
-       }(bb).then((Qb => {
-         sb(bb, Qb, Lb.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function CP() {
+       return oP ??= FP(), oP
+     }
+ 
+     function MP() {
+       var PP;
+       return (null !== (PP = oP) && void 0 !== PP ? PP : FP()).basis
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1691-L1693` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L358) · [Before (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1691-L1693)

```diff
-       !0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.takenDown) ? sb(bb, bb("general:cantJoinThisGame"), Vb.d.customGameTakenDown.text) : lb(bb, "lock", bb("studio:gameTakenDownTitle", {
-         game: Lb.name
-       }), bb("studio:viewInStudio"), Lb.schematicId)
+       return PP.setChunkCap(JP.chunkCap)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1697` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L376-L377) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1697)

```diff
-       return (0, Hb.s)(fb.gameBridge.latest("connectedGame").gameNameWithVariation)
+       var PP, JP;
+       return null !== (PP = null === (JP = performance.memory) || void 0 === JP ? void 0 : JP.IH) && void 0 !== PP ? PP : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1699-L1705` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L379-L381) · [Before (L1699-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1699-L1705)

```diff
-     async function lb(bb, Lb, Qb, Yb, Vb) {
-       !0 === await Fb.NotificationProvider.showPromptPopup({
-         icon: Lb,
-         title: Qb,
-         confirmText: Yb,
-         cancelText: bb("general:cancel")
-       }).getResult() && (0, Gb.navigatePreserveSearch)((0, Tb.p)((0, Sb.c)(Vb), "manage"))
+ 
+     function IP(PP) {
+       return "floor" === PP ? GP : SP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1707-L1711` → after: `L383-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L383-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L383-L432) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1707-L1711)

```diff
-     async function Nb(bb) {
-       try {
-         return await Ab.c.getGame(await wb.userContextManager.getCurrentUserContext(), bb, !0)
-       } catch (Lb) {
-         return (0, Ab.f)(Lb) || console.error(`Failed to get game ${bb}`, Lb), null
+     class gP {
+       constructor(PP, JP) {
+         this.budgetBytes = PP, this.reads = JP, this.estimate = null, this.shedAt = null
+       }
+       read(PP) {
+         var JP;
+         const RP = this.reads.storedChunks(),
+           AP = this.reads.gpuBytes(),
+           SP = Math.max(null !== (JP = this.reads.jsHeapBytes()) && void 0 !== JP ? JP : 0, this.reads.jsHeapFloorBytes),
+           GP = fP + PP + SP + AP + RP * sP;
+         this.estimate = {
+           wasmBytes: PP,
+           jsHeapBytes: SP,
+           gpuBytes: AP,
+           storedChunks: RP,
+           totalBytes: GP
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1725` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L436) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1725)

```diff
-   11149: (bb, Lb, Qb) => {
+   39714: (PP, JP, RP) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1727-L1730` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L438-L440) · [Before (L1727-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1727-L1730)

```diff
-       e: () => Hb,
-       g: () => fb,
-       k: () => Sb,
-       l: () => Ab,
+       A: () => jP,
+       d: () => YP,
+       j: () => nP,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1733` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L443-L445) · [Before (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1733)

```diff
-       s: () => wb
+       s: () => LP,
+       t: () => hP,
+       z: () => aP
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1735-L1736` → after: `L447-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L447-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L447-L454) · [Before (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1735-L1736)

```diff
-     var Yb = Qb(901),
-       Vb = Qb(6206);
+     var AP = RP(39411),
+       fP = RP(39699);
+     const sP = 64 * AP.e,
+       SP = 40 * AP.h,
+       GP = 36 * AP.h,
+       lP = 20 * AP.h,
+       wP = 2 * AP.h,
+       IP = 5 * AP.h;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1739` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L457) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1739)

```diff
-       return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== PP && "gcPressure" !== PP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1743` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L461) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1743)

```diff
-       return "object" === typeof bb && null !== bb ? bb.code : void 0
+       return gP(PP) ? "wasm memory was refused" : "gcPressure" === PP ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1745` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L463-L467) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1745)

```diff
-     const rb = new Set([Yb.d.failedConnectionArgs.code, Yb.d.failedConnectionArgs2.code, Yb.d.failedConnectionArgs4.code, Yb.d.failedConnectionArgs5.code]);
+     const vP = 2 * AP.h,
+       yP = 4 * AP.h,
+       zP = 35 * AP.h + vP + yP,
+       pP = 6.5 * AP.h,
+       xP = 132.5 * AP.e;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1748` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L470-L471) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1748)

```diff
-       return "refused" === (null === bb || void 0 === bb ? void 0 : bb.at) && rb.has(bb.code)
+       const JP = pP + (0, fP.p)(PP) + PP * xP;
+       return Math.ceil((2 * zP + JP) / sP) * sP
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1750` → after: `L473-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L473-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L473-L481) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1750)

```diff
-     let mb = 0;
+     LP(fP.c), AP.h, AP.h, AP.h;
+     const HP = {
+         targetBytes: SP,
+         leastBytes: lP
+       },
+       ZP = {
+         targetBytes: GP,
+         leastBytes: lP
+       };
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1752-L1753` → after: `L483-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L483-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L483-L487) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1752-L1753)

```diff
-     function Ab() {
-       return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function nP(PP) {
+       return {
+         targetBytes: PP,
+         leastBytes: 0
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1757-L1758` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L491) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1757-L1758)

```diff
-       var Lb;
-       return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
+       return PP >= fP.c ? HP : ZP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1761-L1762` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L495-L496) · [Before (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1761-L1762)

```diff
-     function wb(bb) {
-       return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function hP(PP, JP, RP) {
+       return PP + JP + TP > RP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L1765-L1768` → after: `L499-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L499-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/148.js#L499-L708) · [Before (L1765-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/148.js#L1765-L1768)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? PP => {
+         requestIdleCallback(PP)
+       } : null
+     };
+     class YP {
+       constructor(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aP;
+         this.memory = PP, this.readPeakStoredChunks = JP, this.onError = RP, this.clock = AP, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(PP, JP, RP) {
+         this.shedding = {
+           shed: PP,
+ ... (194 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 758];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L8)

```diff
-   40041: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => fb,
-       f: () => rb,
-       j: () => Sb
+   39862: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => qJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L8-L41) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L12)

```diff
-     var Yb = Qb(2169);
-     let Vb = !1;
-     const Hb = [];
+     var AP = RP(445),
+       fP = RP(4639),
+       sP = RP(4610),
+       SP = RP(4658),
+       GP = RP(5716),
+       lP = RP(1442),
+       wP = RP(36),
+       IP = RP(2160),
+       gP = RP(1673),
+       jP = RP(1784),
+       vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(2078),
+       pP = RP(71),
+       xP = RP(93),
+       LP = RP(3812),
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L15-L18` → after: `L44-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L44-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L44-L251) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L15-L18)

```diff
-       if (bb !== Vb) {
-         Vb = bb;
-         for (const bb of Hb) bb()
-       }
+       var JP;
+       let {
+         eventName: RP,
+         children: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, lP.A)(), sP = iP.i[RP], [SP, GP] = (0, pP.useState)((() => Date.now() >= sP.endsAt.getTime())), [wP, IP] = (0, pP.useState)("overall"), gP = function(PP, JP) {
+         const {
+           userContext: RP,
+           isUserContextUpdating: AP
+         } = (0, nP.e)(), fP = `${PP}:${JP}`, [sP, SP] = (0, pP.useState)({
+           requestKey: fP,
+           leaderboard: {
+             status: "loading"
+           }
+ ... (192 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L22` → after: `L255-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L255-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L255-L299) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L22)

```diff
-       Hb.push(bb)
+       let {
+         event: JP,
+         progress: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, lP.A)(), fP = null !== RP && JP.prizeGoals.some(((PP, JP) => RP[JP] >= PP.target));
+       let sP = 1 === JP.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return fP && (sP = "gameEvents:prizeEarned"), (0, NP.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, NP.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: AP(sP)
+         }), (0, NP.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JP.prizeGoals.map(((PP, JP) => {
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L25-L27` → after: `L307-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L307-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L307-L401) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L25-L27)

```diff
-     function fb() {
-       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return Vb || (0, Yb.isTextEntry)(bb)
+     function CP(PP) {
+       let {
+         gameNameWithVariation: JP
+       } = PP;
+       const RP = (0, eP.G)(JP),
+         [AP, fP] = (0, pP.useState)(null);
+       if ((0, pP.useEffect)((() => {
+           if (!RP) return;
+           let PP = !0;
+           return (0, dP.g)(RP).then((JP => {
+             PP && fP(JP)
+           })).catch((PP => {
+             console.error(`Failed to load the page copy for ${RP.name}`, PP)
+           })), () => {
+             PP = !1
+           }
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L29-L47` → after: `L403-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L403-L426) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L29-L47)

```diff
-   },
-   10932: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Sb,
-       f: () => Hb
-     });
-     var Yb = Qb(2395);
-     const Vb = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Hb = bb => "string" === typeof bb.icon && "" !== bb.icon && "string" === typeof bb.keycode && Vb.test(bb.keycode),
-       Sb = bb => "Space" === bb ? "_" : Yb.i[bb]
-   },
-   39945: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb,
-       g: () => Sb,
-       j: () => rb
- ... (3 more removed lines; see GitHub link above)
+     var MP = RP(1706),
+       UP = RP(115),
+       tP = RP(1364),
+       bP = RP(37194),
+       VP = RP(2025),
+       EP = RP(1871),
+       uP = RP(1857),
+       PJ = RP(1965),
+       JJ = RP(1809),
+       RJ = RP(1658),
+       AJ = RP(39870),
+       fJ = RP(792),
+       sJ = RP(779),
+       SJ = RP(457),
+       GJ = RP(1316),
+       lJ = RP(1890),
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L49-L50` → after: `L428-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L428-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L428-L450) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L49-L50)

```diff
-     function Hb() {
-       return Yb
+     function xJ(PP) {
+       let {
+         preview: JP,
+         isBroken: RP
+       } = PP;
+       const AP = null === JP ? null : (0, sP.d)(JP, "small"),
+         SP = (0, fP.f)(null !== AP && void 0 !== AP ? AP : sP.o);
+       return null === JP ? (0, NP.jsx)("div", {
+         className: yP()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: RP
+         }),
+         children: (0, NP.jsx)(MP.b, {
+           name: RP ? "triangle-exclamation" : "star"
+         })
+       }) : (0, NP.jsx)("div", {
+         className: yP()("FeaturedGamesPopupSlotThumbnail", GP.j),
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L54-L57` → after: `L454-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L454-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L454-L559) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L54-L57)

```diff
-       if (Yb === bb) return !1;
-       Yb = bb;
-       for (const Lb of Vb) Lb();
-       return !0
+       let {
+         schematicId: JP,
+         gameName: RP
+       } = PP;
+       const {
+         userContext: fP
+       } = (0, nP.e)(), sP = (0, pJ.d)(), [SP, GP] = (0, pP.useState)(null), [lP, wP] = (0, pP.useState)(null), [IP, gP] = (0, pP.useState)(!1), vP = (0, pP.useCallback)((() => {
+         wP(null), WP.e.getFeaturedGames(fP).then((PP => {
+           sP.current && GP(PP.slots)
+         })).catch((PP => {
+           console.error("Failed to get featured games", PP), sP.current && wP("Failed to load featured games")
+         }))
+       }), [fP, sP]);
+       (0, pP.useEffect)((() => {
+         vP()
+       }), [vP]);
+ ... (90 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L61-L105` → after: `L568-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L568-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L568-L581) · [Before (L61-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L61-L105)

```diff
-       Vb.push(bb)
-     }
-   },
-   43672: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Yb
-     });
-     class Yb {
-       constructor(bb) {
-         this.events = bb, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(bb, Lb) {
-         if (null === bb) return this.recent.length = 0, void this.endEpisode(Lb);
-         if (this.sampleSum += bb, this.sampleCount++, this.recent.push(bb), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, bb), this.episode.sum += bb, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const Qb = function(bb) {
-           let Lb = 0;
- ... (29 more removed lines; see GitHub link above)
+       let {
+         customLobbies: JP,
+         favouriteLobbies: RP,
+         toggleLikeLobby: AP,
+         showReport: fP
+       } = PP;
+       const [sP, SP] = (0, pP.useState)(DJ);
+       return (0, pP.useEffect)((() => {
+         if (sP >= JP.length) return;
+         let PP = !0;
+         return (0, nJ.g)().then((() => {
+           PP && SP(sP + TJ)
+         })), () => {
+           PP = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L111` → after: `L643-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L643-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L643-L650) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L111)

```diff
-       return bb < 15 ? "<15" : bb < 30 ? "15-30" : bb < 50 ? "30-50" : "50+"
+       var JP, RP, AP;
+       return null !== (JP = null !== (RP = (0, rJ.k)() ? function(PP) {
+         for (const [JP, RP] of Object.entries(XJ)) {
+           const AP = [JP, ...RP.map((PP => (0, SJ.dc)(JP, PP)))];
+           if (AP.includes(PP)) return AP
+         }
+         return null
+       }(PP) : null) && void 0 !== RP ? RP : null === (AP = jJ.e[PP]) || void 0 === AP ? void 0 : AP.listedVariations) && void 0 !== JP ? JP : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L114-L115` → after: `L654-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L654-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L654-L662) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L114-L115)

```diff
-     function Hb(bb) {
-       return Math.round(10 * bb) / 10
+     function qJ() {
+       const {
+         gameNameWithVariation: PP
+       } = (0, EP.A)();
+       if ((0, pP.useEffect)(WJ.r, []), PP && (0, fJ.o)(PP)) return (0, NP.jsx)(eJ, {
+         urlId: PP
+       }, PP);
+       const JP = PP && (0, sJ.o)(PP) ? PP : "firstParty";
+       return (0, NP.jsx)(KJ, {}, JP)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L125-L196` → after: `L666-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L666-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L666-L679) · [Before (L125-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L125-L196)

```diff
-       if ("error" === bb.type) {
-         const {
-           error: Lb,
-           filename: Qb
-         } = bb;
-         return Lb instanceof Error && (Qb.startsWith(window.location.origin) || Qb.startsWith("wasm://"))
-       }
-       const Lb = bb.reason;
-       if (Lb instanceof Error) {
-         var Qb;
-         const bb = `${Lb.name}: ${Lb.message}`;
-         return !(0, Yb.p)(null !== (Qb = Lb.stack) && void 0 !== Qb ? Qb : "") && !(0, Yb.l)(bb) && !(0, Yb.n)(bb)
-       }
-       return "string" === typeof Lb && !(0, Yb.l)(Lb)
-     }
-   },
- ... (56 more removed lines; see GitHub link above)
+       let {
+         urlId: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, lP.A)(), {
+         userContext: AP,
+         isUserContextUpdating: fP
+       } = (0, nP.e)(), sP = (0, pP.useMemo)((() => (0, VP.h)(JP)), [JP]);
+       (0, pP.useMemo)((() => {
+         if (null === sP) return;
+         const PP = tP.userContextManager.peekCurrentUserContext();
+         (null !== PP ? WP.e.getGame(PP, sP.schematicId) : tP.userContextManager.getCurrentUserContext().then((PP => WP.e.getGame(PP, sP.schematicId)))).catch((PP => {
+           null === (0, WP.i)(PP) && console.error(`Failed to get the custom game ${sP.schematicId}`, PP), (0, VP.g)(JP)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L198-L216` → after: `L681-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L681-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L681-L695) · [Before (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L198-L216)

```diff
-       }
-       onActions(bb) {
-         return Jb(this.actionsListeners, bb)
-       }
-       onPointerLock(bb) {
-         return Jb(this.pointerLockListeners, bb)
-       }
-       getActionBits() {
-         return this.actionBits
-       }
-       isPointerLocked() {
-         return this.pointerLocked
-       }
-       isHeld() {
-         if (0 !== this.actionBits) return !0;
-         const bb = this.source.now();
- ... (3 more removed lines; see GitHub link above)
+       }), [sP, JP]);
+       const [SP, GP] = (0, pP.useState)(null), wP = (0, bP.b)();
+       (0, pP.useEffect)((() => {
+         if (null !== sP || fP) return;
+         let PP = !0;
+         return WP.e.getGameByUrlId(AP, JP).then((AP => {
+           PP && (AP.takenDown ? dJ(RP, AP) : GP({
+             urlId: JP,
+             game: AP
+           }))
+         })).catch((AP => {
+           const fP = null !== (0, WP.i)(AP);
+           fP || console.error(`Failed to find the custom game with urlId ${JP}`, AP), PP && (fP ? dJ(RP, null) : (0, uP.navigateToHomePage)())
+         })), () => {
+           PP = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L218-L252` → after: `L697-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L697-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L697-L742) · [Before (L218-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L218-L252)

```diff
-         return !1
-       }
-       listen(bb, Lb) {
-         this.doc = Lb, this.typingTarget = Lb.activeElement, this.typing = this.source.isTyping(Lb.activeElement), this.pointerLocked = null !== Lb.pointerLockElement;
-         const Qb = {
-           capture: !0,
-           passive: !0
-         };
-         bb.addEventListener("keydown", (bb => {
-           this.updateTyping(gb(bb)), bb.isComposing || this.typing || this.keyDown(bb.code, bb.altKey || bb.ctrlKey || bb.metaKey)
-         }), Qb), bb.addEventListener("keyup", (bb => {
-           this.typing || ("MetaLeft" === bb.code || "MetaRight" === bb.code ? this.releaseAll() : this.keyUp((0, ab.f)(bb.code)))
-         }), Qb);
-         const Yb = bb => {
-           if ("pointerdown" === bb.type ? this.pointersDown.set(bb.pointerId, this.source.now()) : "pointerup" === bb.type && this.pointersDown.delete(bb.pointerId), "mouse" === bb.pointerType && bb.isTrusted) {
-             const Lb = ("pointerdown" === bb.type || 0 !== this.gameButtons) && this.source.isOnGame(gb(bb));
- ... (19 more removed lines; see GitHub link above)
+       }), [JP, sP, fP, AP, RP]);
+       const IP = null !== sP && void 0 !== sP ? sP : (null === SP || void 0 === SP ? void 0 : SP.urlId) === JP ? SP.game : null;
+       return null === IP ? (0, NP.jsx)(rP.b, {}) : wP ? (0, NP.jsx)(KJ, {
+         gameNameWithVariation: (0, sJ.z)(IP.schematicId),
+         knownCustomGame: IP
+       }, IP.schematicId) : null
+     }
+ 
+     function dJ(PP, JP) {
+       (0, uP.navigateToHomePage)(), (0, OJ.g)(PP, JP)
+     }
+ 
+     function KJ(PP) {
+       var JP, RP, SP, vP, iP, mP, OP, rP;
+       let {
+         gameNameWithVariation: oP,
+ ... (30 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L254-L260` → after: `L744-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L744-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L744-L769) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L254-L260)

```diff
-         }))
-       }
-       keyDown(bb, Lb) {
-         const Qb = (0, ab.f)(bb);
-         if (0 === this.zA[Qb]) {
-           const bb = this.source.now();
-           this.press(Qb, Lb, bb) && this.updateActionBits(bb)
+         }), [VP]);
+       (0, pP.useEffect)((() => {
+         const PP = VP.gameNameWithVariation;
+         JJ.gameNameWithVariation !== PP && PP !== (0, SJ.ec)(PP) && QP((0, eP.B)(JJ.gameNameWithVariation), {
+           replace: !0
+         })
+       }), [JJ.gameNameWithVariation, VP.gameNameWithVariation, QP]);
+       const [fJ, vJ] = (0, pP.useState)(""), pJ = pP.useRef(null), [xJ, nJ] = (0, pP.useState)(), DJ = (0, sJ.o)(JJ.gameNameWithVariation), TJ = (0, pP.useMemo)((() => DJ ? null : function(PP, JP, RP) {
+         var AP, fP;
+         const SP = jJ.e[PP];
+         return (0, oJ.J)(SP) ? null : {
+           listedVariations: FJ(PP),
+           backgroundImage: (0, sP.h)(PP, (0, sP.b)(SP)),
+           badges: (0, IP.filterBadges)(SP.badges),
+           category: SP.type,
+           title: RP(SP.title),
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L262-L283` → after: `L771-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L771-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L771-L793) · [Before (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L262-L283)

```diff
-       }
-       keyUp(bb) {
-         const Lb = this.source.now();
-         this.release(bb, Lb) && this.updateActionBits(Lb)
-       }
-       setMouseButtons(bb, Lb, Qb) {
-         const Yb = bb ^ this.mouseButtons;
-         if (0 === Yb) return;
-         const Vb = Yb & bb;
-         this.gameButtons = this.gameButtons & ~Vb & bb | (Qb ? Vb : 0), this.mouseButtons = bb, this.mouseShortcut = Lb;
-         for (const [Hb, Sb] of zb) 0 !== (Yb & Hb) && (0 === (bb & Hb) ? this.keyUp((0, ab.f)(Sb)) : !this.typing && this.source.isInPlay() && this.keyDown(Sb, Lb))
-       }
-       reconcile() {
-         const bb = this.playStateChangedAtMs,
-           Lb = this.typingTarget;
-         if (this.updateTyping(function(bb) {
- ... (6 more removed lines; see GitHub link above)
+       }(JJ.gameNameWithVariation, qP, FP)), [DJ, JJ.gameNameWithVariation, qP, FP]), [WJ, OJ] = (0, pP.useState)(!1), [rJ, XJ] = (0, pP.useState)(null), [qJ, eJ] = (0, pP.useState)((() => cP ? cJ(cP, FP) : NJ)), KJ = null !== TJ && void 0 !== TJ ? TJ : qJ, [QJ] = (0, pP.useState) … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: MJ,
+         recentlyPlayedCustomLobbies: UJ
+       } = (0, pP.useMemo)((() => function(PP, JP, RP, AP) {
+         var fP;
+         const sP = PP => {
+             const RP = (0, sJ.u)(PP),
+               AP = JP.find((JP => "custom" === JP.type ? JP.schematicId === RP : JP.gameNameWithVariation === PP));
+             return AP ? [...AP.recentLobbies] : []
+           },
+           SP = (0, IP.getRecentGameNameWithVariationLobbiesKey)(PP),
+           GP = null !== (fP = wP.h.getItem(SP)) && void 0 !== fP ? fP : [],
+           lP = [...sP(PP), ...GP],
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L285-L287` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L795-L800) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L285-L287)

```diff
-         for (const [Yb, Vb] of zb) {
-           const bb = (0, ab.f)(Vb);
-           0 !== (this.gameButtons & Yb) && 0 === this.zA[bb] && this.press(bb, this.mouseShortcut, Qb)
+         const vP = [],
+           yP = !1 === AP ? [] : jP;
+         for (const wP of yP)(0, yJ.O)(wP) || vP.includes(wP) || vP.push(wP);
+         return {
+           recentlyPlayedPublicLobbies: gP,
+           recentlyPlayedCustomLobbies: vP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L289-L320` → after: `L802-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L802-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L802-L848) · [Before (L289-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L289-L320)

```diff
-         this.updateActionBits(Qb)
-       }
-       releaseAll() {
-         this.pointersDown.clear();
-         const bb = this.source.now();
-         let Lb = !1;
-         for (let Qb = 0; this.heldCount > 0 && Qb < this.zA.length; Qb++) Lb = this.release(Qb, bb) || Lb;
-         this.mouseButtons = 0, this.gameButtons = 0, Lb && this.updateActionBits(bb)
-       }
-       press(bb, Lb, Qb) {
-         const Yb = this.source.isInPlay(),
-           Vb = Yb ? this.getKeyTable() : null,
-           Hb = null === Vb || Lb || 1 === Vb.bound[bb],
-           Sb = null !== Vb && 0 !== Vb.actionBits[bb];
-         return this.zA[bb] = 1 + (Hb ? 1 : 0) + (Yb ? 2 : 0) + (Sb ? 4 : 0), this.heldCount++, this.emit(bb, !0, Hb, Yb, Sb, Qb), Sb
-       }
- ... (16 more removed lines; see GitHub link above)
+       }(JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies)), [JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies]), [tJ, bJ] = (0, pP.useState)(!0), [VJ, EJ] = (0, pP.useState)([]), [uJ, PR] = (0 … [truncated]
+         (0, xP.unstable_batchedUpdates)((() => {
+           nJ(PP), eJ((JP => ({
+             ...cJ(PP, FP),
+             isFavourite: JP.isFavourite
+           })))
+         }))
+       }), [FP]);
+       (0, pP.useEffect)((() => {
+         null === IJ.e.get("gameEntrySource") && (0, IJ.m)("gameInformationPageDirect")
+       }), []);
+       const sR = (0, pP.useRef)(null);
+       (0, pP.useEffect)((() => {
+         const PP = PP => {
+             sR.current = PP.target instanceof Element ? PP.target.closest("a, button") : null
+           },
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L323-L325` → after: `L896-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L896-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L896-L921) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L323-L325)

```diff
-         if (Lb !== this.actionBits) {
-           this.actionBits = Lb, this.lastRecordMs = Math.max(this.lastRecordMs, bb);
-           for (const Qb of this.actionsListeners) Qb(Lb, bb)
+       }), [DJ, KP, JJ.gameNameWithVariation, fR, dP]), (0, pP.useEffect)((() => {
+         null !== rJ && dJ(FP, rJ.ownGame)
+       }), [rJ, FP]);
+       const zR = !DJ && null === TJ;
+ 
+       function pR(PP) {
+         (0, mJ.f)(), QP((0, HP.d)(JJ.gameNameWithVariation, PP))
+       }(0, pP.useEffect)((() => {
+         zR && (0, uP.navigateToHomePage)()
+       }), [zR]), (0, pP.useEffect)((() => {
+         if (!1 === KJ.canCreateCustomLobbies) return;
+         let PP = !0;
+         return null !== KJ.showWorldsInsteadOfCustomLobbies && !1 === KP && (bJ(!0), WP.e.getFavouriteLobbies(dP).then((PP => {
+           PR(PP)
+         })), WP.e.getOpenCustomLobbies(dP, {
+           gameNameWithVariation: KJ.showWorldsInsteadOfCustomLobbies ? "classic" : JJ.gameNameWithVariation,
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L327-L341` → after: `L923-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L923-L931) · [Before (L327-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L327-L341)

```diff
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(bb, Lb) {
-           const Qb = new Uint8Array(ab.d.length),
-             Yb = new Uint16Array(ab.d.length);
-           Qb[0] = 1;
-           for (const Vb of sb) Qb[(0, ab.f)(Vb)] = 1;
-           for (const [Vb, Hb] of Object.entries(bb)) {
-             if (Lb.has(Vb)) continue;
-             const bb = xb[Vb],
-               Sb = void 0 === bb ? 0 : (0, ab.m)(bb);
-             for (const Lb of Hb) {
-               const bb = (0, ab.f)(Lb);
-               Qb[bb] = 1, 0 !== bb && (Yb[bb] |= Sb)
-             }
+       }), [KP, JJ, JR, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies, dP]);
+       const xR = (0, pP.useCallback)((async PP => {
+           try {
+             if (!uJ) return;
+             uJ.includes(PP) ? (WP.e.unfavouriteLobby(dP, PP), PR(uJ.filter((JP => JP !== PP)))) : (WP.e.favouriteLobby(dP, PP).catch((PP => {
+               console.error("Failed to favourite lobby", PP)
+             })), PR([...uJ, PP]))
+           } catch (JP) {
+             console.error("Failed to like lobby", JP)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L343-L359` → after: `L933-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L933-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L933-L1333) · [Before (L343-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L343-L359)

```diff
-           return {
-             bound: Qb,
-             actionBits: Yb
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(bb) {
-         this.typingTarget = bb, this.setTyping(this.source.isTyping(bb))
-       }
-       setTyping(bb) {
-         bb && !this.typing ? (this.typing = !0, this.releaseAll()) : !bb && this.typing && this.playStateChanged(), this.typing = bb
-       }
-       emit(bb, Lb, Qb, Yb, Vb, Hb) {
-         const Sb = ab.d[bb];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Hb);
-         for (const rb of this.keyListeners) rb(Sb, Lb, Qb, Yb, Vb, Hb)
- ... (1 more removed lines; see GitHub link above)
+         }), [dP, uJ]),
+         LR = (null === xJ || void 0 === xJ ? void 0 : xJ.schematicId) === (0, sJ.u)(VP.gameNameWithVariation) ? xJ : null,
+         HR = LR && (0, eP.I)(VP.gameNameWithVariation, (PP => FP(PP)), LR);
+       (0, PJ.f)(LR && (0, eP.B)(VP.gameNameWithVariation, LR));
+       const ZR = UP.featureFlags.canUseCustomLobbies && !0 === KJ.canCreateCustomLobbies,
+         nR = (0, NP.jsx)("div", {
+           className: "GameInformationPageContentAnchor",
+           children: (0, NP.jsx)(CP, {
+             gameNameWithVariation: JJ.gameNameWithVariation
+           })
+         });
+       return (0, NP.jsx)(NP.Fragment, {
+         children: (0, NP.jsxs)("article", {
+           className: yP()("GameInformation", {
+             GameInformationFadeIn: QJ,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (vP = KJ.countdownInformation) || void 0 === vP ? void 0 : vP.type)
+ ... (385 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L363-L391` → after: `L1337-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1337-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1337-L1350) · [Before (L363-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L363-L391)

```diff
-       var Lb;
-       return null !== (Lb = bb.composedPath()[0]) && void 0 !== Lb ? Lb : bb.target
-     }
- 
-     function Jb(bb, Lb) {
-       return bb.push(Lb), () => {
-         const Qb = bb.indexOf(Lb); - 1 !== Qb && bb.splice(Qb, 1)
-       }
-     }
-     const eb = "replayInput",
-       Kb = new Set([...Tb.y, ...Tb.i].filter((bb => "replayViewerOpen" !== bb && "toggleFreeCam" !== bb)));
-     let pb = null;
- 
-     function Mb() {
-       var bb;
-       return (null !== (bb = Vb.b.get("customButtons")) && void 0 !== bb ? bb : []).filter(Ab.f).map((bb => bb.keycode))
- ... (13 more removed lines; see GitHub link above)
+       let {
+         variation: JP,
+         isSelected: RP,
+         children: AP
+       } = PP;
+       const lP = jJ.e[JP],
+         IP = (0, sP.h)(JP, (0, sP.k)(lP)),
+         gP = (0, fP.f)(IP),
+         jP = (0, SP.d)([(0, sP.g)(JP, (0, sP.b)(lP))]);
+       return (0, NP.jsxs)(uP.LinkPreserveSearch, {
+         to: (0, eP.B)(JP),
+         replace: !0,
+         className: yP()("GameInformationVariation", GP.j, {
+           SelectedGameInformationVariation: RP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L393-L398` → after: `L1352-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1352-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1352-L1355) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L393-L398)

```diff
-         ignoredActions: Kb,
-         onBindingsChanged: bb => {
-           Sb.i.subscribe("customBindingsChanged", bb), Vb.b.subscribe("customButtons", bb), Vb.b.subscribeReset(bb), (0, fb.f)(bb)
-         },
-         onPlayStateChanged: bb => {
-           (0, mb.f)(bb), (0, Hb.j)(bb), (0, rb.v)(bb), Sb.i.subscribe("appManagerUpdated|gameState", bb)
+         onClick: PP => {
+           if (!(0, JJ.b)(PP)) return;
+           const RP = (0, LP.k)(JP);
+           wP.h.setItem(RP, JP)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L400-L402` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1357-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1357-L1365) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L400-L402)

```diff
-         isOnGame: bb => bb instanceof Element && (0, Fb.t)(bb) && !(0, wb.p)(bb),
-         now: ib.b
-       }), pb.listen(window, document)), pb
+         onMouseEnter: jP.start,
+         onMouseLeave: jP.cancel,
+         onFocus: jP.start,
+         onBlur: jP.cancel,
+         style: (0, GP.f)(gP),
+         children: [(0, NP.jsx)(GP.e, {
+           image: gP
+         }), AP]
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L405` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1368) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L405)

```diff
-   40031: (bb, Lb, Qb) => {
+   8567: (PP, JP, RP) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L407-L412` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1370) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L407-L412)

```diff
-       e: () => Sb,
-       h: () => Tb,
-       l: () => Vb,
-       p: () => rb,
-       t: () => mb,
-       u: () => wb
+       d: () => LP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L414-L417` → after: `L1372-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1372-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1372-L1383) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L414-L417)

```diff
-     var Yb = Qb(40033);
-     const Vb = "data-camera-fade",
-       Hb = "data-catches-game-presses",
-       Sb = "data-camera-fade-layer";
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1843),
+       SP = RP(2753),
+       GP = RP(1357),
+       lP = RP(1797),
+       wP = RP(1673),
+       IP = RP(1706),
+       gP = RP(1337),
+       jP = RP.n(gP),
+       vP = RP(8562),
+       yP = RP(1536);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L420` → after: `L1386-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1386-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1386-L1427) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L420)

```diff
-       return bb instanceof Element && bb.hasAttribute(Hb)
+       let {
+         info: JP,
+         className: RP
+       } = PP;
+       const {
+         statusText: AP,
+         rowText: fP
+       } = (0, vP.d)();
+       return (0, yP.jsxs)("div", {
+         className: jP()("GameApprovalInfoDetails", RP),
+         children: [(0, yP.jsxs)("div", {
+           className: jP()("GameApprovalInfoSummary", JP.overallPassed ? "Passed" : "Failed"),
+           children: [(0, yP.jsx)(IP.b, {
+             name: JP.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, yP.jsx)("span", {
+             children: AP(JP.status)
+ ... (26 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L422` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1429-L1430) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L422)

```diff
-     let fb = null;
+     var pP = RP(1442),
+       xP = RP(1658);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L425-L433` → after: `L1433-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1433-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1433-L1440) · [Before (L425-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L425-L433)

```diff
-       fb = bb
-     }
- 
-     function Ab() {
-       const bb = document.createElement("div"),
-         {
-           style: Lb
-         } = bb;
-       return Lb.position = "absolute", Lb.left = "0", Lb.right = "0", Lb.pointerEvents = "none", bb
+       xP.NotificationProvider.showCustomPopup({
+         body: () => (0, yP.jsx)(HP, {
+           ...PP
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L437-L438` → after: `L1444-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1444-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1444-L1533) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L437-L438)

```diff
-       const Lb = Ab();
-       return Lb.style[bb] = "0", Lb.style.height = 100 * Yb.e + "%", Lb.style.background = "#000000", Lb.style.pointerEvents = "auto", wb(Lb), Lb
+       let {
+         schematicId: JP,
+         canOverride: RP,
+         onApprovalChanged: gP
+       } = PP;
+       const {
+         t: jP
+       } = (0, pP.A)(), {
+         userContext: vP
+       } = (0, GP.e)(), xP = (0, SP.d)(), [LP, HP] = (0, AP.useState)(null), [ZP, nP] = (0, AP.useState)(null), [DP, TP] = (0, AP.useState)(!1), hP = (0, AP.useCallback)((() => {
+         nP(null), sP.e.getGameApprovalInfo(vP, JP).then((PP => {
+           xP.current && HP(PP)
+         })).catch((PP => {
+           console.error("Failed to get game approval info", PP), xP.current && nP(jP("studio:approvalLoadFailed"))
+         }))
+       }), [vP, JP, xP, jP]);
+ ... (74 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L441-L448` → after: `L1552-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1552-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1552-L1610) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L441-L448)

```diff
-     function wb(bb) {
-       bb.setAttribute(Hb, "");
-       const Lb = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       bb.addEventListener("mousedown", Gb), bb.addEventListener("contextmenu", Xb);
-       for (const Qb of Lb) bb.addEventListener(Qb, Xb);
-       return () => {
-         bb.removeAttribute(Hb), bb.removeEventListener("mousedown", Gb), bb.removeEventListener("contextmenu", Xb);
-         for (const Qb of Lb) bb.removeEventListener(Qb, Xb)
+     function SP() {
+       const {
+         t: PP,
+         selectedLanguage: JP
+       } = (0, fP.A)();
+       return {
+         statusText: JP => PP(sP[JP]),
+         rowText: RP => {
+           const sP = (PP, RP) => (0, AP.kb)((0, fP.o)(JP.code, PP), 0, RP),
+             SP = (JP, RP) => null === RP ? JP : PP("studio:approvalWithMinDays", {
+               value: JP,
+               days: RP
+             });
+           switch (RP.kind) {
+             case "ownerAccountAge": {
+               const JP = RP.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L453-L519` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1615) · [Before (L453-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L453-L519)

```diff
-       bb.preventDefault(), bb.stopPropagation()
-     }
- 
-     function Gb(bb) {
-       Xb(bb);
-       const Lb = document.activeElement;
-       Lb instanceof HTMLElement && Lb !== document.body && Lb.blur()
-     }
-     class Tb {
-       constructor(bb) {
-         this.getContainer = bb, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(bb, Lb) {
-         var Qb;
-         if (!this.elements && Lb <= 0) return;
-         const {
- ... (51 more removed lines; see GitHub link above)
+       return null === PP.manualOverride && PP.rows.some((PP => "reportHold" === PP.kind && !PP.passed))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L522` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1618) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L522)

```diff
-   40033: (bb, Lb, Qb) => {
+   37194: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L524-L526` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1620) · [Before (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L524-L526)

```diff
-       e: () => Yb,
-       g: () => Vb,
-       i: () => Hb
+       b: () => sP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L528-L529` → after: `L1622-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1622-L1623) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L528-L529)

```diff
-     const Yb = .12,
-       Vb = 1 - 2 * Yb;
+     var AP = RP(71),
+       fP = RP(5610);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L531-L532` → after: `L1625-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1625-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1625-L1634) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L531-L532)

```diff
-     function Hb(bb) {
-       return Math.abs(bb) > Vb
+     function sP() {
+       const [PP, JP] = (0, AP.useState)(!1);
+       return (0, AP.useLayoutEffect)((() => {
+         let PP = !0;
+         return (0, fP.g)().then((() => {
+           PP && JP(!0)
+         })), () => {
+           PP = !1
+         }
+       }), []), PP
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L535` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1637) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L535)

```diff
-   43360: (bb, Lb, Qb) => {
+   11308: (PP, JP, RP) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L537-L539` → after: `L1639-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1639-L1640) · [Before (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L537-L539)

```diff
-       b: () => Sb,
-       c: () => rb,
-       f: () => fb
+       e: () => pP,
+       g: () => xP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L541-L542` → after: `L1642-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1642-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1642-L1654) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L541-L542)

```diff
-     const Yb = new Map,
-       Vb = [];
+     var AP = RP(756),
+       fP = RP(898),
+       sP = RP(779),
+       SP = RP(1316),
+       GP = RP(433),
+       lP = RP(2404),
+       wP = RP(3812),
+       IP = RP(1843),
+       gP = RP(1658),
+       jP = RP(1364),
+       vP = RP(11304),
+       yP = RP(1857),
+       zP = RP(1890);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L544-L545` → after: `L1656-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1656-L1687) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L544-L545)

```diff
-     function Hb() {
-       for (const bb of Vb) bb()
+     function pP(PP, JP) {
+       const RP = !0 === JP.debugResult.gameRefused,
+         sP = RP || JP.code === AP.p.REQUEST_TO_MATCHMAKING ? (0, vP.l)(JP.message) : null;
+       if (null !== sP) return nP(PP, PP((0, vP.q)(sP)), PP(vP.n[sP])), !0;
+       if (RP) return async function(PP) {
+         const {
+           gameNameWithVariation: JP,
+           lobbyName: RP,
+           shownLobbyName: AP
+         } = lP.gameBridge.latest("connectedGame"), fP = "classic" === JP && (0, GP.K)(RP) ? AP : await (0, wP.e)(PP, JP, RP);
+         return "" !== fP ? PP("general:cantJoinGame", {
+           game: fP
+         }) : PP("general:cantJoinThisGame")
+       }(PP).then((RP => {
+         nP(PP, RP, JP.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L548-L553` → after: `L1690-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1690-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1690-L1693) · [Before (L548-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L548-L553)

```diff
-     function Sb(bb) {
-       var Lb;
-       return Yb.set(bb, (null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : 0) + 1), Hb(), () => {
-         const Lb = Yb.get(bb) - 1;
-         0 === Lb ? Yb.delete(bb) : Yb.set(bb, Lb), Hb()
-       }
+     function xP(PP, JP) {
+       !0 !== (null === JP || void 0 === JP ? void 0 : JP.takenDown) ? nP(PP, PP("general:cantJoinThisGame"), fP.b.customGameTakenDown.text) : HP(PP, "lock", PP("studio:gameTakenDownTitle", {
+         game: JP.name
+       }), PP("studio:viewInStudio"), JP.schematicId)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L557` → after: `L1697-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1697-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1697-L1712) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L557)

```diff
-       return [...Yb.keys()]
+       return (0, sP.u)(lP.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function HP(PP, JP, RP, AP, fP) {
+       !0 === await gP.NotificationProvider.showPromptPopup({
+         icon: JP,
+         title: RP,
+         confirmText: AP,
+         cancelText: PP("general:cancel")
+       }).getResult() && (0, yP.navigatePreserveSearch)((0, zP.v)((0, SP.c)(fP), "manage"))
+     }
+     async function ZP(PP) {
+       try {
+         return await IP.e.getGame(await jP.userContextManager.getCurrentUserContext(), PP, !0)
+       } catch (JP) {
+         return (0, IP.f)(JP) || console.error(`Failed to get game ${PP}`, JP), null
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L560-L561` → after: `L1715-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1715-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1715-L1722) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L560-L561)

```diff
-     function fb(bb) {
-       Vb.push(bb)
+     function nP(PP, JP, RP) {
+       gP.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: JP,
+         subtitle: RP,
+         confirmText: PP("general:ok"),
+         cancelText: ""
+       })
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L564` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1725) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L564)

```diff
-   43668: (bb, Lb, Qb) => {
+   11304: (PP, JP, RP) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L566-L567` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1727) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L566-L567)

```diff
-       c: () => wb,
-       d: () => rb,
+       b: () => sP,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L570-L572` → after: `L1730-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1730-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1730-L1733) · [Before (L570-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L570-L572)

```diff
-       h: () => Sb,
-       i: () => Ab,
-       l: () => fb
+       k: () => IP,
+       l: () => gP,
+       n: () => vP,
+       q: () => jP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L574-L576` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1735-L1736) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L574-L576)

```diff
-     let Yb = null,
-       Vb = null,
-       Hb = null;
+     var AP = RP(898),
+       fP = RP(6269);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L579-L583` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1739) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L579-L583)

```diff
-       Yb = bb
-     }
- 
-     function rb() {
-       return Yb
+       return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L587-L591` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1743) · [Before (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L587-L591)

```diff
-       Vb = bb
-     }
- 
-     function mb() {
-       return Vb
+       return "object" === typeof PP && null !== PP ? PP.code : void 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L595` → after: `L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1748) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L595)

```diff
-       Hb = bb
+       return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L599` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1753) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L599)

```diff
-       return Hb
+       return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L602-L604` → after: `L1756-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1756-L1758) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L602-L604)

```diff
-     function wb() {
-       var bb, Lb;
-       return !0 === (null === (bb = Vb) || void 0 === bb || null === (Lb = bb.currentViewer) || void 0 === Lb ? void 0 : Lb.inPlayback)
+     function gP(PP) {
+       var JP;
+       return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L622` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1762) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L622)

```diff
-       return void 0 === bb ? -1 : Vb.indexOf(bb)
+       return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L624-L626` → after: `L1764-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1764-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1764-L1768) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L624-L626)

```diff
- 
-     function fb(bb, Lb) {
-       return rb(Lb) > rb(bb) ? Lb : bb
+     const vP = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L629` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1771) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L629)

```diff
-   8518: (bb, Lb, Qb) => {
+   39891: (PP, JP, RP) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L631-L634` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1773-L1774) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L631-L634)

```diff
-       d: () => Yb,
-       f: () => Hb,
-       j: () => rb,
-       m: () => mb
+       b: () => fP,
+       d: () => AP
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L636-L658` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/149.js#L1776-L1777) · [Before (L636-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/149.js#L636-L658)

```diff
-     const Yb = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((bb => `Key${bb}`)), ...Array.from({
-         length: 10
-       }, ((bb, Lb) => `Digit${Lb}`)), ...Array.from({
-         length: 12
-       }, ((bb, Lb) => `F${Lb+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((bb, Lb) => `Numpad${Lb}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Vb = new Map(Yb.map(((bb, Lb) => [bb, Lb])));
- 
-     function Hb(bb) {
-       var Lb;
-       return null !== (Lb = Vb.get(bb)) && void 0 !== Lb ? Lb : 0
-     }
-     const Sb = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function rb(bb) {
- ... (7 more removed lines; see GitHub link above)
+     const AP = "skyblockSkills",
+       fP = "skills_test_gym"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150, 151];
+ export const ids = [150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   8537: (bb, Lb, Qb) => {
+   40332: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L6)

```diff
-       b: () => Vb
+       e: () => lP,
+       f: () => GP,
+       g: () => SP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L8` → after: `L10-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L10-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L10-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L8)

```diff
-     var Yb = Qb(1569);
+     var AP = RP(2160);
+     let fP = !1;
+     const sP = [];
+ 
+     function SP(PP) {
+       if (PP !== fP) {
+         fP = PP;
+         for (const PP of sP) PP()
+       }
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L11-L24` → after: `L22-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L22-L27) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L11-L24)

```diff
-       let {
-         href: Lb,
-         children: Qb
-       } = bb;
-       return (0, Yb.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Lb,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Qb, " ", (0, Yb.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       sP.push(PP)
+     }
+ 
+     function lP() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return fP || (0, AP.isTextEntry)(PP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L27` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L30) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L27)

```diff
-   8532: (bb, Lb, Qb) => {
+   11085: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L29-L36` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L32-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L32-L44) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L29-L36)

```diff
-       WorldCodeAiChatGptNotice: () => Xb,
-       WorldCodeAiDeepSeekNotice: () => wb,
-       WorldCodeAiMistralNotice: () => Fb,
-       c: () => Sb,
-       f: () => Ab,
-       j: () => mb,
-       n: () => fb,
-       p: () => rb
+       e: () => SP,
+       f: () => sP
+     });
+     var AP = RP(2383);
+     const fP = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       sP = PP => "string" === typeof PP.icon && "" !== PP.icon && "string" === typeof PP.keycode && fP.test(PP.keycode),
+       SP = PP => "Space" === PP ? "_" : AP.d[PP]
+   },
+   40203: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP,
+       h: () => SP,
+       k: () => GP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L45` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L46-L47) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L45)

```diff
-     var Yb = Qb(1477),
-       Vb = Qb(8537),
-       Hb = Qb(1569);
-     const Sb = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       rb = "https://openai.com/policies/terms-of-use/",
-       fb = "https://openai.com/policies/privacy-policy/",
-       mb = "https://openai.com/enterprise-privacy/",
-       Ab = "https://legal.mistral.ai/terms/privacy-policy";
+     let AP = !1;
+     const fP = [];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L48-L59` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L50) · [Before (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L48-L59)

```diff
-       const {
-         t: bb
-       } = (0, Yb.F)();
-       return (0, Hb.jsxs)(Hb.Fragment, {
-         children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
-           href: mb,
-           children: bb("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Hb.jsx)(Vb.b, {
-           href: Ab,
-           children: bb("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       return AP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L62-L71` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L53-L57) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L62-L71)

```diff
-     function wb() {
-       const {
-         t: bb
-       } = (0, Yb.F)();
-       return (0, Hb.jsxs)(Hb.Fragment, {
-         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
-           href: Sb,
-           children: bb("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function SP(PP) {
+       if (AP === PP) return !1;
+       AP = PP;
+       for (const JP of fP) JP();
+       return !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L74-L86` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L60-L61) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L74-L86)

```diff
-     function Xb() {
-       const {
-         t: bb
-       } = (0, Yb.F)();
-       return (0, Hb.jsxs)(Hb.Fragment, {
-         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
-           href: rb,
-           children: bb("aiHelperChatGpt:terms")
-         }), " ", (0, Hb.jsx)(Vb.b, {
-           href: fb,
-           children: bb("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function GP(PP) {
+       fP.push(PP)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L89-L91` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L64-L66) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L89-L91)

```diff
-   8528: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => jb
+   44052: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L93-L105` → after: `L68-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L68-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L68-L108) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L93-L105)

```diff
-     const Yb = 36;
-     var Vb = Qb(73),
-       Hb = Qb(1477),
-       Sb = Qb(810),
-       rb = Qb(907),
-       fb = Qb(1811),
-       mb = Qb(1664),
-       Ab = Qb(23),
-       Fb = Qb(2113),
-       wb = Qb(4785),
-       Xb = Qb(4790),
-       Gb = Qb(5154),
-       Tb = Qb(1569);
+     class AP {
+       constructor(PP) {
+         this.events = PP, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(PP, JP) {
+         if (null === PP) return this.recent.length = 0, void this.endEpisode(JP);
+         if (this.sampleSum += PP, this.sampleCount++, this.recent.push(PP), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, PP), this.episode.sum += PP, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const RP = function(PP) {
+           let JP = 0;
+           for (const RP of PP) JP += RP;
+           return JP / PP.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? RP : Math.min(this.minWindowAvg, RP), null === this.episode && RP < 20 ? (this.episode = {
+           startedAtMs: JP - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * RP,
+ ... (25 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L108-L223` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L111) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: Lb
-       } = bb;
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, Tb.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, Tb.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, Tb.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, Tb.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, Tb.jsxs)("table", {
-           children: [(0, Tb.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return PP < 15 ? "<15" : PP < 30 ? "15-30" : PP < 50 ? "30-50" : "50+"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L227-L585` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L115) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: Lb
-       } = bb;
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, Tb.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, Tb.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, Tb.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, Tb.jsxs)("table", {
-           children: [(0, Tb.jsxs)("tr", {
-             children: [(0, Tb.jsx)("td", {
-               children: (0, Tb.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       return Math.round(10 * PP) / 10
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L589-L1018` → after: `L125-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L125-L138) · [Before (L589-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L589-L1018)

```diff
-       let {
-         allowsPersonalizedAds: Lb
-       } = bb;
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, Tb.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, Tb.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, Tb.jsxs)("table", {
-           children: [(0, Tb.jsxs)("tr", {
-             children: [(0, Tb.jsx)("td", {
-               children: (0, Tb.jsx)("p", {
-                 children: "Service Provider"
-               })
- ... (414 more removed lines; see GitHub link above)
+       if ("error" === PP.type) {
+         const {
+           error: JP,
+           filename: RP
+         } = PP;
+         return JP instanceof Error && (RP.startsWith(window.location.origin) || RP.startsWith("wasm://"))
+       }
+       const JP = PP.reason;
+       if (JP instanceof Error) {
+         var RP;
+         const PP = `${JP.name}: ${JP.message}`;
+         return !(0, AP.s)(null !== (RP = JP.stack) && void 0 !== RP ? RP : "") && !(0, AP.m)(PP) && !(0, AP.p)(PP)
+       }
+       return "string" === typeof JP && !(0, AP.m)(JP)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1020-L1197` → after: `L140-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L140-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L140-L163) · [Before (L1020-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1020-L1197)

```diff
-     const lb = {
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
- ... (162 more removed lines; see GitHub link above)
+   },
+   44039: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => rP
+     });
+     var AP = RP(16),
+       fP = RP(2437),
+       sP = RP(40203),
+       SP = RP(23),
+       GP = RP(1993),
+       lP = RP(43710),
+       wP = RP(40332),
+       IP = RP(11085),
+       gP = RP(2064),
+       jP = RP(40312),
+       vP = RP(3016),
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1199-L1454` → after: `L165-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L165-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L165-L174) · [Before (L1199-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1199-L1454)

```diff
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (240 more removed lines; see GitHub link above)
+         forward: "forward",
+         backward: "backward",
+         left: "left",
+         right: "right",
+         jump: "jump",
+         sprint: "sprint",
+         crouch: "crouch",
+         "primary-fire": "primary",
+         "alt-fire": "secondary",
+         "mid-fire": "middle"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1456` → after: `L176-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L176-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L176-L365) · [Before (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1456)

```diff
-     new Set;
+     const TP = [
+       [1, "Mouse1"],
+       [4, "Mouse2"],
+       [2, "Mouse3"],
+       [8, "Mouse4"],
+       [16, "Mouse5"]
+     ];
+     class hP {
+       constructor(PP) {
+         this.source = PP, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(LP.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
+           this.keyTable = null
+         })), PP.onPlayStateChanged((() => {
+           this.playStateChanged()
+         }))
+       }
+       onKey(PP) {
+ ... (174 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1459` → after: `L368-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L368-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L368-L402) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1459)

```diff
-       return bb.replace(/^the /, "").localeCompare(Lb.replace(/^the /, ""))
+       return PP.push(JP), () => {
+         const RP = PP.indexOf(JP); - 1 !== RP && PP.splice(RP, 1)
+       }
+     }
+     const iP = "replayInput",
+       WP = new Set([...zP.A, ...zP.j].filter((PP => "replayViewerOpen" !== PP && "toggleFreeCam" !== PP)));
+     let mP = null;
+ 
+     function OP() {
+       var PP;
+       return (null !== (PP = fP.b.get("customButtons")) && void 0 !== PP ? PP : []).filter(IP.f).map((PP => PP.keycode))
+     }
+ 
+     function rP() {
+       return null === mP && "0" !== String(pP.h.getItem(iP)) && (mP = new hP({
+         isInPlay: () => "inGame" === AP.e.get("gameState") && !(0, GP.n)() && !(0, sP.d)() && ! function() {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1461-L1462` → after: `L404-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L404-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L404-L412) · [Before (L1461-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1461-L1462)

```diff
-     const xb = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+   },
+   40312: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP,
+       d: () => zP,
+       h: () => fP,
+       i: () => GP,
+       m: () => wP,
+       o: () => jP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1466-L1495` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L429-L431) · [Before (L1466-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1466-L1495)

```diff
-       const {
-         countries: bb,
-         subdivisions: Lb
-       } = function(bb) {
-         const Lb = [],
-           Qb = [];
-         for (const [Yb, Vb] of Object.entries(lb))
-           if ("bySubdivision" === Vb.status) {
-             const Lb = Object.entries(Nb).filter((Lb => {
-               let [Qb, Vb] = Lb;
-               return Qb.startsWith(`${Yb}-`) && bb(Vb)
-             })).map((bb => {
-               let [, Lb] = bb;
-               return Lb.name
-             }));
-             Lb.length > 0 && Qb.push({
- ... (14 more removed lines; see GitHub link above)
+       const PP = document.createElement("div"),
+         {
+           style: JP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1497-L1511` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L433) · [Before (L1497-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1497-L1511)

```diff
-         return "off" === Lb
-       }));
-       return (0, Tb.jsxs)("ul", {
-         children: [(0, Tb.jsxs)("li", {
-           children: ["Countries and territories: ", xb.format(bb), "."]
-         }), Lb.map((bb => {
-           let {
-             country: Lb,
-             names: Qb
-           } = bb;
-           return (0, Tb.jsxs)("li", {
-             children: ["In ", Lb, ": ", xb.format(Qb), "."]
-           }, Lb)
-         }))]
-       })
+       return JP.position = "absolute", JP.left = "0", JP.right = "0", JP.pointerEvents = "none", PP
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1514-L1546` → after: `L436-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L436-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L436-L453) · [Before (L1514-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1514-L1546)

```diff
-     function Pb() {
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Tb.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Tb.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Tb.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Tb.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
-         }), (0, Tb.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
-         }), (0, Tb.jsx)(zb, {}), (0, Tb.jsx)("p", {
- ... (17 more removed lines; see GitHub link above)
+     function gP(PP) {
+       const JP = IP();
+       return JP.style[PP] = "0", JP.style.height = 100 * AP.e + "%", JP.style.background = "#000000", JP.style.pointerEvents = "auto", jP(JP), JP
+     }
+ 
+     function jP(PP) {
+       PP.setAttribute(sP, "");
+       const JP = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       PP.addEventListener("mousedown", yP), PP.addEventListener("contextmenu", vP);
+       for (const RP of JP) PP.addEventListener(RP, vP);
+       return () => {
+         PP.removeAttribute(sP), PP.removeEventListener("mousedown", yP), PP.removeEventListener("contextmenu", vP);
+         for (const RP of JP) PP.removeEventListener(RP, vP)
+       }
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1550-L1558` → after: `L545-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L545-L553) · [Before (L1550-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1550-L1558)

```diff
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Tb.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Tb.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
-       })
+       for (const PP of fP) PP()
+     }
+ 
+     function SP(PP) {
+       var JP;
+       return AP.set(PP, (null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : 0) + 1), sP(), () => {
+         const JP = AP.get(PP) - 1;
+         0 === JP ? AP.delete(PP) : AP.set(PP, JP), sP()
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1562-L1641` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L557) · [Before (L1562-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1562-L1641)

```diff
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Tb.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Tb.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Tb.jsxs)("ul", {
-           children: [(0, Tb.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Tb.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Tb.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Tb.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return [...AP.keys()]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1646-L1685` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L561) · [Before (L1646-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1646-L1685)

```diff
-       let {
-         section: Lb
-       } = bb;
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsxs)("h3", {
-           children: [Lb, " The AI Helper in the Code Editor"]
-         }), (0, Tb.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Tb.jsxs)("ul", {
-           children: [(0, Tb.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: eb.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Tb.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       fP.push(PP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1689-L1777` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L579) · [Before (L1689-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1689-L1777)

```diff
-       let {
-         section: Lb
-       } = bb;
-       return (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Tb.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Tb.jsxs)("table", {
-           children: [(0, Tb.jsxs)("tr", {
-             children: [(0, Tb.jsx)("td", {
-               children: (0, Tb.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Tb.jsx)("td", {
-               children: (0, Tb.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       AP = PP
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1781-L1939` → after: `L583-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L583-L587) · [Before (L1781-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1781-L1939)

```diff
-       const {
-         t: bb
-       } = (0, Hb.F)(), Lb = !(0, rb.shouldUseUkPrivacyPolicy)(), Qb = Xb.d ? "2.7" : "2.5";
-       return (0, Tb.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Tb.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: bb("homePage:privacyPolicy")
-         }), (0, Tb.jsx)("p", {
-           children: (0, Tb.jsxs)("em", {
-             children: ["Last updated: ", wb.g.toLocaleDateString()]
-           })
-         }), (0, Tb.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Tb.jsx)("h2", {
-           children: "1. Who We Are"
- ... (143 more removed lines; see GitHub link above)
+       return AP
+     }
+ 
+     function lP(PP) {
+       fP = PP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1943-L1959` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L591-L595) · [Before (L1943-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1943-L1959)

```diff
-       const {
-         adMobPrivacyOptionsRequired: bb
-       } = (0, Ab.m)(["adMobPrivacyOptionsRequired"]);
-       if (!bb) return null;
-       return (0, Tb.jsx)(fb.e, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await Fb.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (bb) {
-               console.error("Failed to open AdMob privacy options:", bb)
-             }
-           })()
-         },
-         children: "Manage Privacy Choices"
- ... (1 more removed lines; see GitHub link above)
+       return fP
+     }
+ 
+     function IP(PP) {
+       sP = PP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L1963-L1979` → after: `L599-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L599-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/150.js#L599-L657) · [Before (L1963-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/150.js#L1963-L1979)

```diff
-       return (0, Vb.useEffect)((() => {
-         const bb = window.location.hash.slice(1);
-         var Lb;
-         "" !== bb && (null === (Lb = document.getElementById(bb)) || void 0 === Lb || Lb.scrollIntoView())
-       }), []), (0, Tb.jsxs)(Tb.Fragment, {
-         children: [(0, Sb.isDiscordClient)() && (0, Tb.jsx)(Tb.Fragment, {
-           children: (0, Tb.jsx)(fb.e, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, mb.v)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Tb.jsx)(ob, {}), (0, Tb.jsx)(Gb.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, Tb.jsx)(Mb, {})]
- ... (1 more removed lines; see GitHub link above)
+       return sP
+     }
+ 
+     function jP() {
+       var PP, JP;
+       return !0 === (null === (PP = fP) || void 0 === PP || null === (JP = PP.currentViewer) || void 0 === JP ? void 0 : JP.inPlayback)
+     }
+   },
+   8584: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP,
+       f: () => sP,
+       g: () => fP,
+       h: () => SP,
+       l: () => lP,
+       n: () => GP
+ ... (43 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151];
+ export const ids = [151, 152];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L27) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   8532: (bb, Lb, Qb) => {
+   8617: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP
+     });
+     var AP = RP(1536);
+ 
+     function fP(PP) {
+       let {
+         href: JP,
+         children: RP
+       } = PP;
+       return (0, AP.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JP,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L9-L11` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L32-L34) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L9-L11)

```diff
-       c: () => Sb,
-       f: () => Ab,
-       j: () => mb,
+       e: () => SP,
+       g: () => IP,
+       k: () => wP,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L13` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L36) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L13)

```diff
-       p: () => rb
+       r: () => GP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L38-L40) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L15-L17)

```diff
-     var Yb = Qb(1477),
-       Vb = Qb(8537),
-       Hb = Qb(1569);
+     var AP = RP(1442),
+       fP = RP(8617),
+       sP = RP(1536);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L50) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L27)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L52) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L29)

```diff
-         children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L55) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L32)

```diff
-         }), " ", (0, Hb.jsx)(Vb.b, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L65) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L42)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L67) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L44)

```diff
-         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("superBotXd:deepSeekNotice"), " ", (0, sP.jsx)(fP.e, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L77) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L54)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L79) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L56)

```diff
-         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("aiHelperChatGpt:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/151.js#L82) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/151.js#L59)

```diff
-         }), " ", (0, Hb.jsx)(Vb.b, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [151, 152, 754];
+ export const ids = [152];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L4) · [Before (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L27)

```diff
-   8537: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Vb
-     });
-     var Yb = Qb(1569);
- 
-     function Vb(bb) {
-       let {
-         href: Lb,
-         children: Qb
-       } = bb;
-       return (0, Yb.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Lb,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   8614: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L32-L34` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L11) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L32-L34)

```diff
-       c: () => Sb,
-       f: () => Ab,
-       j: () => mb,
+       e: () => SP,
+       g: () => IP,
+       k: () => wP,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L36` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L13) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L36)

```diff
-       p: () => rb
+       r: () => GP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L15-L17) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L38-L40)

```diff
-     var Yb = Qb(1477),
-       Vb = Qb(8537),
-       Hb = Qb(1569);
+     var AP = RP(1442),
+       fP = RP(8617),
+       sP = RP(1536);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L27) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L50)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L29) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L52)

```diff
-         children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L32) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L55)

```diff
-         }), " ", (0, Hb.jsx)(Vb.b, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L42) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L65)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L44) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L67)

```diff
-         children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("superBotXd:deepSeekNotice"), " ", (0, sP.jsx)(fP.e, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L54) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L77)

```diff
-       } = (0, Yb.F)();
+       } = (0, AP.A)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L56) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L79)

```diff
-         children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
+         children: [PP("aiHelperChatGpt:notice"), " ", (0, sP.jsx)(fP.e, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/152.js#L59) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/152.js#L82)

```diff
-         }), " ", (0, Hb.jsx)(Vb.b, {
+         }), " ", (0, sP.jsx)(fP.e, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153];
+ export const ids = [152, 153, 756];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   8543: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => Hb
+   8617: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => fP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L9)

```diff
-     var Yb = Qb(1477),
-       Vb = Qb(1569);
+     var AP = RP(1536);
+ 
+     function fP(PP) {
+       let {
+         href: JP,
+         children: RP
+       } = PP;
+       return (0, AP.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JP,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [RP, " ", (0, AP.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L14-L238` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L50-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/153.js#L50-L84) · [Before (L14-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/153.js#L14-L238)

```diff
-       } = (0, Yb.F)();
-       return (0, Vb.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Vb.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: bb("homePage:termsOfService")
-         }), (0, Vb.jsx)("p", {
-           children: (0, Vb.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, Vb.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Vb.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Vb.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (209 more removed lines; see GitHub link above)
+       } = (0, AP.A)();
+       return (0, sP.jsxs)(sP.Fragment, {
+         children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
+           href: wP,
+           children: PP("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, sP.jsx)(fP.e, {
+           href: IP,
+           children: PP("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function jP() {
+       const {
+         t: PP
+       } = (0, AP.A)();
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   8552: (bb, Lb, Qb) => {
+   8625: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L16` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L16)

```diff
-     var Yb = Qb(1821),
-       Vb = Qb(73),
-       Hb = Qb(116),
-       Sb = Qb(1905),
-       rb = Qb(427),
-       fb = Qb(430),
-       mb = Qb(1050);
-     const Ab = new URL(rb.p[fb.c.PRODUCTION]).origin;
-     var Fb = Qb(1569);
+     var AP = RP(1442),
+       fP = RP(1536);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L19-L40` → after: `L12-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L12-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/154.js#L12-L239) · [Before (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/154.js#L19-L40)

```diff
-       const bb = (0, Sb.B)();
-       return (0, Vb.useEffect)((() => {
-         const Lb = Hb.currentUrl.getSearchParam("code");
-         Hb.currentUrl.removeSearchParam("code"), null === Lb && (console.error("No authorization code found in the URL"), window.close());
-         const Qb = {
-           type: `oauth_authentication_${bb.providerName}`,
-           code: Lb
-         };
-         for (const bb of (Vb = window.location.origin) === Ab ? [Vb, `https://${mb.b}`] : [Vb]) {
-           var Yb;
-           null === (Yb = window.opener) || void 0 === Yb || Yb.postMessage(Qb, bb)
-         }
-         var Vb;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: PP
+       } = (0, AP.A)();
+       return (0, fP.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, fP.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: PP("homePage:termsOfService")
+         }), (0, fP.jsx)("p", {
+           children: (0, fP.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, fP.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, fP.jsx)("h3", {
+           children: "1. General Information"
+ ... (212 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/155.js#L4)

```diff
-   8560: (bb, Lb, Qb) => {
+   8632: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L165` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L16) · [Before (L8-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/155.js#L8-L165)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1905),
-       Hb = Qb(1385),
-       Sb = Qb.n(Hb),
-       rb = Qb(430),
-       fb = Qb(8572),
-       mb = Qb(1729),
-       Ab = Qb(1889),
-       Fb = Qb(6142),
-       wb = Qb(1811),
-       Xb = Qb(5169),
-       Gb = Qb(6148),
-       Tb = Qb(2100),
-       kb = Qb(6135),
-       ib = Qb(1400),
-       ab = Qb(23),
- ... (142 more removed lines; see GitHub link above)
+     var AP = RP(1797),
+       fP = RP(71),
+       sP = RP(127),
+       SP = RP(1871),
+       GP = RP(436),
+       lP = RP(445),
+       wP = RP(1054);
+     const IP = new URL(GP.l[lP.c.PRODUCTION]).origin;
+     var gP = RP(1536);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L168-L206` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/155.js#L19-L39) · [Before (L168-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/155.js#L168-L206)

```diff
-       var bb, Lb, Qb, Hb;
-       const {
-         t: zb
-       } = (0, xb.F)(), Pb = (0, Ab.useNavigatePreserveSearch)(), Jb = (0, Vb.v)(), {
-         userContext: Kb,
-         isUserContextUpdating: ob
-       } = (0, ib.e)(), [Ob, Bb] = (0, pb.i)(), [hb, tb] = (0, pb.f)(), Cb = (0, Yb.useRef)(!1), [qb, ub] = (0, Fb.k)(), cb = (0, gb.F)(qb), [yb, Wb] = (0, Yb.useState)(null !== (bb = cb.searchQuery) && void 0 !== bb ? bb : ""), Db = (0, Yb.useRef)(null), {
-         searchQuery: Ub
-       } = cb;
-       (0, Yb.useEffect)((() => {
-         Wb(null !== Ub && void 0 !== Ub ? Ub : ""), Db.current && (Db.current.value = null !== Ub && void 0 !== Ub ? Ub : "")
-       }), [Ub]);
-       const [Zb, nb] = (0, Yb.useState)(null), [vb, Rb] = (0, Yb.useState)(!1), [db, bL] = (0, Yb.useState)(!1), [LL, QL] = (0, Yb.useState)(0), YL = (0, Yb.useRef)(0), VL = JSON.stringify(cb), HL = (0, gb.p)();
- 
-       function SL() {
-         null !== HL ? (Pb(HL), ab.c.set({
- ... (23 more removed lines; see GitHub link above)
+       const PP = (0, SP.A)();
+       return (0, fP.useEffect)((() => {
+         const JP = sP.currentUrl.getSearchParam("code");
+         sP.currentUrl.removeSearchParam("code"), null === JP && (console.error("No authorization code found in the URL"), window.close());
+         const RP = {
+           type: `oauth_authentication_${PP.providerName}`,
+           code: JP
+         };
+         for (const PP of (fP = window.location.origin) === IP ? [fP, `https://${wP.e}`] : [fP]) {
+           var AP;
+           null === (AP = window.opener) || void 0 === AP || AP.postMessage(RP, PP)
+         }
+         var fP;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L9)

```diff
-   8588: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => wb,
-       f: () => Xb,
-       i: () => Fb,
-       j: () => Gb
+   8637: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => cP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L11-L18` → after: `L8-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L8-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L8-L165) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L11-L18)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(8572),
-       Hb = Qb(1868),
-       Sb = Qb(8567),
-       rb = Qb(8595),
-       fb = Qb(1400);
-     const mb = "shaderPackListingView",
-       Ab = "shaderPackListingFilterOpen";
+     var AP = RP(71),
+       fP = RP(1871),
+       sP = RP(1337),
+       SP = RP.n(sP),
+       GP = RP(445),
+       lP = RP(8653),
+       wP = RP(1706),
+       IP = RP(1857),
+       gP = RP(6212),
+       jP = RP(1784),
+       vP = RP(5275),
+       yP = RP(6218),
+       zP = RP(2078),
+       pP = RP(6210),
+       xP = RP(1357),
+       LP = RP(16),
+ ... (142 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L21-L36` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L168) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L21-L36)

```diff
-       var bb;
-       const [Lb, Qb] = (0, rb.c)(mb, Vb.L[0]);
-       return [null !== (bb = Vb.L.find((bb => bb === Lb))) && void 0 !== bb ? bb : Vb.L[0], Qb]
-     }
- 
-     function wb() {
-       (0, Yb.useEffect)((() => () => {
-         window.location.pathname.startsWith(Sb.T) || (0, Sb.m)()
-       }), [])
-     }
- 
-     function Xb() {
-       return (0, rb.c)(Ab, !1)
-     }
- 
-     function Gb() {
+       var PP, JP, RP, sP;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L40-L42` → after: `L174-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L174-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L174-L189) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L40-L42)

```diff
-       } = (0, fb.e)(), [Qb, Vb] = (0, Yb.useState)(null), Sb = (0, Yb.useRef)(new Set);
- 
-       function rb(bb, Lb) {
+       } = (0, xP.e)(), [cP, FP] = (0, mP.j)(), [kP, qP] = (0, mP.g)(), eP = (0, AP.useRef)(!1), [dP, KP] = (0, gP.q)(), BP = (0, aP.A)(dP), [QP, CP] = (0, AP.useState)(null !== (PP = BP.searchQuery) && void 0 !== PP ? PP : ""), MP = (0, AP.useRef)(null), {
+         searchQuery: UP
+       } = BP;
+       (0, AP.useEffect)((() => {
+         CP(null !== UP && void 0 !== UP ? UP : ""), MP.current && (MP.current.value = null !== UP && void 0 !== UP ? UP : "")
+       }), [UP]);
+       const [tP, bP] = (0, AP.useState)(null), [VP, EP] = (0, AP.useState)(!1), [uP, PJ] = (0, AP.useState)(!1), [JJ, RJ] = (0, AP.useState)(0), AJ = (0, AP.useRef)(0), fJ = JSON.stringify(BP), sJ = (0, aP.i)();
+ 
+       function SJ() {
+         null !== sJ ? (hP(sJ), LP.e.set({
+           openEverythingMenuName: GP.r.SETTINGS,
+           openSettingsCategory: "xy"
+         })) : hP("/")
+       }
+ 
+       function GJ(PP) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L44-L45` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L191-L195) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L44-L45)

```diff
-           const Yb = new Set(Qb);
-           return Lb ? Yb.add(bb) : Yb.delete(bb), Yb
+           (0, aP.cb)(JP, {
+             ...BP,
+             pageNumber: 1,
+             ...PP
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L48` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L198-L208) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L48)

```diff
-       return (0, Yb.useEffect)((() => {
+ 
+       function lJ() {
+         const PP = QP.trim() || null;
+         GJ({
+           searchQuery: PP,
+           ...null !== PP && !eP.current && (0, aP.l)(BP) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, pP.e)(SJ), (0, mP.c)(), (0, AP.useEffect)((() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L52` → after: `L210-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L210-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L210-L234) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L52)

```diff
-         let Qb = !1;
-         return Hb.c.getFavouriteShaderPacks(bb).then((bb => {
-           Qb || Vb(new Set(bb))
+         const PP = ++AJ.current,
+           JP = JSON.parse(fJ);
+         EP(!0), PJ(!1), async function(PP) {
+           if ("mine" === PP.section) return {
+             kind: "owned",
+             packs: await HP.e.getOwnedShaderPacks(WP)
+           };
+           const JP = "favourites" === PP.section,
+             RP = JP && (0, aP.l)(PP),
+             AP = await HP.e.getShaderPacks(WP, {
+               sort: JP ? aP.d : PP.sort,
+               features: RP ? [] : PP.withFeatures,
+               withoutFeatures: RP ? [] : PP.withoutFeatures,
+               searchQuery: PP.searchQuery,
+               pageNumber: PP.pageNumber,
+               pageSize: oP,
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L54-L67` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L236-L249) · [Before (L54-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L54-L67)

```diff
-           console.error("Failed to get favourite shader packs", bb), Qb || Vb(new Set)
-         })), () => {
-           Qb = !0
-         }
-       }), [bb, Lb]), {
-         isFavourite: bb => null === Qb ? null : Qb.has(bb),
-         toggle: function(Lb) {
-           if (null === Qb || Sb.current.has(Lb)) return;
-           Sb.current.add(Lb);
-           const Yb = !Qb.has(Lb);
-           rb(Lb, Yb), (Yb ? Hb.c.favouriteShaderPack(bb, Lb) : Hb.c.unfavouriteShaderPack(bb, Lb)).catch((bb => {
-             console.error("Failed to change a favourite shader pack", bb), rb(Lb, !Yb)
-           })).finally((() => {
-             Sb.current.delete(Lb)
+           AJ.current === PP && (console.error("Failed to get shader packs", JP), bP(null), PJ(!0))
+         })).finally((() => {
+           AJ.current === PP && EP(!1)
+         }))
+       }), [fJ, WP, rP, JJ]);
+       const [wJ, IJ] = (0, AP.useState)(null), gJ = null !== (RP = null === (sP = ("listing" === (null === tP || void 0 === tP ? void 0 : tP.kind) ? tP.page.results : (null !== (JP = null === tP || void 0 === tP ? void 0 : tP.packs) && void 0 !== JP ? JP : []).flatMap((PP => PP.l … [truncated]
+       (0, AP.useEffect)((() => {
+         null !== gJ && IJ(gJ)
+       }), [gJ]);
+       const jJ = "mine" === BP.section,
+         vJ = (0, aP.n)(WP),
+         yJ = PP => {
+           "explore" !== BP.section && (PP.stopPropagation(), PP.preventDefault(), GJ({
+             section: "explore"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L69-L70` → after: `L251-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L251-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L251-L427) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L69-L70)

```diff
-         }
-       }
+         };
+       return (0, iP.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, iP.jsx)(jP.b, {
+           onClick: SJ,
+           children: TP(null === sJ ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, iP.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, iP.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, iP.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: TP("shaderPackListing:title")
+             }), (0, iP.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, iP.jsx)("div", {
+ ... (161 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L73-L277` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L430) · [Before (L73-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L73-L277)

```diff
-   8567: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       A: () => tb,
-       B: () => Gb,
-       E: () => ib,
-       F: () => eb,
-       I: () => Ab,
-       L: () => pb,
-       M: () => Tb,
-       P: () => hb,
-       S: () => Ob,
-       T: () => Sb,
-       V: () => Bb,
-       Y: () => fb,
-       Z: () => rb,
-       bb: () => Ib,
- ... (189 more removed lines; see GitHub link above)
+   8660: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L281-L289` → after: `L434-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L434-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L434-L452) · [Before (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L281-L289)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(40);
- 
-     function Hb(bb, Lb) {
-       var Qb;
-       const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
-       return [Hb, Lb => {
-         Vb.j.setItem(bb, Lb), Sb(Lb)
-       }]
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1442),
+       SP = RP(1536);
+ 
+     function GP(PP) {
+       let {
+         item: JP,
+         className: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, sP.A)();
+       return null === JP.renderId || JP.previewsOutdated ? (0, SP.jsx)("div", {
+         className: fP()("ShaderPackPreviewsNotice", RP),
+         children: (0, SP.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L292` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L455) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L292)

```diff
-   8572: (bb, Lb, Qb) => {
+   8675: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L294-L312` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L457) · [Before (L294-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L294-L312)

```diff
-       A: () => xb,
-       D: () => Hb,
-       H: () => rb,
-       K: () => Sb,
-       L: () => Yb,
-       P: () => wb,
-       R: () => Ab,
-       U: () => sb,
-       V: () => Fb,
-       W: () => mb,
-       c: () => Tb,
-       d: () => ib,
-       g: () => kb,
-       h: () => Xb,
-       k: () => Nb,
-       n: () => Gb,
- ... (3 more removed lines; see GitHub link above)
+       d: () => wP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L314-L339` → after: `L459-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L459-L464) · [Before (L314-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L314-L339)

```diff
-     const Yb = ["forest", "desert", "water", "night", "cave"];
-     const Vb = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       Hb = ["popular", "updated", "newest"],
- ... (10 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(8653),
+       SP = RP(1442),
+       GP = RP(8646),
+       lP = RP(1536);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L342-L379` → after: `L467-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L467-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/156.js#L467-L499) · [Before (L342-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/156.js#L342-L379)

```diff
-       const Lb = bb,
-         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.files;
-       return "number" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.apiVersion) && "string" === typeof Lb.name && (null === Lb.author || "string" === typeof Lb.author) && (void 0 === Lb.keepCircleShadows || "boolean" === typeof Lb.keepCircleShadows) && "object" === typeof … [truncated]
-     }
- 
-     function Gb(bb, Lb) {
-       return {
-         apiVersion: Lb.apiVersion,
-         name: bb.name,
-         author: bb.ownerName,
-         description: bb.description || null,
-         keepCircleShadows: !0 === Lb.keepCircleShadows
-       }
-     }
-     const Tb = "Bloxdhub",
-       kb = "https://bloxdhub.com/shaders";
- ... (22 more removed lines; see GitHub link above)
+       let {
+         selected: JP,
+         onSelect: RP,
+         imageUrl: AP
+       } = PP;
+       const {
+         t: wP
+       } = (0, SP.A)();
+       return (0, lP.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: sP.K.map((PP => {
+           const sP = AP(PP);
+           return (0, lP.jsxs)("button", {
+             type: "button",
+             "aria-pressed": PP === JP,
+             className: fP()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L6)

```diff
-   45173: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       ShaderPackCategory: () => YL
+   8664: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => jP,
+       g: () => vP,
+       j: () => gP,
+       k: () => yP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L106` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L11-L34) · [Before (L8-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L8-L106)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1811),
-       Hb = Qb(1477),
-       Sb = Qb(111),
-       rb = Qb(8637),
-       fb = Qb(1014),
-       mb = Qb(4862),
-       Ab = Qb(8682),
-       Fb = Qb(8671),
-       wb = Qb(4886),
-       Xb = Qb(8678),
-       Gb = Qb(4892),
-       Tb = Qb(8567),
-       kb = Qb(7026),
-       ib = Qb(4449),
-       ab = Qb(7066),
- ... (83 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(8653),
+       sP = RP(1843),
+       SP = RP(8646),
+       GP = RP(8666),
+       lP = RP(1357);
+     const wP = "shaderPackListingView",
+       IP = "shaderPackListingFilterOpen";
+ 
+     function gP() {
+       var PP;
+       const [JP, RP] = (0, GP.d)(wP, fP.K[0]);
+       return [null !== (PP = fP.K.find((PP => PP === JP))) && void 0 !== PP ? PP : fP.K[0], RP]
+     }
+ 
+     function jP() {
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L358` → after: `L38-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L38-L49) · [Before (L110-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L110-L358)

```diff
-         gameState: bb
-       } = (0, Mb.m)(["gameState"]);
-       return "landingPage" === bb || "studio" === bb ? "inPlace" : Sb.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
-     }
- 
-     function Bb() {
-       const {
-         pathname: bb,
-         search: Lb
-       } = (0, Kb.v)();
-       return function() {
-         let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${bb}${Lb}`;
-         (0, Tb.I)(Qb), (0, jb.f)()
-       }
-     }
- 
- ... (233 more removed lines; see GitHub link above)
+         userContext: PP,
+         isUserContextUpdating: JP
+       } = (0, lP.e)(), [RP, fP] = (0, AP.useState)(null), SP = (0, AP.useRef)(new Set);
+ 
+       function GP(PP, JP) {
+         fP((RP => {
+           const AP = new Set(RP);
+           return JP ? AP.add(PP) : AP.delete(PP), AP
+         }))
+       }
+       return (0, AP.useEffect)((() => {
+         if (JP) return;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L360-L380` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L51-L54) · [Before (L360-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L360-L380)

```diff
-         return async function() {
-           const Lb = (0, Sb.hasUsableWebGpuAdapter)(),
-             [Qb, Yb] = await Promise.all([(0, wb.f)(), (0, Ab.loadOwnShaderPack)()]);
-           if (bb) return;
-           Nb(Qb), gb(Yb), ub(!0), Cb(!1);
-           const Vb = null !== Qb ? (0, rb.loadPageShaderPackCompiler)() : null,
-             Hb = await Lb;
-           if (bb) return;
-           ob(Hb), !Hb && bL.I && (0, db.g)(!0).then((Lb => {
-             bb || Eb(Lb)
-           }));
-           const fb = await Vb;
-           if (bb) return;
-           if (pb(fb), null === Qb || null === fb) return;
-           const mb = await (0, Xb.withCurrentPreset)(Qb, fb),
-             Gb = Hb && !(0, vb.c)() && (0, Ab.shaderPackNeedsCheck)(mb, fb) ? await (0, Fb.e)(mb, fb) : mb;
- ... (5 more removed lines; see GitHub link above)
+         return sP.e.getFavouriteShaderPacks(PP).then((PP => {
+           RP || fP(new Set(PP))
+         })).catch((PP => {
+           console.error("Failed to get favourite shader packs", PP), RP || fP(new Set)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L384-L485` → after: `L58-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L58-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L58-L70) · [Before (L384-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L384-L485)

```diff
-       }), []);
-       const rL = null !== yb && void 0 !== yb ? yb : Bb ? null : sb(lb),
-         fL = QL(lb),
-         mL = null !== fL && void 0 !== fL ? fL : xb,
-         AL = {
-           checking: qb,
-           webGpuUsable: Mb,
-           changePending: (0, mb.d)(),
-           compiler: Kb,
-           t: ib
-         };
-       return (0, Pb.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, Pb.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: ib("shaderPack:intro")
- ... (86 more removed lines; see GitHub link above)
+       }), [PP, JP]), {
+         isFavourite: PP => null === RP ? null : RP.has(PP),
+         toggle: function(JP) {
+           if (null === RP || SP.current.has(JP)) return;
+           SP.current.add(JP);
+           const AP = !RP.has(JP);
+           GP(JP, AP), (AP ? sP.e.favouriteShaderPack(PP, JP) : sP.e.unfavouriteShaderPack(PP, JP)).catch((PP => {
+             console.error("Failed to change a favourite shader pack", PP), GP(JP, !AP)
+           })).finally((() => {
+             SP.current.delete(JP)
+           }))
+         }
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L488` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L73) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L488)

```diff
-   8613: (bb, Lb, Qb) => {
+   8646: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L490-L650` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L75) · [Before (L490-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L490-L650)

```diff
-       d: () => rb,
-       e: () => fb
-     });
-     var Yb = Qb(1729),
-       Vb = Qb(7066),
-       Hb = Qb(1569);
-     const Sb = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function rb(bb) {
- ... (145 more removed lines; see GitHub link above)
+       $: () => oP,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L657-L660` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L80-L81) · [Before (L657-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L657-L660)

```diff
-       M: () => Tb,
-       P: () => hb,
-       S: () => Ob,
-       T: () => Sb,
+       N: () => kP,
+       R: () => cP,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L662` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L83-L84) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L662)

```diff
-       Y: () => fb,
+       W: () => FP,
+       X: () => lP,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L671` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L94-L95) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L671)

```diff
-       m: () => wb,
+       l: () => OP,
+       n: () => vP,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L675` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L98-L99) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L675)

```diff
-       w: () => ob
+       v: () => yP,
+       z: () => xP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L677-L679` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L101-L103) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L677-L679)

```diff
-     var Yb = Qb(8572),
-       Vb = Qb(725),
-       Hb = Qb(6142);
+     var AP = RP(8653),
+       fP = RP(756),
+       sP = RP(6212);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L681-L684` → after: `L105-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L108) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L681-L684)

```diff
-       rb = `${Sb}/publish`;
- 
-     function fb(bb) {
-       return `${Sb}/${encodeURIComponent(bb)}`
+       GP = `${SP}/publish`;
+ 
+     function lP(PP) {
+       return `${SP}/${encodeURIComponent(PP)}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L744` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L168) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L744)

```diff
-         rb = (null !== (Lb = bb.get(xb)) && void 0 !== Lb ? Lb : Jb).split(","),
+         GP = (null !== (JP = PP.get(DP)) && void 0 !== JP ? JP : YP).split(","),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L747-L750` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L171-L174) · [Before (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L747-L750)

```diff
-         section: "favourites" === Sb || "mine" === Sb ? Sb : "explore",
-         sort: null !== (Qb = Yb.D.find((Lb => Lb === bb.get(sb)))) && void 0 !== Qb ? Qb : gb,
-         withFeatures: Gb.filter((bb => rb.includes(bb) && !rb.includes(`-${bb}`))),
-         withoutFeatures: Gb.filter((bb => rb.includes(`-${bb}`))),
+         section: "favourites" === SP || "mine" === SP ? SP : "explore",
+         sort: null !== (RP = AP.B.find((JP => JP === PP.get(nP)))) && void 0 !== RP ? RP : aP,
+         withFeatures: yP.filter((PP => GP.includes(PP) && !GP.includes(`-${PP}`))),
+         withoutFeatures: yP.filter((PP => GP.includes(`-${PP}`))),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L752` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L176) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L752)

```diff
-         pageNumber: (0, Hb.e)(bb.get(Hb.d)),
+         pageNumber: (0, sP.h)(PP.get(sP.e)),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L760` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L184) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L760)

```diff
-       (0, Hb.g)(bb, Nb, "explore" === Lb.section ? null : Lb.section), (0, Hb.g)(bb, sb, Lb.sort === gb ? null : Lb.sort), (0, Hb.g)(bb, xb, Yb === Jb ? null : Yb), (0, Hb.g)(bb, zb, Lb.searchQuery), (0, Hb.g)(bb, Pb, null !== (Qb = ab(Lb.banned)) && void 0 !== Qb ? Qb : null), ( … [truncated]
+       (0, sP.i)(PP, ZP, "explore" === JP.section ? null : JP.section), (0, sP.i)(PP, nP, JP.sort === aP ? null : JP.sort), (0, sP.i)(PP, DP, AP === YP ? null : AP), (0, sP.i)(PP, TP, JP.searchQuery), (0, sP.i)(PP, hP, null !== (RP = LP(JP.banned)) && void 0 !== RP ? RP : null), ( … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L773` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L197) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L773)

```diff
-       }), `${Sb}?${Lb.toString()}`
+       }), `${SP}?${JP.toString()}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L787` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L211) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L787)

```diff
-         return "with" === Qb ? [Lb] : "without" === Qb ? [`-${Lb}`] : []
+         return "with" === RP ? [JP] : "without" === RP ? [`-${JP}`] : []
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L850` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L274) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L850)

```diff
-       return bb instanceof Vb.c && bb.errorMessageForUser ? bb.errorMessageForUser : Lb(Qb)
+       return PP instanceof fP.d && PP.errorMessageForUser ? PP.errorMessageForUser : JP(RP)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L853` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L277) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L853)

```diff
-   8572: (bb, Lb, Qb) => {
+   8666: (PP, JP, RP) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L855-L856` → after: `L279-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L279-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L279-L295) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L855-L856)

```diff
-       A: () => xb,
-       D: () => Hb,
+       d: () => sP
+     });
+     var AP = RP(71),
+       fP = RP(36);
+ 
+     function sP(PP, JP) {
+       var RP;
+       const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
+       return [sP, JP => {
+         fP.h.setItem(PP, JP), SP(JP)
+       }]
+     }
+   },
+   8653: (PP, JP, RP) => {
+     RP.d(JP, {
+       B: () => sP,
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L859-L860` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L298) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L859-L860)

```diff
-       L: () => Yb,
-       P: () => wb,
+       N: () => jP,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L863-L865` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L301-L303) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L863-L865)

```diff
-       V: () => Fb,
-       W: () => mb,
-       c: () => Tb,
+       Y: () => gP,
+       _: () => wP,
+       b: () => zP,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L867` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L305) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L867)

```diff
-       g: () => kb,
+       f: () => pP,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L872-L873` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L309-L312) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L872-L873)

```diff
-       s: () => fb,
-       w: () => Vb
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
+       x: () => DP
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L921` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L360) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L921)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L932` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L371) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L932)

```diff
-       return `shaderPacks/${bb}/${Lb}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L936` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L375) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L936)

```diff
-       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L940` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/157.js#L379) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/157.js#L940)

```diff
-       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L489) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   36569: (bb, Lb, Qb) => {
+   45583: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       ShaderPackCategory: () => AJ
+     });
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1442),
+       SP = RP(115),
+       GP = RP(8718),
+       lP = RP(1029),
+       wP = RP(4997),
+       IP = RP(8754),
+       gP = RP(8746),
+       jP = RP(5023),
+       vP = RP(8749),
+       yP = RP(5030),
+ ... (470 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L6` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L491-L492) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L6)

```diff
-       startHarnessShaderPack: () => Fb
+       b: () => GP,
+       e: () => lP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8-L16` → after: `L494-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L494-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L494-L583) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L16)

```diff
-     var Yb = Qb(8572),
-       Vb = Qb(4877),
-       Hb = Qb(8663),
-       Sb = Qb(8637),
-       rb = Qb(4869),
-       fb = Qb(4848),
-       mb = Qb(4895),
-       Ab = Qb(8671);
-     async function Fb(bb, Lb) {
+     var AP = RP(1706),
+       fP = RP(7114),
+       sP = RP(1536);
+     const SP = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function GP(PP) {
+       let {
+         diagnostics: JP,
+         more: RP = 0,
+ ... (74 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L18-L77` → after: `L585-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L585-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L585-L645) · [Before (L18-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L18-L77)

```diff
-         stored: Qb,
-         info: Fb
-       } = await async function(bb, Lb) {
-         const Qb = await async function(bb) {
-           const Lb = await fetch(bb);
-           if (!Lb.ok) throw new Error(`Couldn't fetch the shader pack at ${bb}: HTTP ${Lb.status}`);
-           const Qb = await Lb.json();
-           if (!(0, Yb.h)(Qb)) throw new Error(`The shader pack at ${bb} isn't a shader pack listing source`);
-           return Qb
-         }(bb);
-         if (!(0, rb.h)(Qb.apiVersion)) throw new Error(`The pack is for shader pack API version ${Qb.apiVersion}; this build runs version ${rb.d}`);
-         const fb = {
-             manifest: {
-               apiVersion: Qb.apiVersion,
-               name: Qb.name,
-               author: Qb.author,
- ... (44 more removed lines; see GitHub link above)
+         t: fP
+       } = (0, wP.A)(), {
+         getRootProps: IP,
+         getInputProps: gP,
+         isDragActive: jP,
+         open: zP
+       } = (0, SP.b)({
+         onDrop: AP,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: RP
+       });
+       return (0, yP.jsxs)("div", {
+         ...IP({
+           className: sP()("ShaderPackDropZone", {
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L80-L85` → after: `L648-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L648-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L648-L731) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L80-L85)

```diff
-       return Fb.runsInMode ? ((0, fb.setHarnessUrlShaderPack)(Qb, Lb), {
-         info: Fb,
-         problem: null
-       }) : {
-         info: Fb,
-         problem: `The shader pack runs nothing in ${Lb} mode`
+     }
+   },
+   8646: (PP, JP, RP) => {
+     RP.d(JP, {
+       $: () => oP,
+       A: () => iP,
+       E: () => IP,
+       I: () => mP,
+       L: () => zP,
+       N: () => kP,
+       R: () => cP,
+       V: () => SP,
+       W: () => FP,
+       X: () => lP,
+       Z: () => GP,
+       ab: () => NP,
+ ... (68 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L89` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L854) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L89)

```diff
-   8572: (bb, Lb, Qb) => {
+   8653: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L91-L92` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L856-L857) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L91-L92)

```diff
-       A: () => xb,
-       D: () => Hb,
+       B: () => sP,
+       E: () => GP,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L95-L96` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L860) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L95-L96)

```diff
-       L: () => Yb,
-       P: () => wb,
+       N: () => jP,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L99-L101` → after: `L863-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L863-L865) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L99-L101)

```diff
-       V: () => Fb,
-       W: () => mb,
-       c: () => Tb,
+       Y: () => gP,
+       _: () => wP,
+       b: () => zP,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L103` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L867) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L103)

```diff
-       g: () => kb,
+       f: () => pP,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L108-L109` → after: `L871-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L871-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L871-L874) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L108-L109)

```diff
-       s: () => fb,
-       w: () => Vb
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
+       x: () => DP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L157` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L922) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L157)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L168` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L933) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L168)

```diff
-       return `shaderPacks/${bb}/${Lb}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L172` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L937) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L172)

```diff
-       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L176` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/158.js#L941) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/158.js#L176)

```diff
-       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 335];
+ export const ids = [159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   44689: (bb, Lb, Qb) => {
+   36867: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       b: () => wb,
-       installListedShaderPack: () => Fb
+       startHarnessShaderPack: () => gP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L26` → after: `L8-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L8-L78) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L26)

```diff
-     var Yb = Qb(8572),
-       Vb = Qb(4877),
-       Hb = Qb(1484),
-       Sb = Qb(8637),
-       rb = Qb(4869),
-       fb = Qb(4862),
-       mb = Qb(8682),
-       Ab = Qb(8671);
-     async function Fb(bb) {
-       const Lb = await (0, Sb.loadPageShaderPackCompiler)();
-       if (null === Lb) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Qb = await wb(bb, Lb);
-       return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
- ... (2 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(8741),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4989),
+       wP = RP(5037),
+       IP = RP(8746);
+     async function gP(PP, JP) {
+       const {
+         stored: RP,
+         info: gP
+       } = await async function(PP, JP) {
+         const RP = await async function(PP) {
+           const JP = await fetch(PP);
+           if (!JP.ok) throw new Error(`Couldn't fetch the shader pack at ${PP}: HTTP ${JP.status}`);
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L28-L82` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L80-L85) · [Before (L28-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L28-L82)

```diff
-     }
-     async function wb(bb, Lb) {
-       const Qb = await async function(bb) {
-         let {
-           packId: Lb,
-           sourceHash: Qb
-         } = bb;
-         try {
-           const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
-           const Vb = await bb.json();
-           return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
- ... (39 more removed lines; see GitHub link above)
+       return gP.runsInMode ? ((0, lP.setHarnessUrlShaderPack)(RP, JP), {
+         info: gP,
+         problem: null
+       }) : {
+         info: gP,
+         problem: `The shader pack runs nothing in ${JP} mode`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L86` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L89) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L86)

```diff
-   56733: (bb, Lb, Qb) => {
+   8653: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L88-L187` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L91-L92) · [Before (L88-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L88-L187)

```diff
-       followListingUpdates: () => Gb
-     });
-     var Yb = Qb(134),
-       Vb = Qb(23),
-       Hb = Qb(1868),
-       Sb = Qb(1403),
-       rb = Qb(8637),
-       fb = Qb(4869),
-       mb = Qb(4862),
-       Ab = Qb(44689),
-       Fb = Qb(8682),
-       wb = Qb(4886);
-     const Xb = ["apiVersion", "invalid", "errors"];
-     async function Gb(bb, Lb) {
-       const Qb = await Sb.userContextManager.getCurrentUserContext(),
-         Gb = await Hb.c.getShaderPackVersions(Qb, [Lb.packId]),
- ... (84 more removed lines; see GitHub link above)
+       B: () => sP,
+       E: () => GP,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L190-L191` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L95) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L190-L191)

```diff
-       L: () => Yb,
-       P: () => wb,
+       N: () => jP,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L194-L196` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L98-L100) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L194-L196)

```diff
-       V: () => Fb,
-       W: () => mb,
-       c: () => Tb,
+       Y: () => gP,
+       _: () => wP,
+       b: () => zP,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L198` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L102) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L198)

```diff
-       g: () => kb,
+       f: () => pP,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L203-L204` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L106-L109) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L203-L204)

```diff
-       s: () => fb,
-       w: () => Vb
+       p: () => TP,
+       t: () => lP,
+       v: () => fP,
+       x: () => DP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L252` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L157) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L252)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(bb)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L263` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L168) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L263)

```diff
-       return `shaderPacks/${bb}/${Lb}.json`
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L267` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L172) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L267)

```diff
-       return null === Lb.renderId ? zb(bb, Lb.baselineVersion, Qb, Yb) : `${bb}/${function(bb,Lb,Qb,Yb){return`shaderPacks/${bb}/${Lb}/${Qb}-${Yb}.webp`}(Lb.packId,Lb.renderId,Qb,Yb)}`
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L271` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/159.js#L176) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/159.js#L271)

```diff
-       return `${bb}/${function(bb,Lb,Qb){return`shaderPacks/baseline/${bb}/${Lb}-${Qb}.webp`}(Lb,Qb,Yb)}`
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 240, 241];
+ export const ids = [160, 337];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   36807: (bb, Lb, Qb) => {
+   45042: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L6)

```diff
-       c: () => Hb
+       d: () => jP,
+       installListedShaderPack: () => gP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L8-L49` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L26) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L8-L49)

```diff
-     var Yb = Qb(445),
-       Vb = Qb(36812);
- 
-     function Hb(bb, Lb, Qb) {
-       const Hb = Object.entries(Lb).sort(((bb, Lb) => Lb[1] - bb[1])),
-         Sb = (0, Yb.Ab)(bb);
-       Sb.push(bb ? "\n\n" : "\n");
-       for (const [Vb, Gb] of Hb) {
-         var rb, fb, mb;
-         const bb = null !== (rb = null === Qb || void 0 === Qb || null === (fb = Qb[Vb]) || void 0 === fb ? void 0 : fb.icon) && void 0 !== rb ? rb : `${Vb} Enchantment`;
-         Sb.push({
-           icon: bb,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), Sb.push({
- ... (26 more removed lines; see GitHub link above)
+     var AP = RP(8653),
+       fP = RP(5006),
+       sP = RP(1453),
+       SP = RP(8718),
+       GP = RP(5002),
+       lP = RP(4997),
+       wP = RP(8754),
+       IP = RP(8746);
+     async function gP(PP) {
+       const JP = await (0, SP.loadPageShaderPackCompiler)();
+       if (null === JP) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const RP = await jP(PP, JP);
+       return "failed" === RP.kind ? RP : await (0, wP.saveShaderPack)(RP.stored, JP) ? ((0, lP.d)(), RP) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L81-L303` → after: `L29-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L29-L38) · [Before (L81-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L81-L303)

```diff
- 
-     function mb(bb) {
-       var Lb;
-       return null !== (Lb = bb.amount) && void 0 !== Lb ? Lb : 0
-     }
- 
-     function Ab(bb) {
-       return 0 === bb.button || void 0 === bb.button
-     }
- 
-     function Fb(bb) {
-       return !!bb.shiftKey
-     }
- 
-     function wb(bb) {
-       return "touches" in bb || "touch" === bb.pointerType || "pen" === bb.pointerType
- ... (207 more removed lines; see GitHub link above)
+     async function jP(PP, JP) {
+       const RP = await async function(PP) {
+         let {
+           packId: JP,
+           sourceHash: RP
+         } = PP;
+         try {
+           const PP = await fetch(`${sP.clientSideServerUrls.s3Url}/${(0,AP.U)(JP,RP)}`, {
+             headers: {
+               Accept: "application/json"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L308-L426` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L41-L45) · [Before (L308-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L308-L426)

```diff
-           for (const Qb of null !== (hb = bb.tameInfo.dislikedFoods) && void 0 !== hb ? hb : []) {
-             var hb;
-             pb.push({
-               icon: Qb,
-               style: {
-                 fontSize: "1.5em"
-               }
-             })
-           }
-         }
-         pb.length > 0 ? (pb.shift(), pb.unshift(...(0, Hb.Ab)(Kb))) : pb = (0, Hb.Ab)(Kb)
-       }
-       return {
-         name: Jb,
-         desc: pb,
-         fontStyle: null !== (xb = zb.customAttributes) && void 0 !== xb && xb.author ? "italic" : "normal"
- ... (103 more removed lines; see GitHub link above)
+           if (!PP.ok) return console.error(`Failed to download shader pack ${JP} (${PP.status})`), null;
+           const fP = await PP.json();
+           return "object" !== typeof fP || null === fP ? (console.error(`Shader pack ${JP}'s source isn't an object`), null) : fP
+         } catch (fP) {
+           return console.error(`Failed to download shader pack ${JP}`, fP), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L428-L451` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L47-L51) · [Before (L428-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L428-L451)

```diff
-       }), [bb]), Lb
-     }
-   },
-   36778: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => mb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(2476),
-       rb = Qb(1569);
- 
-     function fb(bb) {
-       const Lb = Math.floor(bb / 3600),
-         Qb = Math.floor(bb % 3600 / 60),
- ... (8 more removed lines; see GitHub link above)
+       }(PP);
+       if (null === RP) return {
+         kind: "failed",
+         reason: "download"
+       };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L453-L489` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L53-L54) · [Before (L453-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L453-L489)

```diff
-         recording: Qb,
-         clipping: Yb,
-         seconds: Vb
-       } = (0, Sb.g)("replayRecorder");
-       return Qb || Yb ? (0, rb.jsxs)("div", {
-         className: Hb()("RecordingIndicator", {
-           RecordingIndicatorClipping: !Qb
-         }, Lb),
-         "data-camera-keeper": "",
-         children: [(0, rb.jsx)("span", {
-           className: "RecordingIndicatorDot"
-         }), (0, rb.jsx)("span", {
-           className: "RecordingIndicatorLabel",
-           children: Qb ? "REC" : "CLIP"
-         }), Qb && (0, rb.jsx)("span", {
-           className: "RecordingIndicatorTime",
- ... (21 more removed lines; see GitHub link above)
+         apiVersion: SP,
+         keepCircleShadows: lP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L491-L501` → after: `L56-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L56-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L56-L81) · [Before (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L491-L501)

```diff
-       const mb = Vb()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === fb,
-         SeasonPassTierNodeLarge: "large" === fb,
-         SeasonPassTierNodeReached: "reached" === Qb,
-         SeasonPassTierNodeEarning: "earning" === Qb
-       });
-       if ("earning" !== Qb || "large" === fb) return (0, Hb.jsx)("span", {
-         className: mb,
-         children: (0, Hb.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: Lb
+       if (!(0, GP.h)(SP)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const gP = (0, fP.u)(RP.files);
+       if ("string" === typeof gP) return console.error(`A listed shader pack breaks the pack rules: ${gP}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const jP = await (0, IP.f)(JP, gP, !1);
+       if (!1 === (null === jP || void 0 === jP ? void 0 : jP.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const vP = {
+         manifest: (0, AP.o)(PP, {
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L503-L583` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L83) · [Before (L503-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L503-L583)

```diff
-       });
-       const Ab = Math.max(0, Math.min(1, Yb));
-       return (0, Hb.jsxs)("span", {
-         className: mb,
-         role: "progressbar",
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(100 * Ab),
-         children: [(0, Hb.jsxs)("svg", {
-           className: "SeasonPassTierNodeRing",
-           viewBox: "0 0 56 56",
-           "aria-hidden": "true",
-           children: [(0, Hb.jsx)("circle", {
-             className: "SeasonPassTierNodeRingEdge",
-             cx: "28",
-             cy: "28",
- ... (65 more removed lines; see GitHub link above)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L586` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L86) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L586)

```diff
-   36949: (bb, Lb, Qb) => {
+   57175: (PP, JP, RP) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L588` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L88) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L588)

```diff
-       e: () => Vb
+       followListingUpdates: () => yP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L590-L602` → after: `L90-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L90-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L90-L104) · [Before (L590-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L590-L602)

```diff
-     var Yb = Qb(73);
- 
-     function Vb(bb, Lb) {
-       (0, Yb.useLayoutEffect)((() => {
-         let Lb, Qb;
-         const Yb = requestAnimationFrame((() => {
-           Qb = setTimeout((() => {
-             Qb = void 0;
-             const Yb = bb();
-             Lb = "function" === typeof Yb ? Yb : void 0
-           }), 0)
-         }));
-         return () => {
+     var AP = RP(151),
+       fP = RP(16),
+       sP = RP(1843),
+       SP = RP(1364),
+       GP = RP(8718),
+       lP = RP(5002),
+       wP = RP(4997),
+       IP = RP(45042),
+       gP = RP(8754),
+       jP = RP(5023);
+     const vP = ["apiVersion", "invalid", "errors"];
+     async function yP(PP, JP) {
+       const RP = await SP.userContextManager.getCurrentUserContext(),
+         yP = await sP.e.getShaderPackVersions(RP, [JP.packId]),
+         zP = function(PP, JP, RP) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L604` → after: `L106-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L106-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L106-L178) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L604)

```diff
-           cancelAnimationFrame(Yb), clearTimeout(Qb), null === (bb = Lb) || void 0 === bb || bb()
+           if (void 0 === RP || "unlisted" === RP.status) return {
+             kind: "none"
+           };
+           if ("banned" === RP.status) return {
+             kind: "remove"
+           };
+           if (!(0, lP.h)(RP.apiVersion)) return {
+             kind: "none"
+           };
+           const {
+             sourceHash: fP,
+             name: sP,
+             ownerName: SP,
+             description: GP
+           } = RP;
+           return fP !== JP.sourceHash && fP !== JP.rejectedSourceHash ? {
+ ... (57 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L606-L621` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L180-L181) · [Before (L606-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L606-L621)

```diff
-       }), Lb)
-     }
-   },
-   8595: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(40);
- 
-     function Hb(bb, Lb) {
-       var Qb;
-       const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
-       return [Hb, Lb => {
-         Vb.j.setItem(bb, Lb), Sb(Lb)
-       }]
+       }(PP, JP, zP, xP);
+       return void 0 === LP || (await (0, gP.replaceShaderPack)(PP, LP, xP) ? (null !== LP && LP.files === PP.files || (0, wP.d)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, jP.c)( … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L624` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L184) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L624)

```diff
-   36845: (bb, Lb, Qb) => {
+   8653: (PP, JP, RP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L627-L649` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L196-L197) · [Before (L627-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L627-L649)

```diff
-       e: () => Fb
-     });
-     var Yb = Qb(10957),
-       Vb = Qb(30),
-       Hb = Qb(1804),
-       Sb = Qb(36826),
-       rb = Qb(36835);
-     const fb = "bedwarsShopKey";
-     let mb = null;
- 
-     function Ab(bb, Lb) {
-       const Qb = (0, rb.t)(bb, (bb => (0, Sb.c)(Lb, bb, (0, Yb.d)(bb, null))));
-       JSON.stringify(Qb) !== JSON.stringify(mb) && (mb = Qb, Vb.i.YF(fb, Qb, !0))
-     }
- 
-     function Fb() {
- ... (7 more removed lines; see GitHub link above)
+       d: () => xP,
+       f: () => pP,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L651-L654` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L199-L201) · [Before (L651-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L651-L654)

```diff
-       i: () => Xb,
-       l: () => mb,
-       n: () => rb,
-       r: () => Gb,
+       k: () => ZP,
+       o: () => yP,
+       p: () => TP,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L656-L657` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L203-L204) · [Before (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L656-L657)

```diff
-       u: () => wb,
-       v: () => Fb
+       v: () => fP,
+       x: () => DP
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L659-L660` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L206) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L659-L660)

```diff
-     var Yb = Qb(36843),
-       Vb = Qb(36826);
+     const AP = ["forest", "desert", "water", "night", "cave"];
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L662-L663` → after: `L208-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L208-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L208-L219) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L662-L663)

```diff
-         columns: 6,
-         maxRows: 3
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L665-L697` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L221-L224) · [Before (L665-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L665-L697)

```diff
-       Sb = {
-         columns: 4,
-         maxRows: 4
-       };
- 
-     function rb(bb) {
-       return Object.keys(bb).some((Lb => !!bb[Lb].bedwars))
-     }
- 
-     function fb(bb) {
-       const Lb = [],
-         Qb = [];
-       for (const Yb of (0, Vb.j)(bb)) {
-         const Vb = bb[Yb].bedwars;
-         Vb ? Lb.push({
-           categoryKey: Yb,
- ... (17 more removed lines; see GitHub link above)
+       sP = ["popular", "updated", "newest"],
+       SP = 3,
+       GP = 32,
+       lP = 300;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L700-L713` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L227) · [Before (L700-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L700-L713)

```diff
-       var Qb, Yb;
-       return null !== (Qb = null === (Yb = fb(bb).find((bb => bb.tab === Lb))) || void 0 === Yb ? void 0 : Yb.categoryKey) && void 0 !== Qb ? Qb : null
-     }
- 
-     function Fb(bb, Lb) {
-       const Qb = bb.bedwars;
-       return null !== Qb && void 0 !== Qb && Qb.lost ? "lost" : !1 === bb.canBuy || null !== Qb && void 0 !== Qb && Qb.tiers && Qb.tiers.owned >= Qb.tiers.total ? "done" : Lb ? "buy" : "short"
-     }
- 
-     function wb(bb) {
-       return (0, Vb.j)(bb).filter((Lb => {
-         var Qb;
-         return !(null !== (Qb = bb[Lb].bedwars) && void 0 !== Qb && Qb.board)
-       }))
+       return PP.slice(0, JP).replace(/[\uD800-\uDBFF]$/, "")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L717-L748` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L234-L236) · [Before (L717-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L717-L748)

```diff
-       const Lb = [];
-       for (const Vb of Yb.h)
-         for (const Yb in bb) {
-           var Qb;
-           (null === (Qb = bb[Yb].bedwars) || void 0 === Qb ? void 0 : Qb.board) === Vb && Lb.push({
-             stat: Vb,
-             itemKey: Yb
-           })
-         }
-       return Lb
-     }
- 
-     function Gb(bb, Lb) {
-       let {
-         columns: Qb
-       } = Lb, Yb = 1;
- ... (16 more removed lines; see GitHub link above)
+       const JP = PP,
+         RP = null === JP || void 0 === JP ? void 0 : JP.files;
+       return "number" === typeof(null === JP || void 0 === JP ? void 0 : JP.apiVersion) && "string" === typeof JP.name && (null === JP.author || "string" === typeof JP.author) && (void 0 === JP.keepCircleShadows || "boolean" === typeof JP.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L757-L944` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L241-L245) · [Before (L757-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L757-L944)

```diff
-         opens: Qb && Ab(bb, Qb),
-         goldDot: Tb(bb, Lb)
-       }
-     }
-   },
-   36691: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Vb,
-       d: () => Yb
-     });
-     const Yb = "image/jpeg",
-       Vb = "jpg"
-   },
-   36700: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => fb,
- ... (172 more removed lines; see GitHub link above)
+         apiVersion: JP.apiVersion,
+         name: PP.name,
+         author: PP.ownerName,
+         description: PP.description || null,
+         keepCircleShadows: !0 === JP.keepCircleShadows
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L947-L965` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L248-L249) · [Before (L947-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L947-L965)

```diff
-   },
-   36826: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => rb,
-       c: () => Hb,
-       e: () => Vb,
-       f: () => fb,
-       j: () => Sb
-     });
-     var Yb = Qb(745);
- 
-     function Vb(bb, Lb) {
-       return !(0, Yb.I)(Lb) && !(0, Yb.I)(bb) && Lb in bb
-     }
- 
-     function Hb(bb, Lb, Qb) {
- ... (3 more removed lines; see GitHub link above)
+     const zP = "Bloxdhub",
+       pP = "https://bloxdhub.com/shaders";
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L968-L972` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L252) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L968-L972)

```diff
-       return bb ? Object.keys(bb).sort(((Lb, Qb) => {
-         var Yb, Vb, Hb, Sb;
-         const rb = (null !== (Yb = null === (Vb = bb[Qb]) || void 0 === Vb ? void 0 : Vb.sortPriority) && void 0 !== Yb ? Yb : 0) - (null !== (Hb = null === (Sb = bb[Lb]) || void 0 === Sb ? void 0 : Sb.sortPriority) && void 0 !== Hb ? Hb : 0);
-         return 0 !== rb ? rb : Lb.localeCompare(Qb)
-       })) : []
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(PP)}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L974-L1073` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L254-L255) · [Before (L974-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L974-L1073)

```diff
-     const rb = 3e3,
-       fb = "openShopOnCategory"
-   },
-   36893: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Hb
-     });
-     const Yb = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Vb = {
-         ...Yb,
-         radius: 33,
- ... (84 more removed lines; see GitHub link above)
+     const LP = "Screenshot generation failed.",
+       HP = "Its screenshots couldn't be generated:";
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1077-L1080` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L259) · [Before (L1077-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L1077-L1080)

```diff
-       return {
-         ...Vb.c.store,
-         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
-       }
+       return PP === LP || null !== (JP = null === PP || void 0 === PP ? void 0 : PP.startsWith(HP)) && void 0 !== JP && JP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1084-L1086` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L263) · [Before (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L1084-L1086)

```diff
-       bb instanceof Promise ? bb.then(Lb).catch((bb => {
-         console.error("Couldn't open the preview", bb)
-       })) : Lb(bb)
+       return `shaderPacks/${PP}/${JP}.json`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1252-L1253` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L266-L267) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L1252-L1253)

```diff
-     function Vb() {
-       Yb = performance.now()
+     function DP(PP, JP, RP, AP) {
+       return null === JP.renderId ? TP(PP, JP.baselineVersion, RP, AP) : `${PP}/${function(PP,JP,RP,AP){return`shaderPacks/${PP}/${JP}/${RP}-${AP}.webp`}(JP.packId,JP.renderId,RP,AP)}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L1256-L1257` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/160.js#L270-L271) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/160.js#L1256-L1257)

```diff
-     function Hb() {
-       return Yb
+     function TP(PP, JP, RP, AP) {
+       return `${PP}/${function(PP,JP,RP){return`shaderPacks/baseline/${PP}/${JP}-${RP}.webp`}(JP,RP,AP)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 162, 167];
+ export const ids = [161, 241, 242];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L11)

```diff
-   8678: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       SHADER_PACK_PRESETS: () => rb,
-       isShaderPackPreset: () => fb,
-       loadShaderPackPreset: () => mb,
-       toStoredPreset: () => Ab,
-       turnOffFailedPreset: () => wb,
-       withCurrentPreset: () => Fb
+   37100: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => sP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L13-L27` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L8-L9) · [Before (L13-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L13-L27)

```diff
-     var Yb = Qb(8628),
-       Vb = Qb(8682),
-       Hb = Qb(4886),
-       Sb = Qb(1080);
-     const rb = ["low", "high", "ultra"];
- 
-     function fb(bb) {
-       return rb.includes(bb)
-     }
-     async function mb(bb) {
-       const {
-         PRESET_SOURCES: Lb
-       } = await Qb.e(235).then((() => Qb(36553)));
-       return (0, Yb.g)(Lb[bb])
-     }
+     var AP = RP(457),
+       fP = RP(37107);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L30-L32` → after: `L12-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L12-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L12-L25) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L30-L32)

```diff
-       return {
-         ...(0, Vb.toStoredShaderPack)(bb, Lb),
-         preset: Qb
+       const sP = Object.entries(JP).sort(((PP, JP) => JP[1] - PP[1])),
+         SP = (0, AP.Eb)(PP);
+       SP.push(PP ? "\n\n" : "\n");
+       for (const [fP, yP] of sP) {
+         var GP, lP, wP;
+         const PP = null !== (GP = null === RP || void 0 === RP || null === (lP = RP[fP]) || void 0 === lP ? void 0 : lP.icon) && void 0 !== GP ? GP : `${fP} Enchantment`;
+         SP.push({
+           icon: PP,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), SP.push({
+           str: `${fP} ${null!==(wP=(0,AP.W)(yP))&&void 0!==wP?wP:yP}\n`
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L35` → after: `L53-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L53-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L53-L72) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L35)

```diff
-     async function Fb(bb, Lb) {
+   },
+   37110: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       f: () => LP,
+       i: () => pP,
+       k: () => lP,
+       o: () => xP,
+       p: () => IP,
+       r: () => jP,
+       s: () => zP,
+       u: () => gP
+     });
+     var AP = RP(445),
+       fP = RP(766),
+       sP = RP(457),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L37-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L74-L79) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L37-L46)

```diff
-       if (!fb(bb.preset)) return bb;
-       let Yb;
-       try {
-         Yb = Ab(await mb(bb.preset), null, bb.preset)
-       } catch (Fb) {
-         return console.error(`Failed to load shader pack preset ${bb.preset}`, Fb), bb
-       }
-       const Hb = null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.failedInGame,
-         rb = void 0 !== Hb && (!0 === Hb || Hb.clientBuild !== (0, Sb.d)());
-       return Xb(bb, Yb) && !rb ? bb : await (0, Vb.replaceShaderPack)(bb, Yb, Lb) ? Yb : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), bb)
+       let {
+         player: AP,
+         chestOrCreative: fP
+       } = PP;
+       var sP;
+       return JP < AP.length ? null !== (sP = AP[JP]) && void 0 !== sP ? sP : null : null !== (RP = fP[JP - AP.length]) && void 0 !== RP ? RP : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L48` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L81-L82) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L48)

```diff
-     async function wb(bb) {
+ 
+     function wP(PP) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L50-L60` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L84) · [Before (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L50-L60)

```diff
-       const Qb = await (0, Hb.f)(!0);
-       fb(bb.preset) && (null === Qb || void 0 === Qb ? void 0 : Qb.preset) === bb.preset && !0 === (null === (Lb = Qb.validation) || void 0 === Lb ? void 0 : Lb.ok) && Xb(Qb, bb) && await (0, Vb.replaceShaderPack)(Qb, {
-         ...Qb,
-         validation: {
-           ...Qb.validation,
-           ok: !1,
-           failedInGame: {
-             clientBuild: (0, Sb.d)()
-           }
-         }
-       }, null)
+       return null !== (JP = PP.amount) && void 0 !== JP ? JP : 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L63-L65` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L87-L88) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L63-L65)

```diff
-     function Xb(bb, Lb) {
-       const Qb = Object.keys(bb.files);
-       return JSON.stringify(bb.manifest) === JSON.stringify(Lb.manifest) && Qb.length === Object.keys(Lb.files).length && Qb.every((Qb => Object.hasOwn(Lb.files, Qb) && bb.files[Qb] === Lb.files[Qb]))
+     function IP(PP) {
+       return 0 === PP.button || void 0 === PP.button
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L67-L97` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L90-L92) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L67-L97)

```diff
-   },
-   8628: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => mb,
-       g: () => Ab
-     });
-     var Yb = Qb(4877),
-       Vb = Qb(4869),
-       Hb = Qb(5238);
-     const Sb = 33554432,
-       rb = 1024,
-       fb = 65536;
-     async function mb(bb) {
-       const Lb = (0, Hb.r)(bb);
-       if (Lb) {
-         if (Lb.size > Sb) throw new Hb.e("shaderPack:loadZipTooBig", {
- ... (15 more removed lines; see GitHub link above)
+ 
+     function gP(PP) {
+       return !!PP.shiftKey
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L99-L106` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L94-L96) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L99-L106)

```diff
-     async function Ab(bb) {
-       return Fb(Object.keys(bb).map((Lb => {
-         const Qb = (new TextEncoder).encode(bb[Lb]);
-         return {
-           path: Lb,
-           read: async bb => Qb.byteLength > bb ? null : Qb
-         }
-       })))
+ 
+     function jP(PP) {
+       return "touches" in PP || "touch" === PP.pointerType || "pen" === PP.pointerType
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L108-L125` → after: `L98-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L98-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L98-L138) · [Before (L108-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L108-L125)

```diff
-     async function Fb(bb) {
-       const Lb = function(bb) {
-           const Lb = bb.length > 0 ? bb[0].path.indexOf("/") : -1;
-           if (-1 === Lb) return bb;
-           const Qb = bb[0].path.slice(0, Lb + 1);
-           if (!bb.every((bb => bb.path.startsWith(Qb)))) return bb;
-           return bb.map((bb => ({
-             ...bb,
-             path: bb.path.slice(Qb.length)
-           })))
-         }(bb.filter((bb => !(0, Hb.h)(bb.path)))),
-         Qb = Lb.filter((bb => "pack.json" === bb.path.toLowerCase()));
-       if (0 === Qb.length) throw new Hb.e("shaderPack:loadNoManifest");
-       if (Qb.length > 1) throw new Hb.e("shaderPack:loadDuplicateManifest");
-       const Sb = Qb[0],
-         rb = await Sb.read(fb);
- ... (2 more removed lines; see GitHub link above)
+     const vP = new Set,
+       yP = 50;
+ 
+     function zP(PP, JP) {
+       var RP;
+       const AP = null === (RP = PP[JP]) || void 0 === RP ? void 0 : RP.displayName;
+       return (0, fP.J)(AP) ? "string" !== typeof JP ? "" : (!vP.has(JP) && vP.size < yP && (vP.add(JP), console.warn(`No item called "${JP}", so its hover shows the name as given`)), JP) : AP
+     }
+ 
+     function pP(PP, JP, RP) {
+       var lP, wP, IP, gP, jP, vP, yP, pP, xP, LP, HP, ZP, nP, DP;
+       const TP = PP.attributes,
+         hP = null !== (lP = null === (wP = JP[PP.name]) || void 0 === wP ? void 0 : wP.rootName) && void 0 !== lP ? lP : PP.name,
+         aP = null !== (IP = null !== (gP = TP.customDisplayName) && void 0 !== gP ? gP : null === (jP = JP[PP.name]) || void 0 === jP ? void 0 : jP.displayName) && void 0 !== IP ? IP : zP(JP, hP);
+       let YP = aP;
+       const iP = null === (vP = TP.customAttributes) || void 0 === vP ? void 0 : vP.enchantmentTier;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L127-L136` → after: `L140-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L140-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L140-L196) · [Before (L127-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L127-L136)

```diff
-       const mb = function(bb) {
-           let Lb;
-           try {
-             Lb = JSON.parse(bb)
-           } catch (mb) {
-             throw new Hb.e("shaderPack:loadManifestNotJson", {
-               error: mb.message
-             }, {
-               cause: mb
-             })
+       else if (null !== (nP = TP.customAttributes) && void 0 !== nP && nP.mobSettings) {
+         var OP, rP;
+         const PP = TP.customAttributes.mobSettings;
+         var XP, oP;
+         if (mP = [], (0, fP.J)(TP.customAttributes.health) || (mP.push({
+             str: "\n"
+           }), mP.push({
+             icon: "Health",
+             style: {
+               fontSize: "1.5em"
+             }
+           }), mP.push({
+             str: " "
+           }), mP.push({
+             str: TP.customAttributes.health.toString()
+           }), (0, fP.J)(PP.maxHealth) || (mP.push({
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L138-L147` → after: `L198-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L198-L216) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L138-L147)

```diff
-           if ("object" !== typeof Lb || null === Lb || Array.isArray(Lb)) throw new Hb.e("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: Qb,
-             name: Yb,
-             author: Sb,
-             description: rb,
-             keepCircleShadows: fb
-           } = Lb;
-           if (void 0 === Qb) throw new Hb.e("shaderPack:loadNoApiVersion", {
-             version: String(Vb.d)
+         }), mP.push({
+           str: " "
+         }), mP.push({
+           icon: null !== (XP = null === (oP = PP.tameInfo) || void 0 === oP ? void 0 : oP.saddleItemName) && void 0 !== XP ? XP : "Saddle",
+           style: {
+             fontSize: "1.5em"
+           }
+         });
+         if (mP.push({
+             str: "\n"
+           }), mP.push({
+             str: "\n"
+           }), PP.petInfo && null !== (OP = PP.tameInfo) && void 0 !== OP && OP.supportsFriendship) {
+           const JP = SP.e.getIconsFromFriendshipPoints(PP.petInfo.friendshipPoints);
+           for (const PP of JP) mP.push({
+             icon: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L149-L151` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L218-L219) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L149-L151)

```diff
-           if (!(0, Vb.h)(Qb)) throw new Hb.e("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(Qb),
-             version: String(Vb.d)
+           mP.push({
+             str: "\n"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L153-L162` → after: `L221-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L221-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L221-L295) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L153-L162)

```diff
-           if ("string" !== typeof Yb || "" === Yb.trim()) throw new Hb.e("shaderPack:loadNoName");
-           if (void 0 !== Sb && null !== Sb && "string" !== typeof Sb) throw new Hb.e("shaderPack:loadAuthorNotString");
-           if (void 0 !== rb && null !== rb && "string" !== typeof rb) throw new Hb.e("shaderPack:loadDescriptionNotString");
-           if (void 0 !== fb && "boolean" !== typeof fb) throw new Hb.e("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: Qb,
-             name: Yb,
-             author: "string" === typeof Sb ? Sb : null,
-             description: "string" === typeof rb && "" !== rb.trim() ? rb : null,
-             keepCircleShadows: !0 === fb
+           const RP = SP.e.getMobHungerLevel(PP.petInfo.lastFedAt);
+           for (const PP of SP.e.hungerLevelIcons[RP]) mP.push({
+             icon: PP,
+             style: {
+               fontSize: "1.5em"
+             }
+           });
+           mP.push({
+             str: " "
+           }), mP.push({
+             str: SP.e.hungerLevelTranslations[RP],
+             style: {
+               fontWeight: "bolder"
+             }
+           })
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L164-L184` → after: `L297-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L297-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L297-L318) · [Before (L164-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L164-L184)

```diff
-         }(wb(rb, Sb.path)),
-         Ab = Lb.filter((bb => bb.path.toLowerCase().endsWith(".wgsl"))).sort(((bb, Lb) => (0, Yb.j)(bb.path, Lb.path)));
-       if (0 === Ab.length) throw new Hb.e("shaderPack:loadNoWgsl");
-       if (Ab.length > Yb.b) throw new Hb.e("shaderPack:loadTooManyWgsl", {
-         count: String(Yb.b)
-       });
-       const Fb = Ab.find(((bb, Lb) => Lb > 0 && bb.path === Ab[Lb - 1].path));
-       if (Fb) throw new Hb.e("shaderPack:loadDuplicatePath", {
-         path: Fb.path
-       });
-       const Xb = [];
-       let Gb = Yb.f;
-       for (const Vb of Ab) {
-         const bb = await Vb.read(Gb);
-         if (null === bb) throw new Hb.e("shaderPack:loadSourceTooBig", {
-           kilobytes: String(Yb.f / 1024)
- ... (5 more removed lines; see GitHub link above)
+           mP.push({
+             str: "\n"
+           }), mP.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: SP.e.feedTextColours[SP.e.MobFoodType.Disliked]
+             }
+           }), mP.push({
+             str: " "
+           });
+           for (const RP of null !== (kP = PP.tameInfo.dislikedFoods) && void 0 !== kP ? kP : []) {
+             var kP;
+             mP.push({
+               icon: RP,
+               style: {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L187-L188` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L321-L323) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L187-L188)

```diff
-         manifest: mb,
-         files: Xb
+         name: YP,
+         desc: mP,
+         fontStyle: null !== (DP = TP.customAttributes) && void 0 !== DP && DP.author ? "italic" : "normal"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L192-L202` → after: `L327-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L327-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L327-L337) · [Before (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L192-L202)

```diff
-     function wb(bb, Lb) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(bb)
-       } catch (Qb) {
-         throw new Hb.e("shaderPack:loadNotUtf8", {
-           path: Lb
-         }, {
-           cause: Qb
-         })
+     function xP(PP, JP, RP, AP) {
+       const fP = lP(PP, RP),
+         sP = lP(PP, AP);
+       if (!fP) return !1;
+       const SP = JP[fP.name].armourReduction,
+         GP = JP[sP.name].armourReduction;
+       if (GP === SP) {
+         var wP, IP, gP, jP;
+         const PP = null !== (wP = null === (IP = fP.attributes.customAttributes) || void 0 === IP ? void 0 : IP.enchantmentTier) && void 0 !== wP ? wP : "Tier 0",
+           JP = null !== (gP = null === (jP = sP.attributes.customAttributes) || void 0 === jP ? void 0 : jP.enchantmentTier) && void 0 !== gP ? gP : "Tier 0";
+         return parseInt(PP.replace("Tier ", "")) >= parseInt(JP.replace("Tier ", ""))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L236` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L342-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L342-L348) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L236)

```diff
-     function wb(bb, Lb, Qb) {
+     function LP(PP) {
+       let JP;
+       if ("number" === typeof PP) {
+         const RP = document.querySelector(`[data-inven-idx="${PP}"]`);
+         if (!RP) return null;
+         JP = RP.getBoundingClientRect()
+       } else JP = PP.getBoundingClientRect();
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L238-L243` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L350-L351) · [Before (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L238-L243)

```diff
-         manifest: bb.manifest,
-         files: (0, Yb.p)(bb.files),
-         validation: Lb,
-         ...Qb && {
-           listing: Qb
-         }
+         x: JP.left + JP.width / 2,
+         y: JP.top + JP.height / 2
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L248-L251` → after: `L372-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L372-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L372-L405) · [Before (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L248-L251)

```diff
-       return Object.keys(bb.files).map((Lb => ({
-         path: Lb,
-         source: bb.files[Lb]
-       })))
+       let {
+         show: JP,
+         onClose: RP
+       } = PP;
+       const {
+         requestedGameNameWithVariation: AP,
+         lobbyName: fP,
+         shownLobbyName: sP
+       } = (0, wP.l)("connectedGame"), jP = (0, GP.d)(AP, fP, !1);
+       return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(SP.e, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: JP,
+         close: RP,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+         globallyUniqueKey: "InviteLinkBox",
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L255-L257` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L408-L413) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L255-L257)

```diff
-     function Tb(bb) {
-       const Lb = Gb.then(bb);
-       return Gb = Lb.catch((() => {})), Lb
+     function vP() {
+       var PP;
+       const JP = null !== (PP = yP(lP.featureFlags.canUseInviteLinks)) && void 0 !== PP ? PP : "Loading Link...";
+       return lP.featureFlags.canUseInviteLinks && (0, gP.jsx)(fP.b, {
+         text: JP
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L260-L264` → after: `L416-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L416-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L416-L428) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L260-L264)

```diff
-     function kb(bb, Lb) {
-       return Tb((async () => {
-         const Qb = await zb(bb, Lb);
-         return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
-       }))
+     function yP(PP) {
+       const [JP, RP] = (0, AP.useState)(null);
+       return (0, AP.useEffect)((() => {
+         if (!PP) return;
+         let JP = !0;
+         return (0, sP.n)().then((PP => {
+           JP && RP(PP)
+         })).catch((PP => {
+           console.error("Failed to get invite link:", PP)
+         })), () => {
+           JP = !1
+         }
+       }), [PP]), JP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L267-L271` → after: `L441-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L441-L446) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L267-L271)

```diff
-     function ib(bb, Lb) {
-       return Tb((async () => {
-         const Qb = await (0, fb.f)(!0);
-         return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
-       }))
+     function lP(PP) {
+       const JP = Math.floor(PP / 3600),
+         RP = Math.floor(PP % 3600 / 60),
+         AP = Math.floor(PP % 60),
+         fP = `${RP.toString().padStart(2,"0")}:${AP.toString().padStart(2,"0")}`;
+       return JP > 0 ? `${JP}:${fP}` : fP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L275-L283` → after: `L482-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L482-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L482-L539) · [Before (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L275-L283)

```diff
-       return Tb((async () => {
-         var Lb;
-         const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
-         return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
-       }))
-     }
-     async function lb() {
-       var bb;
-       return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
+       let {
+         tier: JP,
+         state: RP,
+         progress: AP,
+         size: lP = "large"
+       } = PP;
+       const wP = fP()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === lP,
+         SeasonPassTierNodeLarge: "large" === lP,
+         SeasonPassTierNodeReached: "reached" === RP,
+         SeasonPassTierNodeEarning: "earning" === RP
+       });
+       if ("earning" !== RP || "large" === lP) return (0, sP.jsx)("span", {
+         className: wP,
+         children: (0, sP.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L286-L289` → after: `L552-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L552-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L552-L580) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L286-L289)

```diff
-     function Nb() {
-       return Tb((async () => {
-         await Hb.f.removeItem(Ab)
-       }))
+     function lP(PP) {
+       let {
+         text: JP,
+         shareLabel: RP
+       } = PP;
+       const {
+         t: lP
+       } = (0, fP.A)(), [wP, IP] = (0, sP.k)(), gP = void 0 !== RP && (0, sP.d)();
+       return (0, GP.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, GP.jsx)("div", {
+           className: "CopyTextRowText",
+           children: JP
+         }), (0, GP.jsx)(SP.c, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L293` → after: `L590-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L590-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L590-L603) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L293)

```diff
-       return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
+       (0, AP.useLayoutEffect)((() => {
+         let JP, RP;
+         const AP = requestAnimationFrame((() => {
+           RP = setTimeout((() => {
+             RP = void 0;
+             const AP = PP();
+             JP = "function" === typeof AP ? AP : void 0
+           }), 0)
+         }));
+         return () => {
+           var PP;
+           cancelAnimationFrame(AP), clearTimeout(RP), null === (PP = JP) || void 0 === PP || PP()
+         }
+       }), JP)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L296-L301` → after: `L613-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L613-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L613-L618) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L296-L301)

```diff
-     function xb(bb, Lb, Qb) {
-       return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
-     }
-     async function zb(bb, Lb) {
-       const Qb = await Hb.f.setItem(fb.c, bb);
-       return Qb && Ib(bb, Lb), Qb
+     function sP(PP, JP) {
+       var RP;
+       const [sP, SP] = (0, AP.useState)(null !== (RP = fP.h.getItem(PP)) && void 0 !== RP ? RP : JP);
+       return [sP, JP => {
+         fP.h.setItem(PP, JP), SP(JP)
+       }]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L303-L304` → after: `L620-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L620-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L620-L636) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L303-L304)

```diff
-     async function Pb() {
-       await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
+   },
+   37152: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => IP,
+       c: () => gP
+     });
+     var AP = RP(11119),
+       fP = RP(23),
+       sP = RP(1781),
+       SP = RP(37118),
+       GP = RP(37138);
+     const lP = "bedwarsShopKey";
+     let wP = null;
+ 
+     function IP(PP, JP) {
+       const RP = (0, GP.v)(PP, (PP => (0, SP.e)(JP, PP, (0, AP.b)(PP, null))));
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L308` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L640) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L308)

```diff
-       return Tb(Pb)
+       return (0, sP.l)(lP, wP)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L311-L312` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L667-L668) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L311-L312)

```diff
-     function Jb(bb, Lb) {
-       return "active" === eb(bb, Lb).kind
+     function GP(PP) {
+       return Object.keys(PP).some((JP => !!PP[JP].bedwars))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L315-L341` → after: `L671-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L671-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L671-L682) · [Before (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L315-L341)

```diff
-     function eb(bb, Lb) {
-       var Qb;
-       if (null === bb) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (Kb(bb)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === Lb) return {
-         kind: "none",
- ... (11 more removed lines; see GitHub link above)
+     function lP(PP) {
+       const JP = [],
+         RP = [];
+       for (const AP of (0, fP.l)(PP)) {
+         const fP = PP[AP].bedwars;
+         fP ? JP.push({
+           categoryKey: AP,
+           tab: fP.tab
+         }) : RP.push({
+           categoryKey: AP,
+           tab: null
+         })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L346` → after: `L688-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L688-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L688-L693) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L346)

```diff
-       return !(0, Vb.h)(bb.manifest.apiVersion)
+       return lP(PP).map((PP => {
+         let {
+           categoryKey: JP
+         } = PP;
+         return JP
+       }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L349-L350` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L696-L698) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L349-L350)

```diff
-     function pb(bb) {
-       return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
+     function IP(PP, JP) {
+       var RP, AP;
+       return null !== (RP = null === (AP = lP(PP).find((PP => PP.tab === JP))) || void 0 === AP ? void 0 : AP.categoryKey) && void 0 !== RP ? RP : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L354-L355` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L702-L703) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L354-L355)

```diff
-       var Qb;
-       return (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.headerVersion) !== pb(Lb)
+       const RP = PP.bedwars;
+       return null !== RP && void 0 !== RP && RP.lost ? "lost" : !1 === PP.canBuy || null !== RP && void 0 !== RP && RP.tiers && RP.tiers.owned >= RP.tiers.total ? "done" : JP ? "buy" : "short"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L359-L360` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L707-L709) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L359-L360)

```diff
-       return Tb((async () => {
-         Ib(await (0, fb.f)(!0), bb)
+       return (0, fP.l)(PP).filter((JP => {
+         var RP;
+         return !(null !== (RP = PP[JP].bedwars) && void 0 !== RP && RP.board)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L364-L367` → after: `L713-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L713-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L713-L745) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L364-L367)

```diff
-     function jb() {
-       return Tb((async () => {
-         Hb.j.removeItem(Sb.e)
-       }))
+     function vP(PP) {
+       const JP = [];
+       for (const fP of AP.f)
+         for (const AP in PP) {
+           var RP;
+           (null === (RP = PP[AP].bedwars) || void 0 === RP ? void 0 : RP.board) === fP && JP.push({
+             stat: fP,
+             itemKey: AP
+           })
+         }
+       return JP
+     }
+ 
+     function yP(PP, JP) {
+       let {
+         columns: RP
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L371` → after: `L749-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L749-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L749-L756) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L371)

```diff
-       null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
+       if (!GP(PP)) return null;
+       const RP = function(PP) {
+         return null !== IP(PP, "quickBuy") ? "quickBuy" : null !== IP(PP, "upgrades") ? "upgrades" : null
+       }(PP);
+       return {
+         opens: RP && IP(PP, RP),
+         goldDot: zP(PP, JP)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L374` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L759) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L374)

```diff
-   8671: (bb, Lb, Qb) => {
+   36987: (PP, JP, RP) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L377-L378` → after: `L762-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L762-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L762-L771) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L377-L378)

```diff
-       e: () => Xb,
-       g: () => Fb
+       f: () => AP
+     });
+     const AP = "image/jpeg",
+       fP = "jpg"
+   },
+   36992: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => lP,
+       f: () => wP,
+       h: () => IP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L380-L386` → after: `L773-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L773-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L773-L777) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L380-L386)

```diff
-     var Yb = Qb(8678),
-       Vb = Qb(8682),
-       Hb = Qb(4895),
-       Sb = Qb(5125),
-       rb = Qb(789);
-     const fb = 100,
-       mb = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var AP = RP(2084),
+       fP = RP(5370),
+       sP = RP(115),
+       SP = RP(2179),
+       GP = RP(36987);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L388-L399` → after: `L779-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L779-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L779-L791) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L388-L399)

```diff
-     function Ab(bb) {
-       var Lb;
-       const Qb = null !== (Lb = bb.warnings) && void 0 !== Lb ? Lb : [],
-         Yb = bb.errors.length > 0 && 0 === bb.moreErrors && bb.errors.every((bb => null !== bb.file && mb.some((Lb => bb.message.includes(Lb))) && Qb.some((Lb => Lb.file === bb.file && Lb.line === bb.line))));
-       return Yb ? {
-         forWarnings: Yb,
-         errors: Qb,
-         warnings: []
-       } : {
-         forWarnings: Yb,
-         errors: bb.errors,
-         warnings: Qb
+     function lP() {
+       return !(0, sP.isMobileApp)() || AP.appBridge.supports("photos")
+     }
+     async function wP(PP) {
+       var JP, RP;
+       if ((0, sP.isMobileApp)()) {
+         const {
+           saved: JP
+         } = await AP.appBridge.request("photos.save", {
+           data: await (0, fP.f)(PP),
+           mimeType: GP.f
+         });
+         return JP ? "saved" : "denied"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L402-L405` → after: `L797-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L797-L806) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L402-L405)

```diff
- 
-     function Fb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gb();
-       return wb(bb, bb.f4(Lb, (0, Hb.shaderPackTextures)()), Qb, Yb)
+     async function IP(PP) {
+       try {
+         return await navigator.share({
+           files: [PP]
+         }), "shared"
+       } catch (JP) {
+         if (JP instanceof DOMException && "AbortError" === JP.name) return "NR";
+         if (JP instanceof DOMException && "NotAllowedError" === JP.name) return "needsTap";
+         throw JP
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L407-L429` → after: `L808-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L808-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L808-L822) · [Before (L407-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L407-L429)

```diff
-     async function wb(bb, Lb, Qb, Yb) {
-       if (Lb.errors.length > 0) return Tb(bb, Lb.errors, Lb);
-       const Vb = await async function(bb) {
-         try {
-           return bb ? await (0, rb.B)(bb) : null
-         } catch (Lb) {
-           return console.error("Couldn't get a WebGPU adapter to validate the shader pack.", Lb), null
-         }
-       }(Yb);
-       if (!Vb) return null;
-       if (Qb && "blink" === (0, Sb.b)()) return Tb(bb, [], Lb);
-       const Hb = await async function(bb) {
-         try {
-           return await bb.requestDevice()
-         } catch (Lb) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Lb), null
- ... (7 more removed lines; see GitHub link above)
+   },
+   36978: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => yP,
+       e: () => zP,
+       g: () => pP,
+       h: () => xP
+     });
+     var AP = RP(16),
+       fP = RP(36940),
+       sP = RP(1993),
+       SP = RP(36983);
+     const GP = 64,
+       lP = 8;
+     async function wP(PP) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L431-L446` → after: `L824-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L824-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L824-L833) · [Before (L431-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L431-L446)

```diff
-         const Qb = await Promise.all(Lb.validationModules.map((Lb => async function(bb, Lb, Qb) {
-           Lb.pushErrorScope("validation");
-           const Yb = Lb.createShaderModule({
-               code: Qb.code
-             }),
-             Vb = Lb.popErrorScope(),
-             {
-               messages: Hb
-             } = await Yb.getCompilationInfo(),
-             Sb = Hb.filter((bb => "error" === bb.type)).map((Lb => bb.mapValidationMessage(Qb, Lb))),
-             rb = await Vb;
-           rb && 0 === Sb.length && Sb.push({
-             file: null,
-             line: 0,
-             message: rb.message,
-             variants: [Qb.key]
+         const JP = await createImageBitmap(PP, {
+           resizeWidth: GP,
+           resizeHeight: GP,
+           resizeQuality: "high"
+         });
+         try {
+           const PP = document.createElement("canvas");
+           PP.width = GP, PP.height = GP;
+           const RP = PP.getContext("2d", {
+             willReadFrequently: !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L448-L450` → after: `L835-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L835-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L835-L843) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L448-L450)

```diff
-           return Sb
-         }(bb, Hb, Lb))));
-         return fb ? null : Tb(bb, bb.srb(Qb.flat()), Lb)
+           return RP.drawImage(JP, 0, 0, GP, GP),
+             function(PP) {
+               for (let JP = 0; JP < PP.length; JP += 4)
+                 if (PP[JP] > lP || PP[JP + 1] > lP || PP[JP + 2] > lP) return !1;
+               return !0
+             }(RP.getImageData(0, 0, GP, GP).data)
+         } finally {
+           JP.close()
+         }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L452-L454` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L845) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L452-L454)

```diff
-         return console.error("Couldn't validate the shader pack on WebGPU.", mb), null
-       } finally {
-         Hb.destroy()
+         return console.warn("Screenshot mode: couldn't check whether a photo is blank", JP), !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L457-L471` → after: `L848-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L848-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L848-L855) · [Before (L457-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L457-L471)

```diff
-     async function Xb(bb, Lb) {
-       var Qb, Sb;
-       let rb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Lb.f4((0, Vb.storedShaderPackFiles)(bb), (0, Hb.shaderPackTextures)());
-       if (!(0, Vb.shaderPackNeedsCheck)(bb, Lb) || (0, Vb.isOtherApiVersion)(bb) || null !== (Qb = bb.validation) && void 0 !== Qb && Qb.failedInGame) return bb;
-       const fb = await wb(Lb, rb(), (0, Yb.isShaderPackPreset)(bb.preset), Gb());
-       if (!fb) return bb;
-       const mb = !1 === (null === (Sb = bb.validation) || void 0 === Sb ? void 0 : Sb.ok) && !bb.validation.fromRecheck,
-         Ab = {
-           ...bb,
-           validation: mb ? fb : {
-             ...fb,
-             fromRecheck: !0
-           }
-         };
-       return await (0, Vb.replaceShaderPack)(bb, Ab, Lb) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ab
+     var IP = RP(36987);
+     const gP = 8294400,
+       jP = .92,
+       vP = 3;
+     class yP extends Error {
+       constructor(PP) {
+         super(`The photo came out blank ${PP} times`), this.name = "BlankPhotoError"
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L475-L476` → after: `L859-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L859-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L859-L956) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L475-L476)

```diff
-       var bb;
-       return null !== (bb = navigator.gpu) && void 0 !== bb ? bb : null
+       (0, sP.f)(), AP.e.set({
+         screenshotMode: !0
+       })
+     }
+ 
+     function pP() {
+       AP.e.set({
+         screenshotMode: !1
+       })
+     }
+     async function xP() {
+       const PP = performance.now(),
+         JP = await async function(PP, JP) {
+           let RP = 0;
+           for (; RP < vP;) {
+             let fP;
+ ... (82 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L481-L486` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/161.js#L1075-L1076) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/161.js#L481-L486)

```diff
-         headerVersion: (0, Vb.pageShaderPackValidationVersion)(bb),
-         ok: 0 === Lb.length,
-         errors: Lb.slice(0, fb),
-         moreErrors: Math.max(0, Lb.length - fb),
-         offInStrict: Qb.offInStrict,
-         warnings: Qb.warnings
+         ...fP.d.store,
+         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167];
+ export const ids = [162, 163, 168];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8678: (bb, Lb, Qb) => {
+   8749: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L13-L16` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L16) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L13-L16)

```diff
-     var Yb = Qb(8628),
-       Vb = Qb(8682),
-       Hb = Qb(4886),
-       Sb = Qb(1080);
+     var AP = RP(8709),
+       fP = RP(8754),
+       sP = RP(5023),
+       SP = RP(1077);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L25-L26` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L25-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L25-L26)

```diff
-       } = await Qb.e(235).then((() => Qb(36553)));
-       return (0, Yb.g)(Lb[bb])
+       } = await RP.e(236).then((() => RP(36858)));
+       return (0, AP.h)(JP[PP])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L42)

```diff
-         return console.error(`Failed to load shader pack preset ${bb.preset}`, Fb), bb
+         return console.error(`Failed to load shader pack preset ${PP.preset}`, gP), PP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L45-L46)

```diff
-         rb = void 0 !== Hb && (!0 === Hb || Hb.clientBuild !== (0, Sb.d)());
-       return Xb(bb, Yb) && !rb ? bb : await (0, Vb.replaceShaderPack)(bb, Yb, Lb) ? Yb : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), bb)
+         GP = void 0 !== sP && (!0 === sP || sP.clientBuild !== (0, SP.e)());
+       return vP(PP, AP) && !GP ? PP : await (0, fP.replaceShaderPack)(PP, AP, JP) ? AP : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), PP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L50)

```diff
-       const Qb = await (0, Hb.f)(!0);
+       const RP = await (0, sP.c)(!0);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L57)

```diff
-             clientBuild: (0, Sb.d)()
+             clientBuild: (0, SP.e)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L68)

```diff
-   8628: (bb, Lb, Qb) => {
+   8709: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L70-L71` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L70-L71) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L70-L71)

```diff
-       d: () => mb,
-       g: () => Ab
+       e: () => wP,
+       h: () => IP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L73-L75)

```diff
-     var Yb = Qb(4877),
-       Vb = Qb(4869),
-       Hb = Qb(5238);
+     var AP = RP(5006),
+       fP = RP(5002),
+       sP = RP(5329);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L93)

```diff
-         path: (0, Hb.k)(bb),
+         path: (0, sP.l)(PP),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L118)

```diff
-         }(bb.filter((bb => !(0, Hb.h)(bb.path)))),
+         }(PP.filter((PP => !(0, sP.f)(PP.path)))),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L147)

```diff
-             version: String(Vb.d)
+             version: String(fP.b)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/162.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/162.js#L151)

```diff
-             version: String(Vb.d)
+             version: String(fP.b)
```
