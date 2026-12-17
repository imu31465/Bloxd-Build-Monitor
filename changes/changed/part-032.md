# Changed — Bundle Modifications Report (Part 032 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `32 / 102` (**259** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (348 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 269. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2654-L2672` → after: `L4428-L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4428-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4428-L4443) · [Before (L2654-L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2654-L2672)

```diff
-       (0, Fw.useEffect)((() => {
-         (0, Mw.F)(QP)
-       }), [QP]);
-       const hP = "self" === FP,
-         EP = (0, wu.f)(Uw, Uw && hP && "board" === Qw.kind);
-       if (!Uw || !pw) return yw && Rw(!1), null;
-       const ZP = ew > Kw && Kw <= 700,
-         gP = !ZP && ew <= 420,
-         WP = "gift" === FP ? (0, RD.h)(Lw.recipient) : null,
-         nP = null !== Hw,
-         sP = "gift" === FP ? {
-           name: WP,
-           cosmetics: Lw.recipientCosmetics,
-           gift: !0
-         } : {
-           name: ow && jw.getPlayerName() || null,
- ... (3 more removed lines; see GitHub link above)
+       return (0, IM.jsxs)("div", {
+         className: "SmpStepper",
+         children: [EO(-1), (0, IM.jsx)(MM.b, {
+           className: "SmpStepperInput",
+           domRef: kO,
+           defaultValue: String(DO),
+           ariaLabel: uO,
+           type: "text",
+           blurOnEnter: !0,
+           onValueChange: OO => {
+             const DO = OO.replace(/[^\d]/g, "");
+             kO.current && DO !== OO && (kO.current.value = DO), "" !== DO && MO(gO(Number(DO)))
+           }
+         }), EO(1)]
+       })
+     }
```

#### 270. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2674-L2679` → after: `L4445-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4445-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4445-L4453) · [Before (L2674-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2674-L2679)

```diff
-       function aP(ww, Pw) {
-         (0, Jw.reportAnalyticsClick)({
-           id: "store.purchase_done",
-           value: `${Pw?"gift":"self"}:${ww}`
-         }), Pw && (Lw.recordGift(Pw.name, ww), AP(Pw))
-       }
+     function Au(OO) {
+       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, OO))) - 1))
+     }
+     var Ru = MO(38979),
+       ju = MO(706);
+     const eu = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
+     ju.v, wM.Tc.length;
+     new Map;
+     var yu = MO(6199);
```

#### 271. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2681-L2710` → after: `L4455-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4455-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4455-L4469) · [Before (L2681-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2681-L2710)

```diff
-       function AP(ww) {
-         (0, OD.i)({
-           name: ww.name,
-           cosmetics: ww.cosmetics
-         }), Ew(ju), zw((Pw => {
-           var Uw;
-           return {
-             name: ww.name,
-             seq: (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.seq) && void 0 !== Uw ? Uw : 0) + 1
-           }
-         }))
-       }
-       async function dP(ww) {
-         var Pw, Uw;
-         if (rw.current) return;
-         fw(null), iw(null);
- ... (14 more removed lines; see GitHub link above)
+     function iu(OO, DO) {
+       var MO;
+       return DO && (null === (MO = OO[DO]) || void 0 === MO ? void 0 : MO.smp) || null
+     }
+ 
+     function Yu(OO, DO) {
+       const MO = [];
+       for (const SO of (0, Qu.q)(OO)) {
+         var TO;
+         const HO = OO[SO];
+         (null === (TO = HO.smp) || void 0 === TO ? void 0 : TO.kind) === DO && MO.push({
+           key: SO,
+           item: HO,
+           meta: HO.smp
+         })
```

#### 272. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2712-L2759` → after: `L4471-L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4471-L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4471-L4536) · [Before (L2712-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2712-L2759)

```diff
-       const HP = nw()("Store LegacyStore", {
-         StoreGift: "gift" === FP,
-         StorePortrait: ZP,
-         StoreCompact: gP
-       });
-       let MP = null;
-       if ("pack" === Qw.kind) {
-         const ww = Qw.pack,
-           Pw = jP.packs.find((Pw => Pw.pack === ww)),
-           Uw = "error" === Lw.recipient.status ? Lw.recipient.error : null,
-           Fw = null !== mw && void 0 !== mw ? mw : Uw;
-         MP = (0, lw.jsx)("div", {
-           ref: Cw,
-           className: "CosmeticShopContainer LegacyCosmeticShopContainer",
-           children: (0, lw.jsx)(vD.d, {
-             pack: ww,
- ... (32 more removed lines; see GitHub link above)
+       return MO
+     }
+ 
+     function Wu(OO, DO) {
+       var MO;
+       return null !== (MO = Yu(OO, DO)[0]) && void 0 !== MO ? MO : null
+     }
+     const fu = "50% 0% 50% 0%",
+       Nu = [{
+         divisor: 864e5,
+         suffix: "d"
+       }, {
+         divisor: 36e5,
+         suffix: "h"
+       }, {
+         divisor: 6e4,
+ ... (50 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2763-L2775` → after: `L4554-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4554-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4554-L4585) · [Before (L2763-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2763-L2775)

```diff
-       "superRank" === Qw.kind && null !== jP.superRank && (MP = (0, lw.jsx)("div", {
-         ref: Cw,
-         className: nw()(HP, "StoreDetailView"),
-         children: (0, lw.jsx)(ND.e, {
-           state: jP.superRank.state,
-           daysLeft: jP.superRankDaysLeft,
-           wearer: sP,
-           mode: FP,
-           giftName: WP,
-           busy: nP,
-           highlight: "superRank" === Yw,
-           purchaseError: mw,
-           onBack: () => {
+       return null !== (MO = null === OO || void 0 === OO ? void 0 : OO[DO]) && void 0 !== MO ? MO : DO
+     }
+ 
+     function cu(OO, DO) {
+       const MO = OO.userInput;
+       return void 0 !== DO && "dropdown" === (null === MO || void 0 === MO ? void 0 : MO.type) && MO.dropdownOptions.map(oI.g).includes(DO) ? DO : function(OO) {
+         const DO = OO.userInput;
+         if ("dropdown" !== (null === DO || void 0 === DO ? void 0 : DO.type) || 0 === DO.dropdownOptions.length) return null;
+         const MO = DO.dropdownOptions.map(oI.g);
+         return DO.initialValue && MO.includes(DO.initialValue) ? DO.initialValue : MO[MO.length - 1]
+       }(OO)
+     }
+ 
+     function Ju(OO) {
+       return void 0 === OO ? "" : JSON.stringify(OO)
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2778-L2782` → after: `L4588-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4588-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4588-L4608) · [Before (L2778-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2778-L2782)

```diff
-           onChooseRecipient: () => {
-             Ew(ju), Nw()
-           },
-           onAct: () => {
-             dP("superRank")
+           children: [(0, IM.jsx)(Eu, {
+             item: DO,
+             size: "big"
+           }), (0, IM.jsx)("span", {
+             children: MO
+           })]
+         })
+       })),
+       ou = (0, TO.memo)((function(OO) {
+         let {
+           items: DO,
+           query: MO,
+           onPick: SO
+         } = OO;
+         const {
+           t: HO
+ ... (5 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2786-L2804` → after: `L4666-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4666-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4666-L4717) · [Before (L2786-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2786-L2804)

```diff
-       const fP = null === MP;
-       return fP && !yw && Rw(!0), fP || yw ? (0, lw.jsxs)(lw.Fragment, {
-         children: [MP, (0, lw.jsxs)("div", {
-           ref: vw,
-           className: HP,
-           style: fP ? void 0 : pu,
-           onScroll: ww => {
-             fP && (Vw.current = ww.currentTarget.scrollTop)
-           },
-           children: [(0, lw.jsx)("div", {
-             className: "StoreTopRow",
-             children: (0, lw.jsx)(VD.c, {
-               selfName: ow ? jw.getPlayerName() : "",
-               giftRecipient: Lw,
-               suggestionsVersion: null !== (Pw = null === Bw || void 0 === Bw ? void 0 : Bw.seq) && void 0 !== Pw ? Pw : 0,
-               pulseSignal: fP ? Aw : 0,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function vu(OO, DO) {
+       const {
+         searched: MO,
+         shown: SO,
+         searchFor: HO,
+         loading: IO
+       } = function(OO, DO) {
+         var MO;
+         const SO = mu(),
+           [HO, IO] = (0, TO.useState)(void 0),
+           uO = (0, TO.useRef)(void 0),
+           kO = (0, TO.useRef)(0),
+           aO = (0, TO.useRef)(void 0),
+           QO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.meta.item) && void 0 !== MO ? MO : null,
+           LO = !!OO && SO.isPending(OO.key);
+ ... (36 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2806-L2846` → after: `L4719-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4719-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4719-L4765) · [Before (L2806-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2806-L2846)

```diff
-           }), Bw && (0, lw.jsxs)(VP.d, {
-             level: 3,
-             className: "StoreNotice StoreNoticeGiftSent",
-             onClick: () => {
-               zw(null)
-             },
-             children: [(0, lw.jsx)(GD.b, {
-               showSignal: Bw.seq
-             }), RD.c, " ", Dw("store:giftSent", {
-               name: Bw.name
-             })]
-           }, Bw.seq), !Bw && mw && (0, lw.jsx)("div", {
-             className: "StoreNotice StoreNoticeError",
-             children: Dw(mw)
-           }), hP && EP.claimFailed, (0, lw.jsx)(XD.c, {
-             layout: jP,
- ... (25 more removed lines; see GitHub link above)
+           };
+         for (const QO of (0, Ru.creativeItemIds)()) {
+           var aO;
+           (0, Ru.itemIsDisabled)(QO, !0, !0, !1) || (0, Ru.showOnlyInCreativeSearch)(QO) || kO((0, yu.i)(QO), null !== (aO = (0, Ru.creativeCategoryOf)(QO)) && void 0 !== aO ? aO : "other")
+         }
+         for (const QO of DO) kO(QO, "other");
+         return qu = {
+           key: SO,
+           items: uO
+         }, uO
+       }(null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.meta.excluded, null === OO || void 0 === OO ? void 0 : OO.meta.names)), [null === OO || void 0 === OO ? void 0 : OO.meta.extra, null === OO || void 0 === OO ? void 0 : OO.met … [truncated]
+         aO(""), LO((OO => OO + 1)), HO(OO)
+       }), [HO]), PO = "browse" === gO || "" !== kO.trim();
+       return {
+         searched: MO,
+         shown: SO,
+ ... (31 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2848-L2865` → after: `L4767-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4767-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4767-L4777) · [Before (L2848-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2848-L2865)

```diff
-             onAct: dP,
-             onNeedRecipient: Nw,
-             dailyDropTile: hP && EP.tile,
-             rankWearer: sP,
-             portrait: ZP,
-             dealBanner: "self" === FP && null !== bw && (0, lw.jsx)(Du.e, {
-               view: bw,
-               highlight: Yw,
-               scrollSignal: kw,
-               onScrolledIntoView: () => {
-                 Gw(0)
-               }
-             })
-           }), EP.reveal]
-         })]
-       }) : MP
- ... (2 more removed lines; see GitHub link above)
+             blurOnEnter: !0,
+             onEnter: () => {
+               const OO = hu(DO.catalogue, DO.query)[0];
+               OO ? DO.pickItem(OO.name) : DO.query.trim() && SO.notify(TO("smpShop:noItemsFound", {
+                 query: DO.query.trim()
+               }))
+             }
+           }, DO.searchBoxKey)
+         }), MO]
+       })
+     }
```

#### 278. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2869` → after: `L4781-L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4781-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4781-L4783) · [Before (L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2869)

```diff
-         show: Pw
+         browser: DO,
+         recentLabel: MO,
+         children: TO
```

#### 279. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2871-L2880` → after: `L4785-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4785-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4785-L4802) · [Before (L2871-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2871-L2880)

```diff
-       const Uw = (0, wu.f)(Pw, Pw);
-       return (0, Mw.H)(Pw && Uw.shown, (0, Mw.I)(), (ww => {
-         (0, Nw.u)("daily_drop.store_only_open", ww)
-       })), Pw && Uw.shown ? (0, lw.jsxs)("div", {
-         className: "Store LegacyStore StoreDailyDropOnly",
-         children: [Uw.claimFailed, Uw.tile && (0, lw.jsxs)("div", {
-           className: "StoreDailyDropOnlyTile",
-           children: [Uw.tile, (0, lw.jsx)(Ku.e, {})]
-         }), Uw.reveal]
-       }) : null
+       const {
+         t: SO
+       } = (0, aO.E)();
+       return (0, IM.jsxs)("div", {
+         className: "SmpViewBar",
+         children: [(0, IM.jsx)(Ku, {
+           options: [{
+             value: "recent",
+             label: MO
+           }, {
+             value: "browse",
+             label: SO("smpShop:browseItems")
+           }],
+           value: DO.browsing ? "browse" : "recent",
+           onChange: DO.setView,
+           ariaLabel: SO("smpShop:show")
+ ... (2 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2894` → after: `L4805-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4805-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4805-L4812) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2894)

```diff
-     function lu() {
+     function Gu(OO) {
+       let {
+         item: DO,
+         names: MO,
+         summary: TO,
+         onBack: SO,
+         children: HO
+       } = OO;
```

#### 281. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2897-L2927` → after: `L4815-L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4815-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4815-L4870) · [Before (L2897-L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2897-L2927)

```diff
-       } = (0, tw.F)(), {
-         state: Pw
-       } = (0, su.m)(), Uw = (0, nu.n)("loaded" === Pw.status ? Pw.recentPlayers : []), Fw = (0, nu.q)(), Dw = "loaded" === Pw.status && 0 === Uw.length;
-       return (0, lw.jsxs)(Au.c, {
-         className: nw()("SocialMenuBox SocialMenuRecentPlayers", {
-           SocialMenuBoxEmpty: Dw
-         }),
-         children: [(0, lw.jsx)(Wu.e, {
-           label: ww("recentPlayers:title"),
-           meta: "loaded" === Pw.status ? Uw.length : void 0
-         }), "loading" === Pw.status && (0, lw.jsx)("div", {
-           className: "SocialMenuLoading",
-           children: (0, lw.jsx)(gP.d, {})
-         }), "error" === Pw.status && (0, lw.jsx)("div", {
-           className: "SocialMenuEmpty",
-           children: ww("recentPlayers:loadFailed")
- ... (15 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       return (0, IM.jsxs)("div", {
+         className: "SmpItemHeader",
+         children: [(0, IM.jsx)(nD.b, {
+           className: "SmpBackButton",
+           onClick: SO,
+           children: IO("general:back")
+         }), (0, IM.jsx)(Eu, {
+           item: DO,
+           size: "big"
+         }), (0, IM.jsxs)("div", {
+           className: "SmpItemHeaderText",
+           children: [(0, IM.jsx)("b", {
+             children: ru(MO, DO)
+           }), TO && (0, IM.jsx)("small", {
+             children: TO
+ ... (40 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2931-L2939` → after: `L4874-L13593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4874-L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L4874-L13593) · [Before (L2931-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2931-L2939)

```diff
-     var du = Uw(4275),
-       Hu = Uw(3064),
-       qu = Uw(3167),
-       Mu = Uw(2695),
-       mu = Uw(5459),
-       fu = Uw(5450),
-       Bu = Uw(3222),
-       zu = Uw(1287),
-       Yu = Uw(1185);
+ 
+     function Ok(OO, DO) {
+       const MO = OO.map((OO => {
+         let {
+           meta: DO
+         } = OO;
+         return DO.pricePerItem
+       }));
+       return "min" === DO ? Math.min(...MO) : Math.max(...MO)
+     }
+     var Dk = MO(10020);
+     const Mk = (0, TO.memo)((function(OO) {
+       var DO, MO, TO;
+       const {
+         t: SO
+       } = (0, aO.E)(), HO = null === OO.seller, IO = OO.quantity * OO.pricePerItem;
+ ... (8704 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2943-L2946` → after: `L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13598) · [Before (L2943-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2943-L2946)

```diff
-         friends: Pw,
-         loading: Uw,
-         followsLeader: Fw,
-         showHiddenLocationWarning: Dw
+         page: SO
```

#### 284. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2950-L2960` → after: `L13602-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13602-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13602-L13655) · [Before (L2950-L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2950-L2960)

```diff
-       } = (0, tw.F)(), {
-         userContext: jw
-       } = (0, xw.b)();
-       return (0, lw.jsxs)(Au.c, {
-         className: "SocialMenuBox SocialMenuFriends",
-         children: [Dw && (0, lw.jsxs)("div", {
-           className: "SocialMenuHiddenLocationWarning",
-           children: [(0, lw.jsx)("div", {
-             className: "SocialMenuHiddenLocationWarningIcon",
-             children: (0, lw.jsx)(sw.b, {
-               name: "info-circle"
+       } = (0, aO.E)(), {
+         gameState: IO
+       } = (0, zO.n)(["gameState"]), uO = mE(), kO = (0, Yz.h)(), QO = (0, TO.useRef)(null), [LO, gO] = (0, TO.useState)((() => new Map)), EO = (0, TO.useCallback)(((OO, DO) => {
+         gO((MO => {
+           var TO;
+           return new Map(MO).set(OO, (null !== (TO = MO.get(OO)) && void 0 !== TO ? TO : 0) + DO)
+         }))
+       }), []);
+       (0, TO.useEffect)((() => {
+         const OO = QO.current;
+         return (0, GE.c)((() => (0, GE.w)() && (0, oT.g)(OO)))
+       }), []), (0, TO.useEffect)((() => {
+         const OO = QO.current,
+           DO = new ResizeObserver((DO => {
+             let [MO] = DO;
+             0 === MO.contentRect.height && (0, oT.g)(OO)
+ ... (38 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2962-L2966` → after: `L13657-L13658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13657-L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13657-L13658) · [Before (L2962-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2962-L2966)

```diff
-           }), (0, lw.jsx)("div", {
-             className: "SocialMenuHiddenLocationWarningText",
-             children: uw("socialBar:locationIsHidden")
-           })]
-         }), (0, lw.jsx)(Wu.e, {
+           }))),
+           value: null !== (DO = null === XO || void 0 === XO ? void 0 : XO.key) && void 0 !== DO ? DO : "",
```

#### 286. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2969-L2975` → after: `L13661-L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13661-L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13661-L13668) · [Before (L2969-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2969-L2975)

```diff
-               name: Mu.e
-             }), " ", uw("socialBar:friends")]
-           }),
-           meta: (0, lw.jsxs)(lw.Fragment, {
-             children: [Pw.length, Pw.length >= (0, rP.d)(jw.getPlayerRanks()) && (0, lw.jsx)("span", {
-               className: "SocialSectionTitleLimit",
-               children: uw("socialBar:limitReached")
+               name: null !== (MO = null === XO || void 0 === XO ? void 0 : XO.icon) && void 0 !== MO ? MO : "layer-group",
+               fixedWidth: !0
+             }), (0, IM.jsxs)("span", {
+               className: "MenuPageTabsDropdownCurrent",
+               children: [null === XO || void 0 === XO ? void 0 : XO.name("MenuPageTabsDropdownName"), void 0 === XO && (0, IM.jsx)("span", {
+                 className: "MenuPageTabsDropdownName",
+                 children: HO("settingsMenu:menuPages")
+               })]
```

#### 287. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L2977-L3003` → after: `L13670-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13670-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13670-L13677) · [Before (L2977-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L2977-L3003)

```diff
-           })
-         }), Uw && (0, lw.jsx)("div", {
-           className: "SocialMenuLoading",
-           children: (0, lw.jsx)(gP.d, {})
-         }), !Uw && 0 === Pw.length && (0, lw.jsx)("div", {
-           className: "SocialMenuEmpty",
-           children: uw("socialBar:noFriends")
-         }), !Uw && Pw.length > 0 && (0, lw.jsx)("div", {
-           className: "PlayerRows",
-           children: (0, lw.jsx)(au.e, {
-             lazyLoadedClassName: "SocialMenuFriendsLazy",
-             observerUpdateDeps: [Pw],
-             children: Pw.map(((ww, Uw) => (0, lw.jsx)(Zu.e, {
-               playerSocialPreview: ww,
-               isFriend: !0,
-               hideFriendBadge: !0,
- ... (11 more removed lines; see GitHub link above)
+           }),
+           keyboard: "inGame" !== IO,
+           controlClassName: "MenuPageTabsDropdownControl",
+           menuClassName: "MenuPageTabsDropdownMenu",
+           onChange: OO => {
+             const DO = xO.find((DO => DO.key === OO.value));
+             pO(DO)
+           }
```

#### 288. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3008-L3012` → after: `L13691-L13692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13691-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13691-L13692) · [Before (L3008-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3008-L3012)

```diff
-     function iu(ww) {
-       let {
-         show: Pw
-       } = ww;
-       return Pw ? (0, lw.jsx)(ku, {}) : null
+     function aP() {
+       EO.i.openPage(XO.s.WORLD_CODE)
```

#### 289. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3018-L3029` → after: `L13727-L13739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13727-L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13727-L13739) · [Before (L3018-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3018-L3029)

```diff
-       } = (0, tw.F)(), {
-         followsLeader: Pw,
-         partyInformation: Uw
-       } = (0, Gw.k)(), {
-         loading: Dw,
-         friends: pw,
-         requests: ow,
-         invites: Lw,
-         sameNetwork: Kw
-       } = (0, eu.l)(), {
-         hideSocialLocationFrom: ew
-       } = (0, uw.p)(["hideSocialLocationFrom"]), Qw = zu.m && (0, rP.m)(ew), [hw, Ew] = (0, Fw.useState)(Bu.k);
+       } = (0, aO.E)(), {
+         gameState: uO,
+         crosshairGameView: QO,
+         everythingMenuOverLoadingScreen: LO,
+         worldPanelHud: gO
+       } = (0, zO.n)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), pO = function() {
+         const [OO, DO] = (0, TO.useState)((() => zO.e.get("clientEscMenuOptions").legacyNavigationBar));
+         return (0, xO.f)("appManagerUpdated|clientEscMenuOptions", (OO => {
+           DO(OO.legacyNavigationBar)
+         })), OO
+       }(), CO = (0, EO.n)(), ZO = (0, uP.b)(CO), KO = (0, PO.q)(ZO), UO = (0, PO.j)(ZO), sO = (0, PO.f)(CO), AO = "inGame" === uO, {
+         userContext: RO
+       } = (0, HO.d)(), jO = (0, mM.usePurchasesAllowed)(), [eO, yO] = (0, TO.useState)(null), iO = (0, TO.useRef)(null);
```

#### 290. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3031-L3066` → after: `L13741-L13788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13741-L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13741-L13788) · [Before (L3031-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3031-L3066)

```diff
-         (0, Bu.d)()
-       }), []);
-       const Zw = ow.map((ww => ww.name)),
-         {
-           state: gw,
-           recentRequesters: Ww
-         } = (0, su.m)(),
-         aw = new Map([...("loaded" === gw.status ? gw.recentPlayers : []).map((ww => [ww.preview.name, ww])), ...Ww.map((ww => [ww.name, ww]))]),
-         dw = (0, Yu.h)("(min-width: 600px) and (orientation: landscape)") && (0, Aw.q)() && !(0, yw.b)(),
-         Hw = (0, lw.jsxs)(lw.Fragment, {
-           children: [(0, lw.jsxs)(Au.c, {
-             className: "SocialMenuBox SocialMenuParty",
-             children: [(0, lw.jsx)(Wu.e, {
-               label: ww("socialBar:party")
-             }), (0, lw.jsx)(hu.e, {}), !(0, yw.b)() && (0, lw.jsx)(Eu.c, {
-               title: ww("socialBar:inviteFriendsToParty"),
- ... (20 more removed lines; see GitHub link above)
+         KO === XO.s.CUSTOMISATION && (0, NO.reportAnalyticsClick)({
+           id: "customise.open",
+           value: (0, MP.e)()
+         })
+       }), [KO]), (0, TO.useEffect)((() => {
+         !sO && zO.e.get("everythingMenuOverLoadingScreen") && zO.e.set({
+           everythingMenuOverLoadingScreen: !1
+         })
+       }), [sO]);
+       const YO = KO === XO.s.SHOP,
+         WO = null !== (OO = zP) && void 0 !== OO ? OO : gP,
+         fO = (0, TO.useRef)(null),
+         lO = (0, TO.useCallback)((() => null !== fO.current && (0, Hz.f)(fO.current)), []);
+       (0, TO.useEffect)((() => EO.i.registerStepBack(lO)), [lO]);
+       const dO = sO && !QO && null === (0, PO.y)(CO),
+         qO = !(0, kO.isMobileApp)() && (0, HP.i)() && (0, tI.d)(RO.getPlayerRanks()) && (AO || !0 !== (null === (DO = (0, MS.n)()) || void 0 === DO || null === (MO = DO.ads) || void 0 === MO ? void 0 : MO.everyPage)),
+ ... (32 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3068-L3072` → after: `L13790-L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13790-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13790-L13810) · [Before (L3068-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3068-L3072)

```diff
-         qw = (0, lw.jsx)(Su, {
-           friends: pw,
-           loading: Dw,
-           followsLeader: Pw,
-           showHiddenLocationWarning: Qw
+         TD = (0, IM.jsx)("div", {
+           className: MT()("EverythingMenuCloseButtonClickZone", {
+             EverythingMenuCloseButtonInSlot: null !== eO,
+             EverythingMenuCloseButtonInBar: FO
+           }),
+           onClick: function() {
+             var OO;
+             const DO = AO || null === (OO = (0, MS.n)()) || void 0 === OO ? void 0 : OO.closeToHome;
+             if (void 0 !== DO) {
+               if (KO === XO.s.SETTINGS) {
+                 EO.i.back();
+                 const OO = EO.i.stack();
+                 if (OO.length > 0 && !(0, PO.j)(OO)) return
+               }
+               DO()
+             } else EO.i.back()
+ ... (5 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3074-L3078` → after: `L13812-L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13812-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13812-L13821) · [Before (L3074-L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3074-L3078)

```diff
-       return (0, lw.jsx)("div", {
-         className: "SocialMenu",
-         children: (0, lw.jsxs)("div", {
-           className: nw()("SocialMenuInner", {
-             SocialMenuFriendsOwnColumn: dw
+       return (0, IM.jsx)(BI.b, {
+         showing: sO,
+         globallyUniqueKey: HQ.c,
+         alwaysMountChildren: !0,
+         keepsMovement: YO,
+         doGameplayStartStopOnShow: AO && KO !== XO.s.WORLD_CODE,
+         children: (0, IM.jsx)(FI.d, {
+           className: MT()("EverythingMenuContainer", {
+             EverythingMenuOverLoadingScreen: LO,
+             EverythingMenuWorldTouchControl: "touchControls" === gO
```

#### 293. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3080-L3110` → after: `L13823-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13823-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13823-L13879) · [Before (L3080-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3080-L3110)

```diff
-           children: [dw && (0, lw.jsx)("div", {
-             className: "SocialMenuColumn",
-             children: qw
-           }), (0, lw.jsxs)("div", {
-             className: "SocialMenuColumn",
-             children: [dw && Hw, (0, lw.jsxs)(Au.c, {
-               className: "SocialMenuBox SocialMenuAddFriend",
-               children: [(0, lw.jsx)(Wu.e, {
-                 label: ww("socialBar:addFriend")
-               }), (0, lw.jsx)(fu.c, {
-                 analyticsValue: "social_menu"
-               }), (0, lw.jsx)(mu.b, {
-                 surface: "social_menu",
-                 prefetchOnMount: !0
-               })]
-             }), Lw.length > 0 && (0, lw.jsxs)(Au.c, {
- ... (15 more removed lines; see GitHub link above)
+           show: dO,
+           children: (0, IM.jsx)(mI.b, {
+             close: () => {
+               EO.i.back()
+             },
+             escDoesExit: KO !== XO.s.WORLD_CODE,
+             togglePointerLock: !1,
+             closeClassnameList: null !== eO ? Ya : void 0,
+             closeOnPressBackground: fa,
+             children: (0, IM.jsxs)("div", {
+               className: MT()("EverythingMenu", {
+                 EverythingMenuWithBar: FO && !DD,
+                 EverythingMenuWithAd: hO
+               }),
+               ref: BO,
+               style: {
+ ... (41 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3112-L3126` → after: `L13881-L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13881-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13881-L13905) · [Before (L3112-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3112-L3126)

```diff
-                 }), (0, lw.jsx)(jw.n, {
-                   className: "SocialMenuInviteJoin SmallTextLight",
-                   onClick: () => {
-                     (0, Hu.e)(Pw)
-                   },
-                   analyticsClick: (0, Hu.i)(Pw, !0, "social_menu"),
-                   children: "playRequest" === Pw.destination.kind ? ww("general:accept") : ww("general:join")
-                 }), (0, lw.jsx)(Qu.f, {
-                   tooltipInner: (0, lw.jsx)(lw.Fragment, {
-                     children: ww("general:decline")
-                   }),
-                   delayShow: 0,
-                   children: (0, lw.jsx)(jw.k, {
-                     className: "SocialMenuInviteDecline",
-                     padDefaultFocus: "invite" === (null === hw || void 0 === hw ? void 0 : hw.kind) && hw.inviteId === Pw.id,
+                 })
+               }), FO && (0, IM.jsxs)("div", {
+                 className: MT()("EverythingMenuBar", {
+                   EverythingMenuBarCornerOnly: DD,
+                   EverythingMenuBarWithPageTabs: tO
+                 }),
+                 "data-taps-while-playing": "touchControls" === gO ? "" : void 0,
+                 children: [(0, IM.jsxs)("div", {
+                   className: "EverythingMenuBarStart",
+                   children: [!DD && (0, IM.jsx)(QQ.e, {
+                     place: "bar"
+                   }), !tO && (0, IM.jsx)(Ga.c, {
+                     page: KO
+                   }), tO && (0, IM.jsx)(DP, {
+                     page: KO
+                   }), tO && MD, (0, IM.jsx)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3128` → after: `L13907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13907) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3128)

```diff
-                       eu.d.declineInvite(Pw.id)
+                       (0, iT.u)()
```

#### 296. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3130-L3134` → after: `L13909-L13910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13909-L13910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13909-L13910) · [Before (L3130-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3130-L3134)

```diff
-                     analyticsClick: (0, Hu.i)(Pw, !1, "social_menu"),
-                     children: (0, lw.jsx)(sw.b, {
-                       name: "xmark"
-                     })
-                   })
+                     children: IO("settingsMenu:exitGame")
+                   }), jO && (0, IM.jsx)(rE, {}), null === eO && TD]
```

#### 297. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3136-L3145` → after: `L13912-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13912-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13912-L13918) · [Before (L3136-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3136-L3145)

```diff
-               }, Pw.id)))]
-             }), (0, lw.jsxs)(Au.c, {
-               className: nw()("SocialMenuBox SocialMenuRequests", {
-                 SocialMenuBoxEmpty: !Dw && 0 === ow.length
-               }),
-               children: [(0, lw.jsx)(Wu.e, {
-                 label: (0, lw.jsxs)(lw.Fragment, {
-                   children: [(0, lw.jsx)(sw.b, {
-                     name: Mu.f
-                   }), " ", ww("socialBar:requests")]
+               }), (0, IM.jsx)(TO.Suspense, {
+                 fallback: null,
+                 children: (0, IM.jsx)(IP.b, {})
+               }), qO && (0, IM.jsx)(FI.d, {
+                 ref: iO,
+                 className: MT()("EverythingMenuBannerDiv", {
+                   EverythingMenuBannerDivShop: YO
```

#### 298. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3147-L3217` → after: `L13920-L13934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13920-L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13920-L13934) · [Before (L3147-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3147-L3217)

```diff
-                 meta: (0, lw.jsxs)(lw.Fragment, {
-                   children: [ow.length, ow.length === rP.q && (0, lw.jsx)("span", {
-                     className: "SocialSectionTitleLimit",
-                     children: ww("socialBar:limitReached")
-                   })]
-                 })
-               }), Dw && (0, lw.jsx)("div", {
-                 className: "SocialMenuLoading",
-                 children: (0, lw.jsx)(gP.d, {})
-               }), !Dw && 0 === ow.length && (0, lw.jsx)("div", {
-                 className: "SocialMenuEmpty",
-                 children: ww("socialBar:noFriendRequests")
-               }), !Dw && ow.length > 0 && (0, lw.jsx)("div", {
-                 className: "PlayerRows",
-                 children: (0, lw.jsx)(au.e, {
-                   lazyLoadedClassName: "SocialMenuRequestsLazy",
- ... (55 more removed lines; see GitHub link above)
+                 show: hO,
+                 "data-pad-hint-bar-avoid": !0,
+                 "data-pad-no-step-in": !0,
+                 children: (0, IM.jsx)(Iz.b, {
+                   info: {
+                     adId: 2,
+                     adType: "leaderboard",
+                     adAlias: "banner_shop"
+                   },
+                   sizeInfo: {
+                     parentRef: iO
+                   },
+                   showing: hO,
+                   verticalAlign: "center",
+                   noFillShowBloxdAdProbability: 1
```

#### 299. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3220-L3224` → after: `L13937-L13938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13937-L13938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13937-L13938) · [Before (L3220-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3220-L3224)

```diff
-             }), (0, lw.jsx)(lu, {})]
-           }), !dw && (0, lw.jsxs)("div", {
-             className: "SocialMenuColumn",
-             children: [Hw, qw]
-           })]
+             })
+           })
```

#### 300. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3228-L3235` → after: `L13963-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13963-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13963-L13982) · [Before (L3228-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3228-L3235)

```diff
-     var xu = Uw(5164),
-       Gu = Uw(3228),
-       vu = Uw(5299),
-       Cu = Uw(38934),
-       yu = Uw(38945),
-       Ru = Uw(1209),
-       Ou = Uw(5127),
-       cu = Uw(38938);
+     const QO = SO
+   },
+   39090: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => PO,
+       f: () => XO
+     });
+     MO(39094);
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1489),
+       uO = MO(1564),
+       kO = MO(1940),
+       aO = MO(4557),
+       QO = MO(1844),
+ ... (4 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3239-L3241` → after: `L13986-L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L13986-L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L13986-L14009) · [Before (L3239-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3239-L3241)

```diff
-         view: Pw,
-         claiming: Uw,
-         tabs: Fw
+         endsAt: DO,
+         className: MO,
+         children: TO
+       } = OO;
+       return (0, EO.jsxs)(uO.b, {
+         level: 2,
+         as: "span",
+         className: HO()("NewPlayerDealClock", MO),
+         children: [(0, EO.jsx)(QO.b, {
+           name: "hourglass"
+         }), (0, EO.jsx)(aO.f, {
+           toTime: DO
+         }), TO]
+       })
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3245-L3257` → after: `L14013-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14013-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14013-L14022) · [Before (L3245-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3245-L3257)

```diff
-       } = (0, tw.F)(), {
-         userContext: uw
-       } = (0, xw.b)(), {
-         config: jw,
-         state: pw,
-         tier: ow,
-         xpIntoTier: Lw,
-         xpForNextTier: Kw,
-         placeholder: ew
-       } = Pw, Qw = Date.now(), hw = (0, vu.u)(Pw, Qw), Ew = ow >= jw.tierCount, Zw = !ew && hw && !Ew && Kw > 0, gw = Kw > 0 && !Ew ? Math.min(100, Lw / Kw * 100) : 100, Ww = (0, vu.l)(Pw, Qw);
-       return (0, lw.jsxs)("header", {
-         className: nw()("SeasonPassHeader", {
-           SeasonPassHeaderWithTabs: null !== Fw
+       } = (0, IO.E)(), {
+         pack: xO
+       } = DO, XO = (0, gO.e)(DO.package), pO = PO("newPlayerDeal:split", {
+         usual: xO.usualGems.toLocaleString(),
+         bonus: (xO.gems - xO.usualGems).toLocaleString()
+       });
+       return (0, EO.jsxs)(uO.b, {
+         level: 2,
+         className: HO()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: SO
```

#### 303. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3260-L3287` → after: `L14025-L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14025-L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14025-L14036) · [Before (L3260-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3260-L3287)

```diff
-           className: "SeasonPassHeaderTitleBlock",
-           children: [(0, lw.jsxs)("div", {
-             className: "SeasonPassHeaderTitleRow",
-             children: [(0, lw.jsx)("h1", {
-               className: "SeasonPassHeaderTitle",
-               children: Dw("seasonPass:titleSeason", {
-                 season: (0, Vw.H)(Dw, pw.seasonId)
-               })
-             }), (0, lw.jsx)(Qu.b, {
-               className: "SeasonPassHeaderInfo",
-               icon: "circle-question",
-               hoverInfo: (0, lw.jsxs)("ul", {
-                 className: "SeasonPassInfoTooltip",
-                 children: [(0, lw.jsx)("li", {
-                   children: Dw("seasonPass:infoEarnXp", {
-                     xp: yu.b
- ... (12 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPackArt",
+           children: [aO && (0, EO.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+             "aria-hidden": !0,
+             children: [(0, EO.jsx)("span", {
+               className: "NewPlayerDealPackRays"
+             }), (0, EO.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+             }), (0, EO.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
+             }), (0, EO.jsx)("i", {
+               className: "NewPlayerDealPackSparkle"
```

#### 304. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3289-L3295` → after: `L14038-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14038-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14038-L14046) · [Before (L3289-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3289-L3295)

```diff
-           }), (0, lw.jsxs)("span", {
-             className: "SeasonPassHeaderTimeLeft",
-             children: [(0, lw.jsx)(sw.b, {
-               name: "hourglass"
-             }), " ", hw ? Dw("seasonPass:endsIn", {
-               time: (0, Ou.b)((Pw.endsAtMs - Qw) / 6e4)
-             }) : (0, Vw.b)(Pw.claimEndsAtMs, Dw, Qw)]
+           }), (0, EO.jsx)("img", {
+             src: zO.b[DO.tier],
+             alt: "",
+             draggable: !1
+           }), (0, EO.jsx)(uO.b, {
+             level: 3,
+             as: "span",
+             className: "NewPlayerDealTag",
+             children: PO("newPlayerDeal:tag")
```

#### 305. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3298-L3350` → after: `L14049-L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14049-L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14049-L14060) · [Before (L3298-L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3298-L3350)

```diff
-           className: "SeasonPassHeaderProgress",
-           children: [(0, lw.jsxs)("div", {
-             className: "SeasonPassHeaderProgressRow",
-             children: [(0, lw.jsx)("span", {
-               className: "SeasonPassHeaderTierBadge",
-               title: Dw("seasonPass:tier"),
-               "aria-label": ew ? void 0 : `${Dw("seasonPass:tier")} ${ow}`,
-               children: !ew && ow
-             }), (0, lw.jsxs)("div", {
-               className: "SeasonPassHeaderBar",
-               role: "progressbar",
-               "aria-valuemin": 0,
-               "aria-valuemax": 100,
-               "aria-valuenow": ew ? void 0 : Math.round(gw),
-               "aria-busy": ew,
-               children: [(0, lw.jsx)("div", {
- ... (37 more removed lines; see GitHub link above)
+           className: "NewPlayerDealPackText",
+           children: [(0, EO.jsx)(LO.j, {
+             className: "NewPlayerDealPackAmount",
+             amount: xO.gems
+           }), aO && (0, EO.jsx)(uO.b, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: pO
+           }), !aO && (0, EO.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: pO
```

#### 306. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3352-L3367` → after: `L14062-L14072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14062-L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14062-L14072) · [Before (L3352-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3352-L3367)

```diff
-         }), (0, lw.jsx)(cu.b, {
-           count: Pw.claimable.length,
-           claiming: Uw
-         }), null !== Fw && (0, lw.jsx)(pD.c, {
-           className: "SeasonPassHeaderTabs",
-           ariaLabel: Dw("seasonPass:title"),
-           options: [{
-             value: "pass",
-             label: Dw("seasonPass:passTab")
-           }, {
-             value: "gifting",
-             label: `\ud83c\udf81 ${Dw("seasonPass:giftingTab")}`
-           }],
-           value: Fw.value,
-           onChange: Fw.onChange,
-           padTabs: "2"
+         }), (0, EO.jsx)(kO.m, {
+           className: "NewPlayerDealBuy",
+           loading: TO,
+           onClick: QO,
+           ariaLabel: PO("newPlayerDeal:buyLabel", {
+             amount: xO.gems.toLocaleString(),
+             price: XO
+           }),
+           children: PO(MO ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
+             price: XO
+           })
```

#### 307. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3380` → after: `L14079-L14085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14079-L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14079-L14085) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3380)

```diff
-         view: Pw
+         view: DO,
+         needsLogin: MO,
+         busy: SO,
+         highlight: kO,
+         lit: aO = !1,
+         limitBelow: QO = !0,
+         onBuy: LO
```

#### 308. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3383-L3426` → after: `L14088-L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14088-L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14088-L14358) · [Before (L3383-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3383-L3426)

```diff
-         t: Uw,
-         selectedLanguage: Dw
-       } = (0, tw.F)(), {
-         config: uw,
-         state: pw
-       } = Pw, ow = uw.tierCount, Lw = (0, vu.u)(Pw) ? (0, xu.h)(uw, pw.xp, ow) : null, [Kw, ew] = (0, Fw.useState)(null), Qw = (0, Fw.useRef)(!0);
-       if ((0, Fw.useEffect)((() => (Qw.current = !0, () => {
-           Qw.current = !1
-         })), []), null === Lw && null === Kw) return null;
-       return (0, lw.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, lw.jsx)(Qu.f, {
-           tooltipInner: (0, lw.jsx)("div", {
-             className: "CircleInfoTooltip",
-             children: Uw(pw.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
-           }),
- ... (28 more removed lines; see GitHub link above)
+         t: gO
+       } = (0, IO.E)();
+       return (0, EO.jsxs)("div", {
+         className: HO()("NewPlayerDealPacks", DO.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [DO.packs.map(((OO, DO) => (0, EO.jsxs)(TO.Fragment, {
+           children: [DO > 0 && (0, EO.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+             children: (0, EO.jsx)("i", {})
+           }), (0, EO.jsx)(xO, {
+             offered: OO,
+             needsLogin: MO,
+             busy: SO,
+             highlight: kO === OO.pack.packageId,
+             lit: aO,
+             onBuy: () => {
+ ... (255 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3428-L3429` → after: `L14360-L14381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14360-L14381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14360-L14381) · [Before (L3428-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3428-L3429)

```diff
-           })
-         })
+           }), (0, pO.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: xO(DO.play, TO)
+           })]
+         }), (0, pO.jsxs)(uO.i, {
+           className: "MatchReplayCardWatch",
+           onClick: () => {
+             var OO, MO;
+             (0, zO.k)(DO.key, null !== (OO = null === (MO = DO.play) || void 0 === MO ? void 0 : MO.playerEntityId) && void 0 !== OO ? OO : null).catch(EO.g)
+           },
+           analyticsClick: {
+             id: "post_match.watch_replay"
+           },
+           touchPressOn: "pointerup",
+           children: [(0, pO.jsx)(kO.b, {
+             name: "play"
+ ... (6 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3432-L3436` → after: `L14384-L14398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14384-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14384-L14398) · [Before (L3432-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3432-L3436)

```diff
-     var wj = Uw(38981),
-       Pj = Uw(1955),
-       Uj = Uw(7162),
-       Fj = Uw(38984),
-       Dj = Uw(38987);
+   },
+   38781: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => zO
+     });
+     var TO = MO(63),
+       SO = MO(1552),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(38787),
+       kO = MO(1410),
+       aO = MO(1940),
+       QO = MO(2236),
+       LO = MO(1844),
+       gO = MO(1386);
```

#### 311. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3439` → after: `L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14401) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3439)

```diff
-       var Pw, Uw;
+       var DO;
```

#### 312. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3441-L3445` → after: `L14403-L14405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14403-L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14403-L14405) · [Before (L3441-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3441-L3445)

```diff
-         view: Dw,
-         claimingKeys: uw,
-         hyperWaitingCount: jw,
-         onClaim: pw,
-         hidden: ow = !1
+         onRenamed: MO,
+         passEscape: zO = !1,
+         autoFocus: EO = !1
```

#### 313. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3449-L3487` → after: `L14409-L14413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14409-L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14409-L14413) · [Before (L3449-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3449-L3487)

```diff
-       } = (0, tw.F)(), Kw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(null);
-       (0, Pj.c)(ew);
-       const {
-         config: Qw,
-         tier: hw,
-         xpIntoTier: Ew,
-         xpForNextTier: Zw,
-         state: gw
-       } = Dw, Ww = (0, xw.b)().userContext.getOwnedCosmeticPacks(), sw = (0, vu.u)(Dw), aw = (0, Iu.j)(gw.hasHyperRank, sw), Aw = (0, Fw.useRef)(!1);
-       (0, Fw.useLayoutEffect)((() => {
-         Dw.placeholder || (Aw.current = !1)
-       }), [Dw.placeholder]);
-       const dw = null !== (Pw = null === (Uw = Dw.claimable[0]) || void 0 === Uw ? void 0 : Uw.tier) && void 0 !== Pw ? Pw : Math.min(hw + 1, Qw.tierCount),
-         {
-           drawn: Hw,
-           allDrawn: qw,
- ... (23 more removed lines; see GitHub link above)
+       } = (0, HO.E)(), {
+         userContext: xO
+       } = (0, kO.d)(), [XO, pO] = (0, TO.useState)(null !== (DO = xO.getPlayerName()) && void 0 !== DO ? DO : ""), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(!1), UO = (0, TO.useRef)(null), sO = (0, TO.useRef)(MO);
+       sO.current = MO;
+       const AO = (0, TO.useRef)(!0);
```

#### 314. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3489-L3503` → after: `L14415-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14415-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14415-L14426) · [Before (L3489-L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3489-L3503)

```diff
-         function Pw(Pw) {
-           Aw.current = !0, Math.abs(Pw.deltaY) <= Math.abs(Pw.deltaX) || ww.scrollWidth <= ww.clientWidth || (Pw.preventDefault(), ww.scrollLeft += Pw.deltaY)
-         }
-         return ww.addEventListener("wheel", Pw, {
-           passive: !1
-         }), () => {
-           ww.removeEventListener("wheel", Pw)
-         }
-       }), []);
-       const Bw = Zw > 0 ? Ew / Zw : 1;
-       return (0, lw.jsxs)("div", {
-         className: nw()("SeasonPassTrack", {
-           SeasonPassTrackHyperLocked: !gw.hasHyperRank
-         }),
-         style: ow ? Fj.c : void 0,
+       function RO(OO) {
+         OO !== XO && ((0, SO.k)(OO) ? (OO = (0, SO.m)(OO), CO(PO("homePage:nameCharacters"))) : CO(null), UO.current && (UO.current.value = OO), pO(OO))
+       }
+       return (0, TO.useEffect)((() => (AO.current = !0, () => {
+         AO.current = !1
+       })), []), (0, TO.useEffect)((() => {
+         var OO;
+         pO(null !== (OO = xO.getPlayerName()) && void 0 !== OO ? OO : "")
+       }), [xO]), (0, TO.useEffect)((() => {
+         var OO;
+         EO && (null === (OO = UO.current) || void 0 === OO || OO.focus())
+       }), []), (0, gO.jsxs)(gO.Fragment, {
```

#### 315. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3505` → after: `L14428-L14429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14428-L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14428-L14429) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3505)

```diff
-           className: "SeasonPassTrackLabels",
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
```

#### 316. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3507-L3518` → after: `L14431-L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14431-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14431-L14455) · [Before (L3507-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3507-L3518)

```diff
-             className: nw()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
-               SeasonPassTrackLabelWithUpsell: !gw.hasHyperRank || aw
-             }),
-             ref: ew,
-             children: [(0, lw.jsx)(Vu.c, {
-               track: "hyper",
-               name: Lw("seasonPass:hyperTrack"),
-               locked: !gw.hasHyperRank
-             }), (0, lw.jsx)(Iu.d, {
-               waitingCount: jw,
-               hasHyperRank: gw.hasHyperRank,
-               accruing: sw
+             className: "EnterAccNameInputRow",
+             children: [IO.featureFlags.canChangeName && (0, gO.jsx)(QO.b, {
+               className: "EnterName",
+               placeholderText: PO("homePage:enterName"),
+               maxLength: SO.f,
+               defaultValue: XO,
+               onValueChange: OO => {
+                 RO(OO)
+               },
+               forcedText: ZO || !IO.featureFlags.canChangeName ? XO : null,
+               blurOnEnter: !0,
+               passEscape: zO,
+               domRef: UO
+             }), (0, gO.jsx)(aO.f, {
+               className: "ChooseRandomNameButton",
+               onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 317. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3520-L3525` → after: `L14457-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14457-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14457-L14471) · [Before (L3520-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3520-L3525)

```diff
-           }), (0, lw.jsx)("div", {
-             className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
-             children: (0, lw.jsx)(Vu.c, {
-               track: "free",
-               name: Lw("seasonPass:freeTrack")
-             })
+           }), (0, gO.jsx)(aO.f, {
+             className: "ChooseNameButton",
+             disabled: ZO || XO === xO.getPlayerName(),
+             onClick: () => {
+               XO.length < SO.h ? CO(PO("homePage:changeNameMinLengthError", {
+                 length: SO.h
+               })) : XO.length > SO.f ? CO(PO("homePage:changeNameMaxLengthError", {
+                 length: SO.f
+               })) : (KO(!0), CO(null), (0, uO.k)(xO, XO).then((OO => {
+                 var DO;
+                 "changed" === OO.outcome && (null === (DO = sO.current) || void 0 === DO || DO.call(sO, OO.name));
+                 AO.current && (KO(!1), "taken" === OO.outcome ? CO(PO("homePage:nameTaken")) : "refused" === OO.outcome ? CO(OO.message) : "failed" === OO.outcome && CO(PO((0, uO.g)(OO.failure))))
+               })))
+             },
+             children: PO("general:choose")
```

#### 318. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3527-L3590` → after: `L14473-L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14473-L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14473-L14475) · [Before (L3527-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3527-L3590)

```diff
-         }), (0, lw.jsx)("div", {
-           className: "SeasonPassTrackScroller",
-           ref: Kw,
-           onPointerDown: () => {
-             Aw.current = !0
-           },
-           onScroll: ww => {
-             const Pw = fw.current,
-               {
-                 scrollLeft: Uw,
-                 scrollTop: Fw
-               } = ww.currentTarget;
-             qw || (null === Pw || void 0 === Pw ? void 0 : Pw.left) === Uw && Pw.top === Fw || mw()
-           },
-           children: (0, lw.jsxs)("div", {
-             className: "SeasonPassTrackRow",
- ... (48 more removed lines; see GitHub link above)
+         }), wO && (0, gO.jsx)("div", {
+           className: "ChooseAccNameError",
+           children: wO
```

#### 319. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3594-L3595` → after: `L14479-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14479-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14479-L14505) · [Before (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3594-L3595)

```diff
-     const jj = 2;
-     const pj = (0, Fw.memo)((function(ww) {
+   },
+   38970: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => gO
+     });
+     var TO = MO(1564),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(1960),
+       uO = MO(1957),
+       kO = MO(2768),
+       aO = MO(2558),
+       QO = MO(1386);
+ 
+     function LO(OO) {
+       return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3597-L3614` → after: `L14507-L14512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14507-L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14507-L14512) · [Before (L3597-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3597-L3614)

```diff
-         tierRewards: Pw,
-         final: Uw,
-         drawTiles: Fw,
-         nodeState: Dw,
-         roadFillLeft: uw,
-         roadFillRight: jw,
-         progress: pw,
-         freeState: ow,
-         hyperState: Lw,
-         freeClaiming: Kw,
-         hyperClaiming: tw,
-         freeOwnedSuperGems: ew,
-         hyperOwnedSuperGems: Qw,
-         hasHyperRank: hw,
-         onClaim: Ew
-       } = ww;
- ... (2 more removed lines; see GitHub link above)
+         title: SO,
+         buttonText: gO,
+         onClick: zO,
+         analyticsClick: EO,
+         touchPressOn: PO,
+         compact: xO = !1
```

#### 321. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3616-L3618` → after: `L14514-L14517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14514-L14517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14514-L14517) · [Before (L3616-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3616-L3618)

```diff
-       return (0, lw.jsxs)("div", {
-         className: nw()("SeasonPassTrackColumn", {
-           SeasonPassTrackColumnFinal: Uw
+       return (0, QO.jsxs)(TO.b, {
+         level: 2,
+         className: HO()("ShopHyperOffer", {
+           Compact: xO
```

#### 322. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3620-L3653` → after: `L14519-L14535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14519-L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14519-L14535) · [Before (L3620-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3620-L3653)

```diff
-         "data-tier": Zw,
-         children: [(0, lw.jsx)(Kj, {
-           tier: Zw,
-           track: "hyper",
-           reward: Fw ? Pw.hyper : null,
-           tileState: Lw,
-           claiming: tw,
-           ownedSuperGems: Qw,
-           hyperMark: Lj(hw, Lw),
-           final: Uw,
-           onClaim: Ew
-         }), (0, lw.jsxs)("div", {
-           className: "SeasonPassTrackRoad",
-           children: [(0, lw.jsx)(oj, {
-             side: "left",
-             fill: uw
- ... (18 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         ...(0, IO.getAnalyticsClickAttributes)(EO),
+         ...PO ? (0, uO.d)(zO, PO) : {
+           onClick: zO
+         },
+         children: [(0, QO.jsx)(kO.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, QO.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, QO.jsx)(aO.d, {
+             text: null !== (DO = LO(SO)) && void 0 !== DO ? DO : ""
+           })
+         }), !xO && void 0 !== gO && (0, QO.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, QO.jsx)(aO.d, {
+             text: null !== (MO = LO(gO)) && void 0 !== MO ? MO : ""
+ ... (1 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3656` → after: `L14538-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14538-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14538-L14622) · [Before (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3656)

```diff
-     }));
+     }
+   },
+   38774: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => LO,
+       d: () => QO
+     });
+     var TO = MO(1489),
+       SO = MO(96),
+       HO = MO(7224),
+       IO = MO(1410),
+       uO = MO(1940),
+       kO = MO(1844),
+       aO = MO(1386);
+ 
+     function QO(OO) {
+ ... (69 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3660-L3661` → after: `L14626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14626) · [Before (L3660-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3660-L3661)

```diff
-         side: Pw,
-         fill: Uw
+         platform: DO
```

#### 325. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3663-L3667` → after: `L14628-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14628-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14628-L14631) · [Before (L3663-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3663-L3667)

```diff
-       return (0, lw.jsx)("span", {
-         className: nw()("SeasonPassTrackRoadHalf", {
-           SeasonPassTrackRoadLeft: "left" === Pw,
-           SeasonPassTrackRoadRight: "right" === Pw,
-           SeasonPassTrackRoadFilled: Uw >= 1
+       const MO = "youtube" === DO;
+       return (0, zO.jsxs)("span", {
+         className: SO()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: MO
```

#### 326. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3669-L3674` → after: `L14633-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14633-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14633-L14638) · [Before (L3669-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3669-L3674)

```diff
-         children: Uw > 0 && Uw < 1 && (0, lw.jsx)("span", {
-           className: "SeasonPassTrackRoadProgress",
-           style: {
-             "--seasonPassRoadFill": Uw
-           }
-         })
+         children: [MO && (0, zO.jsx)(LO.d, {
+           variant: "white"
+         }), !MO && (0, zO.jsx)(uO.b, {
+           name: EO[DO].icon,
+           kit: "brands"
+         })]
```

#### 327. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3684-L3692` → after: `L14644-L14648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14644-L14648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14644-L14648) · [Before (L3684-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3684-L3692)

```diff
-         tier: Pw,
-         track: Uw,
-         reward: Fw,
-         tileState: Dw,
-         claiming: uw,
-         ownedSuperGems: jw,
-         hyperMark: pw,
-         final: ow,
-         onClaim: Lw
+         platform: DO,
+         link: MO,
+         editable: TO,
+         userContext: SO,
+         onLinksUpdated: LO
```

#### 328. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3696-L3708` → after: `L14652-L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14652-L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14652-L14663) · [Before (L3696-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3696-L3708)

```diff
-       } = (0, tw.F)();
-       return Fw ? (0, lw.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`,
-         children: (0, lw.jsx)(Ju.h, {
-           reward: Fw,
-           tileState: Dw,
-           track: Uw,
-           size: "large",
-           onClaim: () => {
-             Lw({
-               tier: Pw,
-               track: Uw
-             })
+       } = (0, IO.E)(), XO = EO[DO];
+       if (!MO && !TO) return null;
+ 
+       function pO() {
+         var OO;
+         if (!SO || !LO) return;
+         QO.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: XO.name
+             }
```

#### 329. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3710-L3716` → after: `L14665-L14677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14665-L14677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14665-L14677) · [Before (L3710-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3710-L3716)

```diff
-           claiming: uw,
-           hyperMark: pw,
-           ownedSuperGems: jw,
-           onPreview: () => {
-             (0, ru.h)(Fw, {
-               tier: Pw,
-               track: Uw
+           prefixText: HO.v[DO],
+           placeholderText: "playBloxd",
+           initialValue: null !== (OO = null === MO || void 0 === MO ? void 0 : MO.handle) && void 0 !== OO ? OO : "",
+           maxLength: 30,
+           submitText: "general:save",
+           secondaryButtonText: MO ? "general:remove" : void 0
+         }).getResult().then((async OO => {
+           if ("notificationTornDown" !== OO && null !== OO) try {
+             "submit" === OO.type ? await aO.d.setSocialLink(SO, DO, OO.value) : await aO.d.clearSocialLink(SO, DO), LO()
+           } catch (MO) {
+             console.error("Failed to update social link", MO), QO.NotificationProvider.showAlertPopup({
+               title: MO.errorMessageForUser,
+               confirmText: "general:ok"
```

#### 330. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3719-L3722` → after: `L14692-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14692-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14692-L14725) · [Before (L3719-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3719-L3722)

```diff
-           children: ow && (0, lw.jsx)("span", {
-             className: "SeasonPassTrackFinalRibbon",
-             children: Kw("seasonPass:finalReward")
-           })
+           href: MO.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, zO.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+             children: [(0, zO.jsx)(PO, {
+               platform: DO
+             }), (0, zO.jsx)("span", {
+               className: "PlayerProfileSocialLinkText",
+               children: (0, zO.jsx)("span", {
+                 className: "PlayerProfileSocialLinkName SmallTextBold",
+                 children: OO
+               })
+             })]
+           }), TO && (0, zO.jsx)(gO.b, {
+             as: "button",
+ ... (18 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3724-L3725` → after: `L14727-L14759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14727-L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14727-L14759) · [Before (L3724-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3724-L3725)

```diff
-       }) : (0, lw.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Uw}`
+       }
+       return (0, zO.jsxs)(gO.b, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": XO.color
+         },
+         ...(0, kO.kb)(),
+         onClick: () => {
+           pO()
+         },
+         children: [(0, zO.jsx)(PO, {
+           platform: DO
+ ... (17 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3734` → after: `L14765-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14765-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14765-L14768) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3734)

```diff
-         show: Pw
+         socialLinks: DO,
+         editable: MO = !1,
+         userContext: TO,
+         onLinksUpdated: SO
```

#### 333. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3736-L3743` → after: `L14770-L14784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14770-L14784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14770-L14784) · [Before (L3736-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3736-L3743)

```diff
-       const {
-         keys: Uw,
-         shownKey: Fw
-       } = (0, Fj.e)(Pw);
-       return (0, lw.jsx)(lw.Fragment, {
-         children: Uw.map((ww => (0, lw.jsx)(Ej, {
-           show: ww === Fw
-         }, ww)))
+       if (!MO && 0 === DO.length) return null;
+       const IO = new Map(DO.map((OO => [OO.platform, OO]))),
+         uO = MO ? HO.s : DO.map((OO => OO.platform));
+       return (0, zO.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, zO.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: uO.map((OO => (0, zO.jsx)(xO, {
+             platform: OO,
+             link: IO.get(OO),
+             editable: MO,
+             userContext: TO,
+             onLinksUpdated: SO
+           }, OO)))
+         })
```

#### 334. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3749` → after: `L14796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14796) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3749)

```diff
-         show: Pw
+         title: DO
```

#### 335. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3751-L3758` → after: `L14798-L14802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14798-L14802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14798-L14802) · [Before (L3751-L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3751-L3758)

```diff
-       const {
-         t: Uw
-       } = (0, tw.F)(), Dw = (0, FP.f)();
-       (0, Fw.useEffect)((() => Pw ? ru.e : void 0), [Pw]);
-       const [uw, jw] = (0, Gu.e)((ww => {
-         (0, Jw.reportAnalyticsClick)({
-           id: "season_pass.open",
-           value: ww
+       return (0, TO.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, TO.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: DO
```

#### 336. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3760-L3770` → after: `L14804-L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14804-L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14804-L14839) · [Before (L3760-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3760-L3770)

```diff
-       })), {
-         userContext: pw
-       } = (0, xw.b)(), ow = "loaded" === Dw.status ? Dw.view : "noSeason" === Dw.status ? null : (0, Cu.c)(pw.getPlayerRanks().includes("hyper"));
-       return (0, lw.jsxs)("div", {
-         className: "SeasonPassScreen",
-         style: Pw ? void 0 : Fj.c,
-         children: [null === ow && "loading" === Dw.status && (0, lw.jsx)(gP.d, {}), null === ow && "error" === Dw.status && (0, lw.jsx)(Zj, {}), "noSeason" === Dw.status && (0, lw.jsx)("div", {
-           className: "SeasonPassScreenNotice",
-           children: (0, lw.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: (0, Vw.d)(Uw)
+       })
+     }
+   },
+   38426: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       prefetchStoreOffers: () => IO
+     });
+     var TO = MO(13),
+       SO = MO(4652),
+       HO = MO(9918);
+ 
+     function IO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === TO.e.get("gameState");
+       (0, SO.m)(), OO && (0, HO.e)()
+     }
+   },
+ ... (20 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3772-L3779` → after: `L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR14841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L14841) · [Before (L3772-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3772-L3779)

```diff
-         }), null !== ow && (0, lw.jsx)(Wj, {
-           show: Pw,
-           view: ow,
-           claimingKeys: "loaded" === Dw.status ? Dw.claimingKeys : gj,
-           loadFailed: "error" === Dw.status,
-           tab: uw,
-           onTabChange: jw
-         })]
+         }, MO)))
```

#### 338. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3783-L3791` → after: `L15054-L15064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15054-L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15054-L15064) · [Before (L3783-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3783-L3791)

```diff
-     function Zj() {
-       const {
-         t: ww
-       } = (0, tw.F)();
-       return (0, lw.jsx)(Qj.e, {
-         message: ww("seasonPass:errorLoad"),
-         onRetry: () => {
-           FP.d.retry()
-         }
+     function zO(OO) {
+       return console.error("Error when trying to get with new name from DB", OO), {
+         outcome: "refused",
+         message: OO
+       }
+     }
+     async function EO(OO) {
+       const DO = await LO(OO, "/index/name/random", {});
+       return gO(DO) ? DO : "err" in DO ? zO(DO.err) : (OO.setPlayerName(DO.name), {
+         outcome: "changed",
+         name: DO.name
```

#### 339. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3794` → after: `L15067-L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15067-L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15067-L15106) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3794)

```diff
-     const gj = new Set;
+     async function PO(OO, DO) {
+       const MO = await LO(OO, "/index/name/update", {
+         name: DO
+       });
+       return gO(MO) ? MO : "err" in MO ? zO(MO.err) : MO.nameExists ? {
+         outcome: "taken"
+       } : (OO.setPlayerName(DO), {
+         outcome: "changed",
+         name: DO
+       })
+     }
+ 
+     function xO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const TO = 1 === DO ? 1 : 10 ** (DO - 1),
+         HO = String(TO + Math.floor(MO() * (10 ** DO - TO)));
+ ... (24 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L3797-L3875` → after: `L15109-L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15109-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15109-L15111) · [Before (L3797-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L3797-L3875)

```diff
-       let {
-         show: Pw,
-         view: Uw,
-         claimingKeys: Dw,
-         loadFailed: uw,
-         tab: jw,
-         onTabChange: pw
-       } = ww;
-       const ow = Uw.config.gifting,
-         Lw = null !== ow && "gifting" === jw,
-         Kw = Uw.config.tiers.filter((ww => "needsHyper" === Uw.tileState({
-           tier: ww.tier,
-           track: "hyper"
-         }))).length,
-         tw = Dw.size > 0,
-         ew = (0, tj.y)(),
- ... (63 more removed lines; see GitHub link above)
+       SO = null === OO ? null : {
+         ...OO
+       }
```

#### 341. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4004-L4219` → after: `L15114-L15124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15114-L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15114-L15124) · [Before (L4004-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4004-L4219)

```diff
-         function sP() {
-           DP.b.back()
-         }(0, Fw.useEffect)((() => DP.b.registerStepBack((() => !!nP() || !!Cw && (gP(), !0)))), [nP, Cw]);
-         const aP = (0, Fw.useMemo)((() => "inGame" === Pw ? {
-             text: ww("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, zw.b)()
-             }
-           } : (0, ew.isDiscordClient)() ? {
-             text: ww("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, Qw.n)()
-             }
-           } : null), [Pw, ww]),
-           AP = hP && !Uw,
-           lP = "inGame" !== Pw,
- ... (200 more removed lines; see GitHub link above)
+     function IO(OO) {
+       return null === SO ? OO : {
+         horizontal: Math.min(OO.horizontal, SO.horizontal),
+         vertical: Math.min(OO.vertical, SO.vertical)
+       }
+     }
+ 
+     function uO(OO) {
+       const [DO, MO] = (0, TO.e)(OO);
+       return null === SO ? [DO, MO] : [Math.max(OO[0], Math.min(DO, SO.horizontal)), Math.max(OO[1], Math.min(MO, SO.vertical))]
+     }
```

#### 342. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4221` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15126) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4221)

```diff
-   12807: (ww, Pw, Uw) => {
+   38877: (OO, DO, MO) => {
```

#### 343. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4224-L4225` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15129) · [Before (L4224-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4224-L4225)

```diff
-       c: () => sw,
-       d: () => aw
+       c: () => kO
```

#### 344. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4227-L4268` → after: `L15131-L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15131-L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15131-L15134) · [Before (L4227-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4227-L4268)

```diff
-     var Fw = Uw(2629),
-       Dw = Uw(2683),
-       uw = Uw(4357),
-       jw = Uw(4321),
-       pw = Uw(4367),
-       ow = Uw(4441),
-       Lw = Uw(4314),
-       Kw = Uw(4334),
-       tw = Uw(4325),
-       ew = Uw(4359);
-     const Qw = {
-         ...Lw.y,
-         hudId: "tasks"
-       },
-       hw = {
-         ...Lw.l,
- ... (26 more removed lines; see GitHub link above)
+     var TO = MO(13);
+     const SO = 24,
+       HO = "farNametags",
+       IO = 1e5;
```

#### 345. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4271-L4281` → after: `L15137-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15137-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15137-L15138) · [Before (L4271-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4271-L4281)

```diff
-       return function(ww, Pw) {
-         const Uw = [...ww, ...Pw];
-         return (0, ow.G)(pw.F).flatMap((ww => Uw.filter((Pw => Pw.hudId === ww))))
-       }(function() {
-         const ww = !!(0, tw.n)("canCustomiseChar"),
-           Pw = [];
-         return (0, Lw.F)() && Pw.push(Qw), ww && Pw.push(hw), Pw.push(Ew, Zw), Pw
-       }(), function() {
-         const ww = (0, Dw.h)("connectedGame", ew.c);
-         return (0, uw.b)() ? [gw] : ww ? [Ww] : []
-       }())
+       var OO;
+       return null === (OO = TO.e.get("showDistantNametags")) || void 0 === OO || OO
```

#### 346. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4285-L4286` → after: `L15142-L15147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15142-L15147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15142-L15147) · [Before (L4285-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4285-L4286)

```diff
-       const ww = sw();
-       return pw.F.filter((Pw => !ow.m.has(Pw) || ww.some((ww => ww.hudId === Pw))))
+       var OO;
+       return null !== (OO = function() {
+         const OO = new URLSearchParams(window.location.search).get(HO),
+           DO = null === OO || "" === OO ? NaN : Number(OO);
+         return Number.isFinite(DO) && DO >= 0 ? Math.min(DO, IO) : null
+       }()) && void 0 !== OO ? OO : uO() ? 0 : SO
```

#### 347. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4291-L4292` → after: `L15415-L15416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15415-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15415-L15416) · [Before (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4291-L4292)

```diff
-         rightOfCamera: (0, Kw.d)() ? Lw.w : null,
-         leftEnd: null === (0, Lw.B)() ? null : nw
+         threshold: Number(DO),
+         suffix: MO
```

#### 348. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4295` → after: `L15494-L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15494-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/258.js#L15494-L15495) · [Before (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/258.js#L4295)

```diff
-   }
+   },
+   39094: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/259.js#L4-L891) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   12933: (ww, Pw, Uw) => {
+   43714: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => zD
+     });
+     MO(7846), MO(9531), MO(9512);
+     var TO = MO(63),
+       SO = MO(1489),
+       HO = MO(7753),
+       IO = MO(1844),
+       uO = MO(1951),
+       kO = MO(2005),
+       aO = MO(1940),
+       QO = MO(2028),
+       LO = MO(9523),
+       gO = MO(7836),
+       zO = MO(9543),
+ ... (872 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L7` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/259.js#L893) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/259.js#L6-L7)

```diff
-       b: () => Dw,
-       c: () => uw
+       e: () => HO
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L9-L1526` → after: `L895-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L895-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/259.js#L895-L908) · [Before (L9-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/259.js#L9-L1526)

```diff
-     var Fw = Uw(12857);
-     const Dw = "Air",
-       uw = Object.freeze(new Fw.g(Dw, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   30518: ww => {
-     ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
-   36970: ww => {
-     ww.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
-   },
-   36979: ww => {
-     ww.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
-   },
-   30524: ww => {
-     ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
-   },
- ... (1502 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(2136);
+ 
+     function HO() {
+       const [OO, DO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         let OO = !0;
+         return (0, SO.d)().then((() => {
+           OO && DO(!0)
+         })), () => {
+           OO = !1
+         }
+       }), []), OO
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4-L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/260.js#L4-L2114) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   38174: (ww, Pw, Uw) => {
+   13239: (OO, DO) => {
+     DO.discordURLBuilder = function(OO) {
+       var DO;
+       const MO = (null === (DO = null === window || void 0 === window ? void 0 : window.location) || void 0 === DO ? void 0 : DO.hostname) || "localhost",
+         TO = OO.hostname.split("."),
+         SO = !OO.hostname.includes("trycloudflare.com") && !OO.hostname.includes("discordsays.com") && TO.length > 2 ? `/${TO[0]}` : "";
+       return OO.pathname.startsWith("/.proxy") ? `${OO.protocol}//${MO}${SO}${OO.pathname}${OO.search}` : `${OO.protocol}//${MO}/.proxy/colyseus${SO}${OO.pathname}${OO.search}`
+     }
+   },
+   13229: (OO, DO, MO) => {
+     var TO, SO, HO, IO, uO = MO(13127),
+       kO = MO(13232),
+       aO = MO(13199);
+     TO = new WeakMap, SO = new WeakMap, HO = new WeakMap, IO = new WeakMap, DO.Auth = class {
+       constructor(OO) {
+         this.http = OO, this.settings = {
+ ... (2095 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L8` → after: `L2116-L4666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L2116-L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/260.js#L2116-L4666) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/260.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => Fw,
-       textureAnimationData: () => Dw.r,
-       textureNameToIndex: () => Dw.s
+       $changes: () => PO,
+       $childType: () => xO,
+       $decoder: () => QO,
+       $deleteByIndex: () => zO,
+       $encoder: () => aO,
+       $filter: () => LO,
+       $getByIndex: () => gO,
+       $numFields: () => RO,
+       $refId: () => uO,
+       $track: () => kO,
+       $values: () => ZO,
+       ArraySchema: () => MT,
+       Callbacks: () => MS,
+       ChangeTree: () => yM,
+       CollectionSchema: () => HT,
+       Decoder: () => oT,
+ ... (2535 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L10-L11` → after: `L4668-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4668-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/260.js#L4668-L7240) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/260.js#L10-L11)

```diff
-     const Fw = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ww => [ww, `${ww}_block`])));
-     var Dw = Uw(12813)
+     class HT {
+       [PO];
+       [uO];
+       [xO];
+       $items = new Map;
+       deletedItems = {};
+       $refId = 0;
+       _stream;
+       get maxPerTick() {
+         return this._stream?.maxPerTick ?? 32
+       }
+       set maxPerTick(OO) {
+         (this._stream ??= AD()).maxPerTick = OO
+       }
+       get priority() {
+         return this._stream?.priority
+ ... (2557 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L13-L16` → after: `L7242-L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L7242-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/260.js#L7242-L7276) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/260.js#L13-L16)

```diff
-   12933: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Dw,
-       c: () => uw
+   13127: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       __addDisposableResource: () => lO,
+       __assign: () => HO,
+       __asyncDelegator: () => AO,
+       __asyncGenerator: () => sO,
+       __asyncValues: () => RO,
+       __await: () => UO,
+       __awaiter: () => EO,
+       __classPrivateFieldGet: () => WO,
+       __classPrivateFieldIn: () => NO,
+       __classPrivateFieldSet: () => fO,
+       __createBinding: () => xO,
+       __decorate: () => uO,
+       __disposeResources: () => qO,
+       __esDecorate: () => aO,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L18-L20` → after: `L7278-L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L7278-L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/260.js#L7278-L7785) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/260.js#L18-L20)

```diff
-     var Fw = Uw(12857);
-     const Dw = "Air",
-       uw = Object.freeze(new Fw.g(Dw, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var TO = function(OO, DO) {
+       return TO = Object.setPrototypeOf || {
+         __proto__: []
+       }
+       instanceof Array && function(OO, DO) {
+         OO.__proto__ = DO
+       } || function(OO, DO) {
+         for (var MO in DO) Object.prototype.hasOwnProperty.call(DO, MO) && (OO[MO] = DO[MO])
+       }, TO(OO, DO)
+     };
+ 
+     function SO(OO, DO) {
+       if ("function" !== typeof DO && null !== DO) throw new TypeError("Class extends value " + String(DO) + " is not a constructor or null");
+ 
+       function MO() {
+         this.constructor = OO
+ ... (492 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L378` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/261.js#L4-L17) · [Before (L4-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/261.js#L4-L378)

```diff
-   42870: (ww, Pw, Uw) => {
-     var Fw = Uw(42874);
- 
-     function Dw(ww) {
-       for (var Pw, Uw, Dw = 0, uw = ww.length, jw = 0; jw < ww.length;) {
-         for (Pw = ww[jw], Uw = 0; jw < uw && ww[jw] === Pw;) ++jw, ++Uw;
-         Dw += Fw.log2(Uw) / 7 | 0, Dw += Fw.log2(Pw >>> 0) / 7 | 0, Dw += 2
-       }
-       return Dw
-     }
-     Pw.size = Dw, Pw.encode = function(ww, Pw) {
-       Pw || (Pw = new Uint8Array(Dw(ww)));
-       for (var Uw, Fw, uw = 0, jw = Pw.length, pw = 0; pw < ww.length;) {
-         for (Uw = ww[pw], Fw = 0; pw < ww.length && ww[pw] === Uw;) ++pw, ++Fw;
-         for (; uw < jw && Fw >= 128;) Pw[uw++] = 128 + (127 & Fw), Fw >>>= 7;
-         if (uw >= jw) throw new Error("RLE buffer overflow");
- ... (359 more removed lines; see GitHub link above)
+   13250: (OO, DO, MO) => {
+     MO.r(DO);
+     var TO = MO(7799),
+       SO = MO(13258),
+       HO = MO(13260),
+       IO = MO(2229);
+     let uO = null;
+     (0, IO.b)((OO => {
+       uO ??= new TO.Howl({
+         src: [...(0, HO.x)("uiClick").src]
+       });
+       const DO = uO.play(SO.e);
+       (0, SO.h)(uO, .5 * OO, DO)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6647` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4-L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L4-L6647)

```diff
-   41815: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Hw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(5559),
-       pw = Uw(25),
-       ow = Uw(3167),
-       Lw = Uw(5367),
-       Kw = Uw(2675),
-       tw = Uw(18),
-       ew = Uw(2581),
-       Qw = Uw(41822),
-       hw = Uw(4118),
- ... (6628 more removed lines; see GitHub link above)
+   13260: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6929-L6932` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L8-L10) · [Before (L6929-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6929-L6932)

```diff
-       k: () => Yw,
-       m: () => qw,
-       p: () => Aw,
-       r: () => zw,
+       l: () => ED,
+       o: () => LD,
+       s: () => PD,
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6934-L6945` → after: `L12-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L12-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L12-L71) · [Before (L6934-L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6934-L6945)

```diff
-       x: () => Hw
-     });
-     var Fw = Uw(36);
-     const Dw = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       uw = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       jw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       pw = uw.filter((ww => "docsButton" !== ww)),
-       ow = jw.filter((ww => "aiHelperButton" !== ww)),
-       Lw = "codeEditorTutorials",
+       v: () => ZD,
+       x: () => gD,
+       B: () => XD
+     });
+     const TO = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       SO = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       HO = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       IO = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       uO = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       kO = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       aO = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       QO = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       LO = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       gO = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       zO = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       EO = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6947-L6948` → after: `L73-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L73-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L73-L126) · [Before (L6947-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6947-L6948)

```diff
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
+         ambient: TO,
+         cars: SO,
+         crowd: HO,
+         customGame_horror: IO,
+         dig: uO,
+         fire: kO,
+         fishing: aO,
+         gameStart: QO,
+         gunMisc: LO,
+         gunPistol: gO,
+         gunRifle: zO,
+         gunSemiAutomatic: EO,
+         gunShotgun: PO,
+         gunSubmachineGun: xO,
+         liquid: XO,
+         mobBear: pO,
+ ... (38 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6950-L6979` → after: `L128-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L128-L142) · [Before (L6950-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6950-L6979)

```diff
-       tw = {
-         welcome: "welcomeComplete",
-         docsOverview: "docsOverviewComplete",
-         aiHelperOverview: "aiHelperOverviewComplete"
-       };
-     let ew = null,
-       Qw = null;
-     const hw = new Set,
-       Ew = new Set;
-     let Zw = null;
-     const gw = new Set,
-       Ww = new Set;
- 
-     function nw() {
-       Ww.forEach((ww => {
-         ww()
- ... (14 more removed lines; see GitHub link above)
+       kD = new Map;
+     for (const [KD, {
+         sounds: UD
+       }] of Object.entries(uD))
+       for (const [OO, DO] of Object.entries(UD)) {
+         const MO = kD.get(OO);
+         if (void 0 !== MO) throw new Error(`duplicate sound name ${OO} in ${MO.group} and ${KD}`);
+         const TO = DO.src.map((OO => HD.clientSideServerUrls.staticUrl + OO));
+         kD.set(OO, {
+           group: KD,
+           file: {
+             ...DO,
+             src: TO
+           }
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6981-L6982` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L144-L147) · [Before (L6981-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6981-L6982)

```diff
-       return ew
-     }
+     const aD = new Map([...ID].map((OO => {
+       const DO = Object.keys(uD).filter((DO => DO.startsWith(OO) && /^[A-Z]/.test(DO.slice(OO.length))));
+       return [OO, DO]
+     })));
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6985-L6989` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L150-L152) · [Before (L6985-L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6985-L6989)

```diff
-       const Pw = sw();
-       Pw[ww] || (ew = {
-         ...Pw,
-         [ww]: !0
-       }, Fw.h.setItem(Lw, ew))
+       const DO = kD.get(OO);
+       if (void 0 === DO) throw new Error(`Invalid sound name ${OO} (not in any sound group)`);
+       return DO
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6993` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L156) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6993)

```diff
-       return "docsOverview" === ww ? uw : "aiHelperOverview" === ww ? jw : Qw ? Dw[Qw] : []
+       return QD(OO).group
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6997` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L160) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L6997)

```diff
-       return ("worldCodeButton" !== ww || !sw().worldCodeIntroShown) && !gw.has(ww)
+       return QD(OO).file
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7001-L7002` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L164) · [Before (L7001-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7001-L7002)

```diff
-       var Pw;
-       return (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww ? Zw.stepsDone : hw
+       return kD.has(OO)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7006-L7011` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L168) · [Before (L7006-L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7006-L7011)

```diff
-       if (! function(ww) {
-           return Zw ? Zw.name === ww : "welcome" === ww
-         }(ww) || !lw(Pw) || dw(ww).has(Pw)) return !1;
-       if (Zw) return !0;
-       const Uw = Kw[Pw];
-       return Uw ? !sw()[Uw] || Ew.has(Pw) : !sw()[tw[ww]]
+       return PD(OO).includes(DO)
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7015-L7016` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L172-L173) · [Before (L7015-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7015-L7016)

```diff
-       var Pw;
-       return null !== (Pw = Aw(ww).find((Pw => Hw(ww, Pw)))) && void 0 !== Pw ? Pw : null
+       if (!(OO in uD)) throw new Error(`Invalid sound group ${OO}`);
+       return Object.keys(uD[OO].sounds)
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7020-L7021` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L178-L179) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7020-L7021)

```diff
-       var Pw;
-       aw(tw[ww]), (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww && (Zw = null)
+       let DO = xD.get(OO);
+       return void 0 === DO && (DO = [...kD.keys()].filter((DO => DO.startsWith(OO))), xD.set(OO, DO)), DO
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7034-L7196` → after: `L186-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L186-L193) · [Before (L7034-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7034-L7196)

```diff
-         Fw = dw(ww);
-       for (let Dw = Uw.indexOf(Pw) - 1; Dw >= 0; Dw--)
-         if (Fw.has(Uw[Dw]) && lw(Uw[Dw])) return Uw[Dw];
-       return null
-     }
- 
-     function Bw(ww, Pw) {
-       return null !== fw(ww, Pw)
-     }
- 
-     function zw(ww, Pw) {
-       const Uw = fw(ww, Pw);
-       Uw && (dw(ww).delete(Uw), nw())
-     }
- 
-     function Yw(ww) {
- ... (147 more removed lines; see GitHub link above)
+         MO = DO[Math.floor(Math.random() * DO.length)];
+       if (DO.length > 1) {
+         const DO = function(OO, DO) {
+           const MO = `${DO}\n${OO}`;
+           let TO = wD.get(MO);
+           return void 0 === TO && (TO = XD(OO).filter((OO => kD.get(OO).group === DO)), wD.set(MO, TO)), TO
+         }(OO, kD.get(MO).group);
+         DO.length > 1 ? pD.set(MO, DO) : pD.delete(MO)
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7198-L7225` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L195) · [Before (L7198-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7198-L7225)

```diff
-     };
- 
-     function Aw(ww, Pw) {
-       const {
-         numLines: Uw,
-         charsPerLine: Fw
-       } = aw[Pw];
-       return lw(ww, Uw, Fw, !1)
-     }
- 
-     function lw(ww, Pw, Uw, Fw, Dw) {
-       (Dw || Fw) && (ww = ww.slice(0, null !== Dw && void 0 !== Dw ? Dw : Pw * Uw));
-       const uw = ww.split("\n");
-       if (uw.length > Pw && uw.splice(Pw, uw.length - Pw), !Fw)
-         for (let jw = 0; jw < uw.length; jw++) {
-           const ww = uw[jw];
- ... (12 more removed lines; see GitHub link above)
+       return MO
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7322-L7334` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L199) · [Before (L7322-L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7322-L7334)

```diff
-       const Pw = [],
-         Uw = new Set,
-         Fw = ww => {
-           if (Uw.has(ww)) return;
-           const Dw = pw[ww];
-           if (Dw) {
-             Uw.add(ww);
-             for (const ww of Dw.dependencies) Fw(ww);
-             Pw.push(ww)
-           }
-         };
-       for (const Dw of ww) Fw(Dw);
-       return Pw
+       return pD.get(OO)
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7337` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L202) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7337)

```diff
-   42167: (ww, Pw, Uw) => {
+   13258: (OO, DO, MO) => {
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7340-L7347` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L205-L206) · [Before (L7340-L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7340-L7347)

```diff
-       g: () => pw,
-       k: () => jw,
-       n: () => uw,
-       o: () => Lw,
-       r: () => Kw,
-       s: () => hw,
-       u: () => Qw,
-       y: () => ew
+       h: () => SO,
+       k: () => IO
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7349-L7368` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L208) · [Before (L7349-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7349-L7368)

```diff
-     var Fw = Uw(824);
-     const Dw = ["quickjs", "ses"];
- 
-     function uw(ww) {
-       return Dw.includes(ww)
-     }
- 
-     function jw(ww) {
-       return ww === Fw.g || ww === Fw.j
-     }
- 
-     function pw(ww, Pw) {
-       return ww === Fw.g && Pw === Fw.j || ww === Fw.j && Pw === Fw.g
-     }
- 
-     function ow(ww) {
- ... (4 more removed lines; see GitHub link above)
+     const TO = "__default";
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7371-L7383` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L211-L215) · [Before (L7371-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7371-L7383)

```diff
-       const Fw = `${Pw}/`;
-       return ww.filter((ww => ww.startsWith(Fw))).map((ww => [ww, `${Uw}/${ww.slice(Fw.length)}`]))
-     }
- 
-     function Kw(ww, Pw) {
-       let Uw = 0;
-       for (const [Fw, Dw] of Object.entries(ww)) Fw !== Pw && (Uw += Dw.length);
-       return Uw
-     }
-     const tw = "@plugins/";
- 
-     function ew(ww) {
-       return `${tw}${ww}`
+       OO.volume(DO, MO);
+       if (!(DO >= 0 && DO <= 1)) return;
+       if (!("loaded" !== OO.state() || OO._playLock)) return;
+       const TO = OO._soundById(MO);
+       TO && (TO._volume = DO)
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7387-L7416` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L220-L229) · [Before (L7387-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7387-L7416)

```diff
-       return `/node_modules/@plugins/${ww}/${Pw}`
-     }
- 
-     function hw(ww) {
-       if (!ww.startsWith(tw)) return null;
-       const Pw = ww.slice(tw.length);
-       return function(ww) {
-         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ww)
-       }(Pw) ? Pw : null
-     }
-   },
-   42170: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => pw,
-       f: () => Dw,
-       i: () => jw,
- ... (14 more removed lines; see GitHub link above)
+       const MO = () => {
+         if (function(OO) {
+             return "loaded" === OO.state() && !OO.playing() && !OO._playLock
+           }(OO)) {
+           for (const DO of HO) OO.off(DO, MO);
+           OO.unload(), null === DO || void 0 === DO || DO()
+         }
+       };
+       for (const TO of HO) OO.on(TO, MO);
+       MO()
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L7418-L7419` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/262.js#L231) · [Before (L7418-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/262.js#L7418-L7419)

```diff
-   },
-   41839: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   37978: (ww, Pw, Uw) => {
+   13267: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => pw,
-       updateLogsData: () => jw
+       openRankBenefitPopup: () => rO
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L2928` → after: `L8-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/263.js#L8-L230) · [Before (L9-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/263.js#L9-L2928)

```diff
-     var Fw = Uw(229),
-       Dw = Uw(459);
-     const uw = "\xa0\xa0\xa0\xa0",
-       jw = [{
-         author: "Slushie",
-         date: new Date("2026-12-16T15:45:00Z"),
-         title: "SuperGem Gift Cards \ud83c\udf81",
-         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
-         image: "gift_cards.jpg",
-         onClickImage: {
-           type: "custom",
-           id: "giftCards"
-         },
-         callToAction: {
-           color: "gold",
-           label: "See gift cards",
- ... (2904 more removed lines; see GitHub link above)
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(4133),
+       uO = MO(4636),
+       kO = MO(647),
+       aO = MO(2056),
+       QO = MO(1960),
+       LO = MO(2685),
+       gO = MO(4792),
+       zO = MO(1609),
+       EO = MO(1489),
+       PO = MO(1804),
+       xO = MO(4571),
+       XO = MO(1809),
+       pO = MO(4645),
+ ... (207 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2931-L2934` → after: `L233-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L233-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/263.js#L233-L273) · [Before (L2931-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/263.js#L2931-L2934)

```diff
-       const Pw = Date.now();
-       let Uw = null;
-       for (const Fw of jw) Fw.date.getTime() > Pw || void 0 !== Fw.showIf || ww && !ww(Fw) || (!Uw || Fw.date.getTime() > Uw.date.getTime()) && (Uw = Fw);
-       return Uw
+       if ("object" !== typeof OO || null === OO) return null;
+       const {
+         benefit: DO,
+         titleKey: MO,
+         textKey: TO,
+         params: IO,
+         lapsed: kO,
+         textKeyNoPurchase: aO,
+         details: QO,
+         noteKey: LO,
+         onlyWhereSold: gO,
+         limitLine: zO
+       } = OO;
+       if (EO = DO, !SO.includes(EO) || "string" !== typeof MO || "string" !== typeof TO || "boolean" !== typeof kO) return null;
+       var EO;
+       const PO = {};
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [264];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   37987: (ww, Pw, Uw) => {
+   13267: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L6)

```diff
-       logProfilePictureLayerFailure: () => uw
+       openRankBenefitPopup: () => rO
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L9` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L8-L42) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L8-L9)

```diff
-     var Fw = Uw(1647),
-       Dw = Uw(37991);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(4133),
+       uO = MO(4636),
+       kO = MO(647),
+       aO = MO(2056),
+       QO = MO(1960),
+       LO = MO(2685),
+       gO = MO(4792),
+       zO = MO(1609),
+       EO = MO(1489),
+       PO = MO(1804),
+       xO = MO(4571),
+       XO = MO(1809),
+       pO = MO(4645),
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L11-L18` → after: `L44-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L44-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L44-L165) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L11-L18)

```diff
-     function uw(ww, Pw, Uw, uw) {
-       (0, Fw.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: ww,
-         src: Pw,
-         outcome: Uw,
-         failures: String(uw),
-         ...(0, Dw.deviceLogFields)()
+     function hO(OO) {
+       var DO, MO;
+       let {
+         popup: TO,
+         placement: yO,
+         closePopup: iO
+       } = OO;
+       const {
+         t: YO
+       } = (0, EO.E)(), {
+         userContext: WO
+       } = (0, ZO.d)(), NO = (0, sO.f)(), hO = WO.getPlayerRanks().includes(kO.d.rank), rO = (0, HO.useRef)(hO), [cO, JO] = (0, HO.useState)(LO.subscriptionsSold), BO = NO && (0, LO.subscriptionsSold)() && cO, mO = null !== (DO = TO.noteKey) && void 0 !== DO ? DO : NO ? function(O … [truncated]
+         return "homes" !== OO.benefit ? null : "rankBenefit:homeLockedTitle" === OO.titleKey ? "rankBenefit:homeLockedHint" : OO.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(TO) : null, FO = NO && (0, aO.i)(kO.d.id, Date.now()), tO = (0, UO.j)(FO && BO), oO = (0, UO.f)(NO), vO = function(OO, DO) {
+         return null === DO ? `rankBenefitPopup:${OO}` : `rankBenefitPopup:${OO}:${DO}`
+       }(TO.benefit, yO), VO = NO ? BO || !FO ? "cancel" : "content" : "confirm";
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L30-L39` → after: `L170-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L170-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/264.js#L170-L217) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/264.js#L30-L39)

```diff
-       return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
-     }
- 
-     function jw() {
-       var ww;
-       return {
-         gpu: null !== (ww = (0, Dw.v)()) && void 0 !== ww ? ww : "unknown",
-         deviceMemory: uw((0, Fw.o)()),
-         cores: uw(navigator.hardwareConcurrency)
-       }
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const MO = function(OO, DO, MO) {
+         return null !== DO || OO.onlyWhereSold && !MO() ? void 0 !== OO.limitLine && DO !== OO.benefit ? {
+           kind: "line",
+           line: OO.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(OO, NO, sO.b);
+       if ("open" !== MO.kind) return void("line" === MO.kind && function(OO) {
+         var DO;
+         YO.d.addMessage({
+           content: [OO]
+         });
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L12` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/265.js#L4-L25) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/265.js#L4-L12)

```diff
-   37991: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       deviceLogFields: () => jw
-     });
-     var Fw = Uw(3135),
-       Dw = Uw(997);
- 
-     function uw(ww) {
-       return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
+   42227: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => pO,
+       i: () => XO,
+       l: () => PO,
+       m: () => xO
+     });
+     var TO = MO(42234);
+     const SO = "Plugin|SeasonPass|RewardsCredited",
+       HO = 40;
+     const IO = "Plugin|CreatorPurchases";
+     var uO = MO(13275),
+       kO = MO(42236),
+       aO = MO(4418),
+       QO = MO(2601),
+       LO = MO(1779),
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L18-L20` → after: `L176-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L176-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/265.js#L176-L195) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/265.js#L18-L20)

```diff
-         gpu: null !== (ww = (0, Dw.v)()) && void 0 !== ww ? ww : "unknown",
-         deviceMemory: uw((0, Fw.o)()),
-         cores: uw(navigator.hardwareConcurrency)
+         benefit: DO,
+         titleKey: MO,
+         textKey: TO,
+         params: PO,
+         lapsed: kO,
+         ..."string" === typeof aO ? {
+           textKeyNoPurchase: aO
+         } : {},
+         ...xO.length > 0 ? {
+           details: xO
+         } : {},
+         ..."string" === typeof LO ? {
+           noteKey: LO
+         } : {},
+         ...!0 === gO ? {
+           onlyWhereSold: gO
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [265, 266];
+ export const ids = [266];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   55341: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       CharacterPreview: () => Aw
+   41874: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => AO
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L8)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10-L22` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L11-L28) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L10-L22)

```diff
-       uw = Uw(76),
-       jw = Uw(5645),
-       pw = Uw(824),
-       ow = Uw(4619),
-       Lw = Uw(4905),
-       Kw = Uw(38831),
-       tw = Uw(5600),
-       ew = Uw(4822),
-       Qw = Uw(1647),
-       hw = Uw(4898),
-       Ew = Uw(4912),
-       Zw = Uw(37991),
-       gw = Uw(1428);
+       IO = MO(5498),
+       uO = MO(18),
+       kO = MO(3119),
+       aO = MO(5316),
+       QO = MO(2650),
+       LO = MO(13),
+       gO = MO(2558),
+       zO = MO(41879),
+       EO = MO(3994),
+       PO = MO(5443),
+       xO = MO(4872),
+       XO = MO(4860),
+       pO = MO(4853),
+       wO = MO(6593),
+       CO = MO(41887),
+       ZO = MO(3096),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L24` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L30-L39) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L24)

```diff
-     function Ww(ww, Pw, Uw, Fw) {
+     function sO(OO) {
+       for (let MO = OO.length - 1; MO >= 0; MO--) {
+         const TO = "string" === typeof(DO = OO[MO]) ? DO : "str" in DO && "string" === typeof DO.str ? DO.str : "";
+         if ("" !== TO.trim()) return TO
+       }
+       var DO;
+       return ""
+     }
+ 
+     function AO(OO) {
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L26-L27` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L41-L42) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L26-L27)

```diff
-         framing: Dw,
-         owner: uw
+         messages: DO,
+         reportedPlayers: MO
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L29-L40` → after: `L44-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L44-L49) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L29-L40)

```diff
-       try {
-         (0, Qw.logClientErrorFromEveryPage)(Pw, {
-           site: "characterPreview",
-           step: ww,
-           framing: Dw,
-           owner: uw,
-           client: Kw.e.client(),
-           ...null === Fw || void 0 === Fw ? void 0 : Fw()
-         })
-       } catch (jw) {
-         console.warn("Failed to log the character preview's failure", jw)
-       }
+       return (0, UO.jsx)(UO.Fragment, {
+         children: DO.map((OO => (0, UO.jsx)(RO, {
+           message: OO,
+           reportedPlayers: MO
+         }, OO.clientChatMsgId)))
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L42-L173` → after: `L51-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L51-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L51-L104) · [Before (L42-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L42-L173)

```diff
-     const nw = new Set;
-     let sw = null;
-     const aw = [],
-       Aw = (0, uw.memo)((0, uw.forwardRef)((function(ww, Pw) {
-         let {
-           onReady: Uw,
-           onDrawn: Fw,
-           onLateDrawn: Qw,
-           onSetupFailed: Aw,
-           owner: lw = "other",
-           framing: dw = "player",
-           forcedCosmetics: Hw,
-           Sp: qw,
-           emotePlaySeq: Mw,
-           turntableFromYaw: mw = null,
-           nametag: fw,
- ... (116 more removed lines; see GitHub link above)
+     const RO = (0, TO.memo)((function(OO) {
+       var DO;
+       let {
+         message: MO,
+         reportedPlayers: SO
+       } = OO;
+       const AO = (0, TO.useRef)(null),
+         [RO] = (0, TO.useState)(ZO.k),
+         {
+           author: jO
+         } = MO,
+         eO = null === jO || void 0 === jO ? void 0 : jO.id,
+         yO = null !== (DO = null === jO || void 0 === jO ? void 0 : jO.name) && void 0 !== DO ? DO : void 0,
+         iO = (0, QO.e)(yO),
+         YO = null !== jO && void 0 !== jO && jO.profileEffect ? EO.f[jO.profileEffect] : void 0,
+         WO = null !== jO && !jO.local,
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L175-L177` → after: `L106-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L106-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L106-L152) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L175-L177)

```diff
-             resetCamera() {
-               var ww;
-               null === (ww = vw.current) || void 0 === ww || ww.resetCamera()
+             serverChatMsgId: fO
+           })
+         }
+       });
+       const cO = WO && void 0 !== yO ? (0, wO.d)(dO, yO, lO) : [];
+       return (0, UO.jsxs)("div", {
+         ref: AO,
+         className: HO()("MessageWrapper", {
+           ChatMsgSelectWrapper: eO,
+           Still: RO
+         }),
+         "data-replay-hidden": MO.hiddenFromReplay ? "" : void 0,
+         onContextMenu: NO ? OO => {
+           (0, xO.h)(AO, OO, {
+             ...(0, PO.j)(eO, yO),
+             showLocation: !1,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L179-L181` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L154-L156) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L179-L181)

```diff
-             setOrbit(ww) {
-               var Pw;
-               null === (Pw = vw.current) || void 0 === Pw || Pw.setOrbit(ww)
+             analyticsClick: {
+               id: "social.add_friend",
+               value: "chat"
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L183-L189` → after: `L158-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L158-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L158-L221) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L183-L189)

```diff
-             turnCamera(ww) {
-               var Pw;
-               const Uw = Lw.c[dw];
-               null === (Pw = vw.current) || void 0 === Pw || Pw.setOrbit({
-                 ...Uw,
-                 yaw: Uw.yaw + ww
-               })
+             show: NO && "blocked" !== dO
+           }]
+         }), (0, UO.jsx)(gO.d, {
+           text: MO.content,
+           friendBadgeFor: iO ? yO : void 0
+         }, MO.clientChatMsgId)]
+       }, MO.clientChatMsgId)
+     }))
+   },
+   42218: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CodeEditor: () => IS
+     });
+     var TO = MO(63),
+       SO = MO(18),
+       HO = MO(1926),
+ ... (48 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L193` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L223-L224) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L191-L193)

```diff
-             async ensureReadyForCapture(ww) {
-               var Pw;
-               await (null === (Pw = vw.current) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
+             onMouseEnter: () => {
+               SO(OO.playerId)
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L195-L197` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L226-L227) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L195-L197)

```diff
-             getDevTools() {
-               var ww;
-               return null !== (ww = vw.current) && void 0 !== ww && ww.isReady() ? vw.current.dev : null
+             onMouseLeave: () => {
+               SO(null)
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L199-L267` → after: `L229-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L229-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L229-L293) · [Before (L199-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L199-L267)

```diff
-             hideNametag() {
-               var ww;
-               return FP.current++, null === (ww = vw.current) || void 0 === ww || ww.setNametag(null), () => {
-                 var ww, Pw;
-                 (FP.current--, 0 === FP.current) && (null === (ww = vw.current) || void 0 === ww || ww.setNametag(null !== (Pw = wP.current) && void 0 !== Pw ? Pw : null))
-               }
-             }
-           }
-         }), [Hw, dw, aP]), (0, uw.useEffect)((() => {
-           const ww = tw.b.register(lw);
-           let Pw = !0;
-           const Uw = ww => {
-             const Uw = vw.current,
-               Fw = Kw.e.openCharacter(iw.current, dw);
-             if (vw.current = Fw, sw = Fw, Uw) {
-               Uw.close();
- ... (53 more removed lines; see GitHub link above)
+             children: [(0, NO.jsx)(fO.e, {
+               cosmetics: IO
+             }), MO === OO.playerId && (0, NO.jsx)("div", {
+               className: "PresenceTooltip",
+               style: {
+                 backgroundColor: OO.colour
+               },
+               children: OO.playerName
+             })]
+           }, OO.playerId)
+         }))
+       })
+     }
+     var dO = MO(1086),
+       qO = MO(42248),
+       hO = MO(41879),
+ ... (49 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L269-L280` → after: `L295-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L295-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L295-L317) · [Before (L269-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L269-L280)

```diff
-           yw.current = {
-             ...Hw
-           }, DP.current = !0, aP()
-         }), [Hw, Rw, aP]), (0, uw.useEffect)((() => {
-           Jw && vw.current.playEmote(null !== qw && void 0 !== qw ? qw : null)
-         }), [qw, Mw, Jw]), (0, uw.useEffect)((() => {
-           Jw && 0 === FP.current && vw.current.setNametag(null !== fw && void 0 !== fw ? fw : null)
-         }), [fw, Jw]), (0, uw.useEffect)((() => {
-           if (!eP) return;
-           const ww = window.setTimeout(hP, 500);
-           return () => {
-             window.clearTimeout(ww)
+           OO.files.push(IO)
+         }
+         const SO = [];
+         OO.includes(DO) && SO.push({
+           kind: "file",
+           path: DO,
+           name: JO(DO),
+           depth: 0
+         });
+         const HO = (OO, DO) => {
+           const TO = [...OO.folders.entries()].sort(((OO, DO) => {
+             let [MO] = OO, [TO] = DO;
+             return MO.localeCompare(TO)
+           }));
+           for (const [IO, uO] of TO) {
+             const OO = MO.has(IO);
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L282-L306` → after: `L319-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L319-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L319-L346) · [Before (L282-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L282-L306)

```diff
-         }), [eP, hP]), (0, uw.useEffect)((() => {
-           if (!Jw || null === mw || LP) return;
-           const ww = vw.current,
-             {
-               pitch: Pw,
-               radius: Uw
-             } = Lw.c[dw];
-           if (ww.setOrbit({
-               yaw: (0, Ew.l)(mw),
-               pitch: Pw,
-               radius: Uw
-             }), (0, ew.d)()) return () => {
-             sw === ww && ww.resetCamera()
-           };
-           const Fw = performance.now();
-           let Dw = 0;
- ... (9 more removed lines; see GitHub link above)
+           OO.files.sort(((OO, DO) => OO.localeCompare(DO)));
+           for (const MO of OO.files) SO.push({
+             kind: "file",
+             path: MO,
+             name: JO(MO),
+             depth: DO
+           })
+         };
+         return HO(TO, 0), SO
+       }(UO, ZO, jO);
+       (0, TO.useEffect)((() => {
+         yO((OO => {
+           const DO = new Set(OO);
+           let MO = !1;
+           for (const TO of cO(SO)) MO = DO.delete(TO) || MO;
+           return MO ? DO : OO
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L308-L320` → after: `L348-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L348-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L348-L521) · [Before (L308-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L308-L320)

```diff
-         }), [Jw, mw, LP]), (0, gw.jsx)("div", {
-           className: Dw()("CharCustomisationPreview", {
-             CharCustomisationPreviewLoading: LP,
-             CharCustomisationPreviewJsCanvas: nP
-           }),
-           ref: iw,
-           children: (LP || eP) && (0, gw.jsx)(hw.g, {
-             framing: dw,
-             turntableFromYaw: mw,
-             zoom: Yw,
-             outfit: WP,
-             leaving: !LP,
-             onGone: hP
+           return null
+         },
+         dO = OO => {
+           WO.NotificationProvider.showInputPopup({
+             title: "codeEditor:newFile",
+             subtitle: "codeEditor:newFilePathHint",
+             placeholderText: "lib/util.js",
+             initialValue: void 0 === OO ? void 0 : `${OO}/`,
+             submitText: "general:create",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${BO.c}`,
+             validate: OO => lO(OO)
+           }).getResult().then((OO => {
+             "notificationTornDown" !== OO && null !== OO && "submit" === OO.type && gO(OO.value)
+           }))
+         },
+ ... (158 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L322-L330` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L523-L525) · [Before (L322-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L322-L330)

```diff
-         })
-       })))
-   },
-   37991: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       deviceLogFields: () => jw
-     });
-     var Fw = Uw(3135),
-       Dw = Uw(997);
+         })]
+       })
+     }));
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L333` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L528-L536) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L333)

```diff
-       return "number" === typeof ww && Number.isFinite(ww) && ww > 0 ? String(ww) : "unknown"
+       return OO > 0 ? {
+         className: "Indented",
+         style: {
+           "--tree-depth": OO
+         }
+       } : {
+         className: void 0,
+         style: void 0
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L336-L342` → after: `L539-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L539-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L539-L552) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L336-L342)

```diff
-     function jw() {
-       var ww;
-       return {
-         gpu: null !== (ww = (0, Dw.v)()) && void 0 !== ww ? ww : "unknown",
-         deviceMemory: uw((0, Fw.o)()),
-         cores: uw(navigator.hardwareConcurrency)
-       }
+     function tO(OO) {
+       let {
+         depth: DO
+       } = OO;
+       return (0, NO.jsx)(NO.Fragment, {
+         children: Array.from({
+           length: DO
+         }, ((OO, DO) => (0, NO.jsx)("span", {
+           className: "FileTreeIndentGuide",
+           style: {
+             "--guide-level": DO
+           }
+         }, DO)))
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L355-L359` → after: `L556-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L556-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L556-L677) · [Before (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L355-L359)

```diff
-       var Pw;
-       return {
-         ...Dw.c.store,
-         yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
-       }
+       let {
+         path: DO,
+         name: MO,
+         depth: TO,
+         collapsed: SO,
+         onToggle: HO,
+         canCreate: IO,
+         canRename: uO,
+         onCreate: kO,
+         onRename: aO
+       } = OO;
+       const QO = [];
+       IO && QO.push({
+         icon: "plus",
+         text: "codeEditor:newFile",
+         onPointerDown: () => {
+ ... (106 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L363-L365` → after: `L692-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L692-L697) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L363-L365)

```diff
-       ww instanceof Promise ? ww.then(Pw).catch((ww => {
-         console.error("Couldn't open the preview", ww)
-       })) : Pw(ww)
+       const MO = Object.keys(OO),
+         TO = Object.keys(DO);
+       if (MO.length !== TO.length) return !1;
+       for (const SO of MO)
+         if (!(SO in DO) || OO[SO] !== DO[SO]) return !1;
+       return !0
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L367-L375` → after: `L699-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L699-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L699-L709) · [Before (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L367-L375)

```diff
-     class ow {
-       constructor(ww) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
-           this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
-         }))
-       }
-       show(ww) {
-         var Pw;
-         this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
+ 
+     function MD(OO, DO) {
+       const MO = [],
+         TO = [],
+         SO = [];
+       for (const HO of Object.keys(DO)) HO in OO ? OO[HO] !== DO[HO] && SO.push(HO) : MO.push(HO);
+       for (const HO of Object.keys(OO)) HO in DO || TO.push(HO);
+       return MO.sort(), TO.sort(), SO.sort(), {
+         creates: MO,
+         deletes: TO,
+         updates: SO
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L377` → after: `L711-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L711-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L711-L722) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L377)

```diff
-       resize(ww, Pw) {
+     }
+ 
+     function TD(OO, DO) {
+       var MO;
+       const TO = {
+           ...OO
+         },
+         SO = (0, RO.d)(DO),
+         HO = (0, RO.d)(TO);
+       if (sO.d in TO && sO.h in TO) {
+         const OO = null !== SO && void 0 !== SO ? SO : sO.h,
+           MO = OO === sO.d ? sO.h : sO.d;
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L379-L382` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L724-L725) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L379-L382)

```diff
-         this.size = {
-           width: ww,
-           height: Pw
-         }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
+         if (!(OO in TO)) TO[OO] = null !== (IO = DO[OO]) && void 0 !== IO ? IO : "";
+         return delete TO[MO], TO
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L384-L386` → after: `L727-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L727-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L727-L747) · [Before (L384-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L384-L386)

```diff
-       close() {
-         var ww;
-         this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
+       var uO;
+       return SO && !(SO in TO) ? (HO || (TO[SO] = null !== (uO = DO[SO]) && void 0 !== uO ? uO : ""), TO) : (HO || SO || (TO[sO.d] = null !== (MO = TO[sO.d]) && void 0 !== MO ? MO : "", delete TO[sO.h]), TO)
+     }
+ 
+     function SD(OO, DO) {
+       const MO = (0, RO.d)(DO),
+         TO = sO.d in DO && sO.h in DO;
+       return OO.filter((OO => !(0, RO.i)(OO) || (!!TO || MO !== OO)))
+     }
+     async function HD(OO, DO, TO) {
+       const SO = OO.getLobbyFiles(),
+         HO = (0, eO.o)(TO, (0, RO.o)(SO, DO)),
+         IO = await OO.ensureJoined(DO),
+         kO = (0, AO.z)(IO.docKey);
+       if (IO.doc === HO) return;
+       for (let MO = 0; MO < 100; MO++) {
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L391-L398` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L781) · [Before (L391-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L391-L398)

```diff
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
-           if (this.closed) ww.close();
-           else {
-             this.opened = ww, null !== this.size && ww.resize(...this.size);
-             for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
-             null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
-           }
-         }))
+         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L400-L409` → after: `L783-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L783-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L783-L817) · [Before (L400-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L400-L409)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ww, Pw;
-         return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
-       }
-       setCosmetic(ww, Pw) {
-         var Uw;
-         this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
+       async writeLobbyFiles(OO) {
+         const DO = {
+             ...this.bridge.getLobbyFiles()
+           },
+           MO = {
+             ...DO
+           };
+         for (const {
+             path: HO,
+             text: IO
+           }
+           of OO) MO[HO] = IO;
+         if (!OO.every((OO => {
+             let {
+               path: DO,
+               text: TO
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L411-L413` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L819-L820) · [Before (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L411-L413)

```diff
-       setNametag(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
+       isLinked() {
+         return this.linked
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L415-L417` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L822-L825) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L415-L417)

```diff
-       playEmote(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
+       async linkFolder() {
+         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
+         const OO = await (0, GO.w)(this.bridge.getStorageKey());
+         return !!OO && (this.handle = OO, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(OO), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L419-L421` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L827-L829) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L419-L421)

```diff
-       setArmour(ww) {
-         var Pw;
-         this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
+       async unlinkFolder() {
+         const OO = this.bridge.getStorageKey();
+         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, GO.c)(OO), this.bridge.onUnlinked()
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L423-L425` → after: `L831-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L831-L834) · [Before (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L423-L425)

```diff
-       setParked(ww) {
-         var Pw;
-         this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
+       async tryRestoreHandle() {
+         const OO = this.bridge.getStorageKey(),
+           DO = await (0, GO.v)(OO);
+         return !!DO && (!!await (0, GO.k)(DO, "readwrite") && (this.handle = DO, this.linked = !0, await (0, GO.J)(OO, DO), await this.scaffoldLocalTypes(DO), !0))
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L427-L429` → after: `L836-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L836-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L836-L853) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L427-L429)

```diff
-       setStill(ww) {
-         var Pw;
-         this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
+       scaffoldLocalTypes(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
+         return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
+           try {
+             const TO = (await bO(DO)).map((OO => qO.e[OO])),
+               SO = TO.map((OO => {
+                 var DO;
+                 return `${OO.name}:${Object.keys(null!==(DO=null===OO||void 0===OO?void 0:OO.files)&&void 0!==DO?DO:{}).sort().join(",")}`
+               })).join("\0");
+             if (this.scaffoldedPluginNamesKey === SO) return;
+             const {
+               ensureLocalBloxdTypes: HO
+             } = await Promise.all([MO.e(123), MO.e(369), MO.e(375)]).then((() => MO(55886)));
+             await HO(OO, TO), this.scaffoldedPluginNamesKey = SO
+           } catch (TO) {
+             console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", TO)
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L431-L433` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L855-L856) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L431-L433)

```diff
-       setOrbit(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
+       async startWhenReady() {
+         this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L435-L437` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L858-L859) · [Before (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L435-L437)

```diff
-       resetCamera() {
-         var ww;
-         null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
+       stopContinuousSync() {
+         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L439-L441` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L861-L862) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L439-L441)

```diff
-       setZoom(ww) {
-         var Pw;
-         null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
+       async onLobbyFilesChanged(OO) {
+         this.handle && await this.scaffoldLocalTypes(this.handle, OO), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(OO)
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L443-L445` → after: `L864-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L864-L870) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L443-L445)

```diff
-       async untilDrawn(ww) {
-         var Pw;
-         await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
+       async onDocTextChanged(OO, DO) {
+         if (!this.handle) return;
+         const MO = [this.scaffoldLocalTypes(this.handle, {
+           ...this.bridge.getLobbyFiles(),
+           [OO]: DO
+         })];
+         this.running && (this.pendingDocText.set(OO, DO), MO.push(this.flushDocTextToDisk())), await Promise.all(MO)
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L447-L451` → after: `L872-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L872-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L872-L889) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L447-L451)

```diff
-       drawWaitState() {
-         var ww, Pw, Uw;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
+       async flushDocTextToDisk() {
+         if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
+         const OO = this.handle;
+         this.flushingDocText = !0, this.applying = !0;
+         try {
+           for (; this.pendingDocText.size > 0;) {
+             const DO = [...this.pendingDocText];
+             this.pendingDocText.clear();
+             for (const [MO, TO] of DO) this.lastSynced[MO] !== TO && (await (0, GO.S)(OO, MO, TO), this.lastSynced = {
+               ...this.lastSynced,
+               [MO]: TO
+             })
+           }
+         } catch (DO) {
+           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", DO), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
+         } finally {
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L453-L455` → after: `L891-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L891-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L891-L892) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L453-L455)

```diff
-       cantDraw() {
-         var ww, Pw, Uw;
-         return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
+       settleAfterApplying() {
+         this.flushDocTextToDisk(), this.recheckDiskFiles()
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L457-L459` → after: `L894-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L894-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L894-L904) · [Before (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L457-L459)

```diff
-       resize() {
-         for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
-         this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
+       async recheckDiskFiles() {
+         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
+           this.recheckingDisk = !0;
+           try {
+             await this.onDiskFilesChanged(await (0, GO.z)(this.handle))
+           } catch (OO) {
+             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", OO)
+           } finally {
+             this.recheckingDisk = !1
+           }
+         }
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L461-L463` → after: `L906-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L906-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L906-L950) · [Before (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L461-L463)

```diff
-       close() {
-         var ww;
-         this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
+       async runInitialReconcileAndSync() {
+         if (this.handle && !this.reconcileInFlight) {
+           this.reconcileInFlight = !0;
+           try {
+             if (!await (0, GO.k)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
+             await this.bridge.pullLobbyFiles();
+             const DO = this.bridge.getLobbyFiles(),
+               MO = await (0, GO.z)(this.handle);
+             for (const OO of Object.keys(DO).filter(rO.b)) {
+               if (MO[OO] === GO.r) return void this.bridge.setMessage(`Move ${OO} outside the linked folder before syncing its placeholder.`, "warning");
+               MO[OO] = rO.o
+             }
+             if (DD(MO, DO)) {
+               for (const OO of Object.keys(DO).filter(rO.b)) await (0, GO.S)(this.handle, OO, rO.o);
+               return this.lastSynced = {
+                 ...MO
+ ... (29 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L465-L468` → after: `L952-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L952-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L952-L1014) · [Before (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L465-L468)

```diff
-     }
-     const Kw = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       async promptReconcile(OO) {
+         return await new Promise((DO => {
+           const MO = [{
+               choice: "local",
+               Button: xO.f,
+               labelKey: "directorySyncUseLocal",
+               descriptionKey: "directorySyncUseLocalDescription"
+             }, {
+               choice: "live",
+               Button: xO.f,
+               labelKey: "directorySyncUseLive",
+               descriptionKey: "directorySyncUseLiveDescription"
+             }, {
+               choice: "unlink",
+               Button: xO.f,
+               labelKey: "directorySyncUseUnlink",
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L470-L471` → after: `L1016-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1016-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1016-L1021) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L470-L471)

```diff
-       setHost(ww) {
-         this.host = ww
+       beginWatch() {
+         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, GO.M)(this.handle, (OO => {
+           this.onDiskFilesChanged(OO)
+         })), this.lobbyPollTimer = setInterval((() => {
+           this.pollRemoteLobbyFiles()
+         }), 2e3))
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L473-L474` → after: `L1023-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1023-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1023-L1028) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L473-L474)

```diff
-       setDefaultHost(ww) {
-         this.makeDefault = ww
+       async pollRemoteLobbyFiles() {
+         if (this.running && !this.applying) try {
+           await this.bridge.pullLobbyFiles()
+         } catch (OO) {
+           console.error("[WorldCodeDirectorySync] Lobby poll failed", OO)
+         }
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L476-L479` → after: `L1030-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1030-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1030-L1061) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L476-L479)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       async onDiskFilesChanged(OO) {
+         if (!this.running || !this.handle || this.applying) return;
+         if (!this.bridge.canEditCode()) return;
+         const DO = this.bridge.getLobbyFiles();
+         let MO = TD(OO, this.lastSynced);
+         for (const HO in DO)
+           if ((0, rO.b)(HO) && MO[HO] === GO.r) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
+         const TO = Object.keys(MO).filter((OO => (0, rO.b)(OO) && !(OO in DO)));
+         TO.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
+         for (const HO of Object.keys(DO).filter(rO.b))(HO in MO || TO.length > 0 || !(HO in this.lastSynced)) && (MO[HO] = rO.o);
+         if (!DD(MO, OO)) {
+           this.applying = !0;
+           try {
+             await this.persistEntryRepair(OO, MO), MO = TD(await (0, GO.z)(this.handle), this.lastSynced)
+           } finally {
+             this.applying = !1
+ ... (16 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L483-L484` → after: `L1064-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1064-L1068) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L483-L484)

```diff
-       openMob(ww) {
-         return new ow(this.current().openMob(ww))
+       async persistEntryRepair(OO, DO) {
+         if (this.handle) {
+           for (const MO of Object.keys(OO)) MO in DO || await (0, GO.C)(this.handle, MO);
+           for (const [MO, TO] of Object.entries(DO)) OO[MO] !== TO && await (0, GO.S)(this.handle, MO, TO)
+         }
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L486-L487` → after: `L1070-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1070-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1070-L1106) · [Before (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L486-L487)

```diff
-       openPet(ww) {
-         return new ow(this.current().openPet(ww))
+       async applyRemoteTreeToDisk(OO) {
+         if (!this.handle) return;
+         const DO = this.lastLobbySeen;
+         if (null === DO) return void(this.lastLobbySeen = {
+           ...OO
+         });
+         const MO = Object.keys(OO).filter((MO => DO[MO] !== OO[MO])),
+           TO = Object.keys(DO).filter((DO => !(DO in OO)));
+         if (0 !== MO.length || 0 !== TO.length) {
+           this.applying = !0;
+           try {
+             for (const DO of [...TO, ...MO]) try {
+               if (DO in OO) await (0, GO.S)(this.handle, DO, OO[DO]), this.lastSynced = {
+                 ...this.lastSynced,
+                 [DO]: OO[DO]
+               }, this.lastLobbySeen = {
+ ... (21 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L489-L490` → after: `L1108-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1108-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1108-L1117) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L489-L490)

```diff
-       openMobLineup(ww) {
-         return new ow(this.current().openMobLineup(ww))
+       async renameLobbyEntryIfSwitched(OO, DO) {
+         const MO = function(OO, DO) {
+           const MO = (0, RO.d)(OO),
+             TO = (0, RO.d)(DO);
+           return MO && TO && MO !== TO ? {
+             from: MO,
+             to: TO
+           } : null
+         }(OO, DO);
+         return !!MO && (this.bridge.renameFile(MO.from, MO.to), await this.bridge.waitForLobbyPath(MO.to, !0), !0)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L492-L493` → after: `L1119-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1119-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1119-L1287) · [Before (L492-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L492-L493)

```diff
-       client() {
-         return this.current().client
+       async applyLocalTreeToLobby(OO) {
+         var DO;
+         const MO = this.bridge.getActivePath();
+         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), OO);
+         const TO = this.bridge.getLobbyFiles(),
+           SO = MD(TO, OO),
+           HO = SD(SO.deletes, TO);
+         for (const aO of SO.creates)(0, rO.b)(aO) || (this.bridge.createFile(aO, {
+           focus: !1
+         }), await this.bridge.waitForLobbyPath(aO, !0));
+         for (const aO of HO)(0, rO.b)(aO) || (this.bridge.deleteFile(aO), await this.bridge.waitForLobbyPath(aO, !1));
+         if (!(0, RO.d)(this.bridge.getLobbyFiles()) && !(0, RO.d)(OO)) {
+           if (this.bridge.createFile(sO.d, {
+               focus: !1
+             }), await this.bridge.waitForLobbyPath(sO.d, !0), !this.handle) return;
+           await (0, GO.S)(this.handle, sO.d, ""), OO = {
+ ... (153 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L495-L496` → after: `L1289-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1289-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1289-L1477) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L495-L496)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       return (0, NO.jsxs)("div", {
+         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
+         children: [(0, NO.jsx)(OD.b, {
+           children: IO ? "New schematic" : LO ? "Rename schematic" : "Schematic"
+         }), ZO && (0, NO.jsx)("div", {
+           className: "InputGenericPopupError SmallTextLight",
+           role: "alert",
+           children: ZO
+         }), !uO && !ZO && (0, NO.jsx)("div", {
+           className: "SmallTextLight",
+           children: "Loading schematic\u2026"
+         }), (0, NO.jsxs)("fieldset", {
+           disabled: YO,
+           children: [IO || LO ? (0, NO.jsxs)("label", {
+             className: "SchematicField",
+             children: [(0, NO.jsx)("span", {
+ ... (173 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L498-L499` → after: `L1479-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1479-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1479-L1573) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L498-L499)

```diff
-       openCharacter(ww, Pw) {
-         return new Lw(this.current().openCharacter(ww, Pw))
+     }
+ 
+     function XD(OO) {
+       let {
+         length: DO,
+         worldCodeOtherFilesLength: MO
+       } = OO;
+       const {
+         t: TO,
+         selectedLanguage: SO
+       } = (0, KO.E)(), HO = void 0 !== MO, IO = HO ? (kO = MO, (uO = DO) >= (0, eO.G)(kO) ? "full" : uO + kO >= 48e4 ? "counter" : "none") : function(OO) {
+         return OO >= eO.f ? "full" : OO >= 3e4 ? "counter" : "none"
+       }(DO);
+       var uO, kO;
+       const aO = "full" === IO ? HO ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
+         QO = (0, KO.q)(SO.code, aO),
+ ... (79 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L502-L513` → after: `L1582-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1582-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1582-L1605) · [Before (L502-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L502-L513)

```diff
-     (0, uw.e)((() => Kw.client()))
-   },
-   38831: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Fw.e,
-       d: () => jw,
-       e: () => Fw.f
-     });
-     var Fw = Uw(38838);
-     class Dw {
-       constructor(ww) {
-         this.load = ww, this.loaded = null, this.loading = null
+ 
+     function dD(OO) {
+       return "left" === OO || "right" === OO
+     }
+ 
+     function qD(OO, DO) {
+       return fD.find((MO => OO[MO].some((OO => OO.ids.includes(DO)))))
+     }
+ 
+     function hD(OO, DO) {
+       return OO[qD(OO, DO)].find((OO => OO.ids.includes(DO)))
+     }
+ 
+     function rD(OO, DO) {
+       return Object.fromEntries(fD.map((MO => [MO, OO[MO].map(DO).filter((OO => OO.ids.length > 0))])))
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L515-L518` → after: `L1607-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1607-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1607-L1861) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L515-L518)

```diff
-       run(ww) {
-         return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
-           throw this.loading = null, ww
-         })), this.loading.then(ww))
+     }
+ 
+     function JD(OO, DO, MO) {
+       if ("join" in MO) return MO.join === DO ? OO : rD(OO, (OO => {
+         const TO = cD(OO, DO);
+         return TO.ids.includes(MO.join) ? {
+           ids: [...TO.ids, DO],
+           active: DO
+         } : TO
+       }));
+       const TO = rD(OO, (OO => cD(OO, DO)));
+       return TO[MO.dock].push(ND(DO)), TO
+     }
+ 
+     function BD(OO, DO) {
+       return hD(OO, DO).active === DO ? OO : rD(OO, (OO => OO.ids.includes(DO) ? {
+ ... (239 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L521-L523` → after: `L1864-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1864-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1864-L1992) · [Before (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L521-L523)

```diff
-     class uw {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(3 … [truncated]
+ 
+     function HM(OO, DO) {
+       const {
+         left: MO,
+         top: TO,
+         width: SO,
+         height: HO
+       } = OO;
+       return DO ? {
+         left: MO,
+         top: TO + HO / 2,
+         width: SO,
+         height: HO / 2
+       } : {
+         left: MO + SO / 2,
+         top: TO,
+ ... (113 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L525-L526` → after: `L1994-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1994-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L1994-L2040) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L525-L526)

```diff
-       openMob(ww) {
-         return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
+       for (const wO of HO) {
+         const OO = TO.groups[wO];
+         if (OO) {
+           const [DO, MO] = TM(OO);
+           gO.push({
+             key: `tab-${wO}`,
+             kind: "tab",
+             arrow: null,
+             x: DO,
+             y: MO,
+             place: {
+               join: wO
+             },
+             preview: OO,
+             keepsCodeRoom: !1
+           })
+ ... (31 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L528-L529` → after: `L2042-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2042-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2042-L2143) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L528-L529)

```diff
-       openPet(ww) {
-         return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
+     };
+ 
+     function gM(OO) {
+       let {
+         drag: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, KO.E)(), {
+         main: TO,
+         guides: SO,
+         target: HO
+       } = DO, IO = OO => ({
+         left: OO.left - TO.left,
+         top: OO.top - TO.top,
+         width: OO.width,
+ ... (86 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L531-L532` → after: `L2145-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2145-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2145-L2244) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L531-L532)

```diff
-       openMobLineup(ww) {
-         return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
+     }
+ 
+     function pM(OO) {
+       var DO, MO;
+       const TO = XM(OO.querySelector(".CodeEditorCentreRow")),
+         SO = {
+           main: XM(OO),
+           centre: XM(OO.querySelector(".CodeEditorCentre")),
+           code: TO,
+           codeWidth: TO.width - (null !== (DO = null === (MO = OO.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === MO ? void 0 : MO.getBoundingClientRect().width) && void 0 !== DO ? DO : 0),
+           docks: {},
+           groups: {}
+         };
+       for (const HO of OO.querySelectorAll("[data-dock]")) SO.docks[HO.dataset.dock] = XM(HO);
+       for (const HO of OO.querySelectorAll("[data-group-front]")) SO.groups[HO.dataset.groupFront] = XM(HO);
+       return SO
+ ... (84 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L534-L535` → after: `L2246-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2246-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2246-L2259) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L534-L535)

```diff
-       openCharacter(ww, Pw) {
-         return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
+     }
+ 
+     function CM() {
+       const OO = (0, eD.r)(yD.c),
+         [DO, MO] = (0, AD.t)(tD),
+         TO = OO ? lD : DO,
+         SO = FD(TO, lD) ? null : () => {
+           MO(lD)
+         };
+       return {
+         narrow: OO,
+         layout: TO,
+         setLayout: MO,
+         reset: SO
```

#### 59. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L540` → after: `L2264-L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2264-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2264-L2633) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L540)

```diff
-       return Fw.f.openMobLineup(ww)
+       const {
+         layout: DO
+       } = CM();
+       return function(OO, DO) {
+         const MO = mD(OO, DO);
+         return fD.flatMap((OO => MO[OO].map((OO => OO.active))))
+       }(DO, OO)
+     }
+ 
+     function KM(OO) {
+       let {
+         panels: DO,
+         worldExpanded: MO,
+         children: SO
+       } = OO;
+       const {
+ ... (354 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L542-L543` → after: `L2635-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2635-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/266.js#L2635-L7667) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/266.js#L542-L543)

```diff
-     Fw.f.setDefaultHost((() => new uw))
-   }
+     const lM = "winterGameJamPopupShown",
+       dM = ["welcome", "docsOverview", "aiHelperOverview"];
+ 
+     function qM(OO) {
+       let {
+         onExport: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, KO.E)(), SO = (0, TO.useRef)(null), HO = (0, TO.useRef)(DO);
+       HO.current = DO;
+       const IO = () => {
+         fM.g.setItem(lM, !0), SO.current = function(OO) {
+           let {
+             onPublish: DO
+           } = OO;
+ ... (5017 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L5541` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L4-L46) · [Before (L4-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L4-L5541)

```diff
-   37998: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(ww, Pw, Uw) {
-               ww.exports = Uw(7588)
-             },
-             5036: function(ww, Pw, Uw) {
-               Uw(1719), Uw(5677), Uw(6394), Uw(5334), Uw(6969), Uw(2021), Uw(8328), Uw(2129);
-               var Fw = Uw(1287);
-               ww.exports = Fw.Promise
-             },
-             2582: function(ww, Pw, Uw) {
-               Uw(1646), Uw(6394), Uw(2004), Uw(462), Uw(8407), Uw(2429), Uw(1172), Uw(8288), Uw(1274), Uw(8201), Uw(6626), Uw(3211), Uw(9952), Uw(15), Uw(9831), Uw(7521), Uw(2972), Uw(6956), Uw(5222), Uw(2257);
-               var Fw = Uw(1287);
- ... (5522 more removed lines; see GitHub link above)
+   38433: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getLatestPublishedUpdateLog: () => uO,
+       updateLogsData: () => IO
+     });
+     var TO = MO(173),
+       SO = MO(383);
+     const HO = "\xa0\xa0\xa0\xa0",
+       IO = [{
+         author: "Slushie",
+         date: new Date("2026-12-16T15:45:00Z"),
+         title: "SuperGem Gift Cards \ud83c\udf81",
+         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
+         image: "gift_cards.jpg",
+         onClickImage: {
+           type: "custom",
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5543-L5654` → after: `L48-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L48-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L48-L86) · [Before (L5543-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5543-L5654)

```diff
- 
-           function Mw(ww, Uw, Fw) {
-             var Dw, uw = Uw.show,
-               ow = void 0 === uw || uw,
-               Lw = Uw.position,
-               Kw = void 0 === Lw ? {
-                 x: 0,
-                 y: 0
-               } : Lw,
-               tw = {
-                 hasMoved: !1,
-                 x: 0,
-                 y: 0,
-                 startX: 0,
-                 startY: 0,
-                 endX: 0,
- ... (96 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Xander", "pegasys"],
+         date: new Date("2026-12-11T15:00:00Z"),
+         title: "Snowball Forts \u2744\ufe0f",
+         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
+         image: "snowball_forts_jolly_jim.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "snowballForts"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+           action: {
+             type: "playGame",
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5656-L5746` → after: `L88-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L88-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L88-L104) · [Before (L5656-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5656-L5746)

```diff
- 
-           function zw(ww, Uw, Fw) {
-             var Dw = Uw.pluginId,
-               uw = void 0 === Dw ? "" : Dw,
-               pw = Uw.fixedHeight,
-               ow = void 0 !== pw && pw,
-               Lw = Uw.actived,
-               Kw = void 0 !== Lw && Lw,
-               tw = Uw.content,
-               ew = void 0 === tw ? void 0 : tw,
-               Qw = void 0,
-               hw = void 0;
-             return ww.$$set = function(ww) {
-               "pluginId" in ww && Fw(0, uw = ww.pluginId), "fixedHeight" in ww && Fw(1, ow = ww.fixedHeight), "actived" in ww && Fw(2, Kw = ww.actived), "content" in ww && Fw(4, ew = ww.content)
-             }, ww.$$.update = function() {
-               57 & ww.$$.uG && hw !== uw && ew && Qw && (Fw(5, hw = uw), Fw(3, Qw.innerHTML = "", Qw), (0, Pw.HD)(ew) ? Fw(3, Qw.innerHTML = ew, Qw) : (0, Pw.kK)(ew) && Qw.appendChild(ew))
- ... (75 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Oliver", "Harry", "AnxietreeDev"],
+         date: new Date("2026-12-04T11:00:00Z"),
+         title: "Gifting leaderboard \ud83c\udf81",
+         image: "season_gifting_leaderboard_top10.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "seasonGifting"
+         },
+         description: "Spend money or SuperGems on gifts for anyone this Christmas and climb the new gifting leaderboard!\n\n\ud83c\udf81 Unlock Holly at 2,000, the Nutcracker at 5,000 and the Spectral Reindeer at 10,000 SuperGems gifted\n\ud83c\udfc6 The top 10 gifters win the Gi … [truncated]
+         callToAction: {
+           color: "gold",
+           label: "View leaderboard",
+           action: {
+             type: "custom",
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5748-L5751` → after: `L106-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L106-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L106-L146) · [Before (L5748-L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5748-L5751)

```diff
- 
-           function Ow(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[43] = Pw[Uw], Fw[45] = Uw, Fw
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-12-02T15:00:00Z"),
+         title: "Achievements are here!\ud83c\udfc6",
+         description: "Earn achievements as you play games on Bloxd. Claim Block Pass XP for them depending on difficulty and display the cool icons on your profile! More achievements are coming soon, and there are secret achievements to unlock too. Can you get them all?",
+         image: "achievements.jpg"
+       }, {
+         author: ["pegasys", "AnxietreeDev", "Oliver"],
+         date: new Date("2026-12-02T14:00:00Z"),
+         title: "Win a Christmas Jumper \ud83c\udf84",
+         description: "Finish top 3 in 10 games of Secret Santa before 4pm (UK time) on 26 December to earn the Christmas Jumper!\n\n\ud83c\udf81 Find your giftee in the busy Christmas market and give them a present before your own Secret Santa finds you\n\ud83c\udfc6 Climb the ev … [truncated]
+         image: "christmas_jumper_event_top3.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "secretSanta"
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5753-L5756` → after: `L148-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L148-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L148-L164) · [Before (L5753-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5753-L5756)

```diff
- 
-           function Tw(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[39] = Pw[Uw][0], Fw[40] = Pw[Uw][1], Fw
+         }
+       }, {
+         author: ["ellie", "Harry"],
+         date: new Date("2026-11-27T16:00:00Z"),
+         title: "Greenville: The City Grows!",
+         description: "Greenville has been rebuilt from the ground up!\n\n\ud83d\uddfa\ufe0f Explore a completely new map with addresses and a minimap\n\u26cf\ufe0f Take jobs at the reworked Quarry, Farm, Lumber Mill, Market Street and Demolition Yard!\n\ud83d\ude97 Save up for yo … [truncated]
+         image: "greenville_v2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "greenville"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5758-L5761` → after: `L166-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L166-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L166-L182) · [Before (L5758-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5758-L5761)

```diff
- 
-           function Jw(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[39] = Pw[Uw][0], Fw[40] = Pw[Uw][1], Fw
+         }
+       }, {
+         author: ["Oliver", "Harry"],
+         date: new Date("2026-11-17T16:00:00Z"),
+         title: "\u2728Characters are back in the Store!\u2728",
+         description: "Every character from the Y2K, Spring and Astro packs is back, and you can now buy each one on its own!\n\n\ud83d\udcbf Y2K: Alice, Roy, Ela and Tilly\n\ud83c\udf37 Spring: Hazel, Gnorman, Poppy and Daisy\n\ud83d\ude80 Astro: Zara, Nova, Rex and Vex\n\nAlread … [truncated]
+         image: "CosmeticPacks.jpg",
+         onClickImage: {
+           type: "openMenu",
+           menu: SO.s.COSMETIC_SHOP
+         },
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Store!",
+           action: {
+             type: "openMenu",
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5763-L5766` → after: `L184-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L184-L204) · [Before (L5763-L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5763-L5766)

```diff
- 
-           function Vw(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[43] = Pw[Uw], Fw[45] = Uw, Fw
+         }
+       }, {
+         author: ["pegasys", "Harry"],
+         date: new Date("2026-11-12T14:00:00Z"),
+         title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+         description: "Power your Core into the Atomic tiers and build a Nuclear Reactor!\n\n Keep it cool with Cryo from the Coolant Mixer, smash particles in the Collider, catch Isotope comets and suit up in Nova gear with a Jetpack. Then head down to the Wilds and test an Atomi … [truncated]
+         image: "build_a_factory_2_nuclear.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "Build a Factory 2: Nuclear Expansion \u2622\ufe0f",
+           body: "Build a Nuclear Reactor, fly with a Jetpack and test an Atomic Bomb!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5768-L5771` → after: `L206-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L206-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L206-L222) · [Before (L5768-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5768-L5771)

```diff
- 
-           function rw(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[39] = Pw[Uw][0], Fw[40] = Pw[Uw][1], Fw
+         }
+       }, {
+         author: "Tom",
+         date: new Date("2026-11-11T10:00:00Z"),
+         title: "New Shader Packs Page! \ud83c\udfa8",
+         description: "Players using WebGPU can browse and share shaders!",
+         image: "shader_packs.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/shader-packs"
+         },
+         callToAction: {
+           color: "blue",
+           label: "shaderPackListing:browse",
+           action: {
+             type: "navigate",
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5773-L5793` → after: `L224-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L224-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L224-L244) · [Before (L5773-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5773-L5793)

```diff
- 
-           function Iw(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw = ww[40].name + "";
- 
-             function ow() {
-               return ww[25](ww[40])
-             }
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("a"), Uw = (0, jw.fLW)(pw), (0, jw.Ljt)(Pw, "class", "vc-tab"), (0, jw.Ljt)(Pw, "id", Fw = "__vc_tab_" + ww[40].id), (0, jw.VHj)(Pw, "vc-actived", ww[40].id === ww[2])
-               },
-               m: function(ww, Fw) {
-                 (0, jw.$Tr)(ww, Pw, Fw), (0, jw.R3I)(Pw, Uw), Dw || (uw = (0, jw.oLt)(Pw, "click", ow), Dw = !0)
-               },
-               p: function(Dw, uw) {
-                 ww = Dw, 8 & uw[0] && pw !== (pw = ww[40].name + "") && (0, jw.rTO)(Uw, pw), 8 & uw[0] && Fw !== (Fw = "__vc_tab_" + ww[40].id) && (0, jw.Ljt)(Pw, "id", Fw), 12 & uw[0] && (0, jw.VHj)(Pw, "vc-actived", ww[40].id === ww[2])
- ... (5 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["pegasys", "AnxietreeDev"],
+         date: new Date("2026-11-04T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+         description: "Battle across frozen islands and icy towers in Snowdrift - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_snowdrift.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Snowdrift! \u2744\ufe0f",
+           body: "Play the new Lucky Bedwars map - Snowdrift!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5795-L5811` → after: `L246-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L246-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L246-L262) · [Before (L5795-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5795-L5811)

```diff
- 
-           function Xw(ww) {
-             var Pw, Uw = ww[40].hasTabPanel && Iw(ww);
-             return {
-               c: function() {
-                 Uw && Uw.c(), Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Fw) {
-                 Uw && Uw.m(ww, Fw), (0, jw.$Tr)(ww, Pw, Fw)
-               },
-               p: function(ww, Fw) {
-                 ww[40].hasTabPanel ? Uw ? Uw.p(ww, Fw) : ((Uw = Iw(ww)).c(), Uw.m(Pw.parentNode, Pw)) : Uw && (Uw.d(1), Uw = null)
-               },
-               d: function(ww) {
-                 Uw && Uw.d(ww), ww && (0, jw.ogt)(Pw)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "ellie",
+         date: TO.h,
+         title: "Skyblock: Wild Infernos! \ud83d\udd25",
+         description: "A fire mage has vanished into the Wild Infernos, and Emberwatch Outpost needs your help!\n\n Climb the Tower of Doom, escape the Shuffling Crypt and earn the Magmaward, the only armour that survives the volcano. Finish Lorenzo's combat lessons in the Hub and … [truncated]
+         image: "skyblock_wild_infernos.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Brave the Infernos",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5813-L5834` → after: `L264-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L264-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L264-L290) · [Before (L5813-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5813-L5834)

```diff
- 
-           function Nw(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw = ww[43].name + "";
- 
-             function ow() {
-               for (var Pw, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
-               return (Pw = ww)[26].apply(Pw, [ww[40], ww[45]].concat(Fw))
-             }
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("i"), Uw = (0, jw.fLW)(pw), (0, jw.Ljt)(Pw, "class", Fw = "vc-toptab vc-topbar-" + ww[40].id + " " + ww[43].className), (0, jw.VHj)(Pw, "vc-toggle", ww[40].id === ww[2]), (0, jw.VHj)(Pw, "vc-actived", ww[43].actived)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.$Tr)(ww, Pw, Fw), (0, jw.R3I)(Pw, Uw), Dw || (uw = (0, jw.oLt)(Pw, "click", ow), Dw = !0)
-               },
-               p: function(Dw, uw) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["pegasys", "Oliver", "Xander"],
+         date: new Date("2026-10-28T12:00:00Z"),
+         title: "New Game: Trick or Treat \ud83c\udf83",
+         description: "Race around a haunted town grabbing glowing jack o'lanterns!\n\n Knock on doors for treats, throw tricks at your rivals, hunt down the Great Pumpkin and run from the crones. Whoever holds the most treats at midnight wins!\n\n The event has ended. Everyone wh … [truncated]
+         image: "trick_or_treat.jpg",
+         mobileNotification: {
+           title: "New Game: Trick or Treat \ud83c\udf83",
+           body: "Race a haunted town for treats and earn the new Halloween profile effect!"
+         }
+       }, {
+         author: ["januaryboy", "Oliver"],
+         date: new Date("2026-10-27T12:00:00Z"),
+         title: "New Texture Pack: January 16x16 \ud83c\udfa8",
+         description: "A brand new 16x16 texture pack by januaryboy, giving every block, crop and model a fresh, crisp look!\n\n Pick it in Settings > Texture Pack.",
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5836-L5862` → after: `L292-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L292-L312) · [Before (L5836-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5836-L5862)

```diff
- 
-           function bw(ww) {
-             for (var Pw, Uw = ww[40].topbarList, Fw = [], Dw = 0; Dw < Uw.length; Dw += 1) Fw[Dw] = Nw(Vw(ww, Uw, Dw));
-             return {
-               c: function() {
-                 for (var ww = 0; ww < Fw.length; ww += 1) Fw[ww].c();
-                 Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Uw) {
-                 for (var Dw = 0; Dw < Fw.length; Dw += 1) Fw[Dw].m(ww, Uw);
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: function(ww, Dw) {
-                 if (8204 & Dw[0]) {
-                   var uw;
-                   for (Uw = ww[40].topbarList, uw = 0; uw < Uw.length; uw += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-22T12:00:00Z"),
+         title: "New Game: Build a Factory 2 \ud83c\udfed",
+         description: "Your own floating island, your own factory!\n\n Mine ore in the Wilds below, automate it with machines and conveyor belts, and power up your Core to unlock new tech.",
+         image: "build_a_factory_2.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "buildAFactory2"
+         },
+         mobileNotification: {
+           title: "New Game: Build a Factory 2 \ud83c\udfed",
+           body: "Build machines on your own floating island and watch them work!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5864-L5908` → after: `L314-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L314-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L314-L325) · [Before (L5864-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5864-L5908)

```diff
- 
-           function wP(ww) {
-             var Pw, Uw, Fw, Dw = Sw;
- 
-             function uw(ww) {
-               var Pw;
-               return {
-                 props: {
-                   pluginId: ww[40].id,
-                   fixedHeight: null == (Pw = ww[40].tabOptions) ? void 0 : Pw.fixedHeight,
-                   actived: ww[40].id === ww[2],
-                   content: ww[40].content
-                 }
-               }
-             }
-             return Dw && (Pw = new Dw(uw(ww))), {
- ... (29 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-10-21T13:00:00Z"),
+         title: "Skyblock Official Trailer",
+         description: "We have released the official trailer for Bloxd Skyblock!",
+         youtubeVideoId: "A2LktM6_YFM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=A2LktM6_YFM"
```

#### 14. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5910-L5931` → after: `L327-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L327-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L327-L343) · [Before (L5910-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5910-L5931)

```diff
- 
-           function PP(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw = ww[43].name + "";
- 
-             function ow() {
-               for (var Pw, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
-               return (Pw = ww)[28].apply(Pw, [ww[40], ww[45]].concat(Fw))
-             }
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("i"), Uw = (0, jw.fLW)(pw), (0, jw.Ljt)(Pw, "class", Fw = "vc-tool vc-tool-" + ww[40].id), (0, jw.VHj)(Pw, "vc-global-tool", ww[43].global), (0, jw.VHj)(Pw, "vc-toggle", ww[40].id === ww[2])
-               },
-               m: function(ww, Fw) {
-                 (0, jw.$Tr)(ww, Pw, Fw), (0, jw.R3I)(Pw, Uw), Dw || (uw = (0, jw.oLt)(Pw, "click", ow), Dw = !0)
-               },
-               p: function(Dw, uw) {
- ... (6 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry"],
+         date: TO.e,
+         title: "Skyblock: Cragrock Mines! \u26cf\ufe0f",
+         description: "A meteor has struck Cragrock Mines, and the dwarves need your help!\n\n Ride a cannon over a lava lake, drive a gold-mining drill and earn the trust of the wary Elder Crag. Finish Ruby's mining lessons in the Hub and she'll show you the way.",
+         image: "skyblock_cragrock_mines.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Explore the mines",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5933-L5959` → after: `L345-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L345-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L345-L379) · [Before (L5933-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5933-L5959)

```diff
- 
-           function UP(ww) {
-             for (var Pw, Uw = ww[40].toolbarList, Fw = [], Dw = 0; Dw < Uw.length; Dw += 1) Fw[Dw] = PP(Ow(ww, Uw, Dw));
-             return {
-               c: function() {
-                 for (var ww = 0; ww < Fw.length; ww += 1) Fw[ww].c();
-                 Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Uw) {
-                 for (var Dw = 0; Dw < Fw.length; Dw += 1) Fw[Dw].m(ww, Uw);
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: function(ww, Dw) {
-                 if (16396 & Dw[0]) {
-                   var uw;
-                   for (Uw = ww[40].toolbarList, uw = 0; uw < Uw.length; uw += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Oliver",
+         date: new Date("2026-10-14T12:00:00Z"),
+         title: "Invite Your Friends! \ud83d\udce8",
+         description: "Invite a friend to your game or party from their profile, and they'll get a notification to join you.\n\n Missed one? Your invites wait in the Social menu until they expire.",
+         callToAction: {
+           color: "blue",
+           label: "Open Social",
+           action: {
+             type: "openMenu",
+             menu: SO.s.SOCIAL
+           }
+         },
+         showPopupOnLoad: !1
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L5961-L6079` → after: `L381-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L381-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L381-L401) · [Before (L5961-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L5961-L6079)

```diff
- 
-           function FP(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw, Ww, nw, sw, aw, Aw;
- 
-             function lw(Pw) {
-               ww[23](Pw)
-             }
- 
-             function dw(Pw) {
-               ww[24](Pw)
-             }
-             var Hw = {};
-             void 0 !== ww[0] && (Hw.show = ww[0]), void 0 !== ww[1] && (Hw.position = ww[1]), Uw = new fw({
-               props: Hw
-             }), jw.VnY.push((function() {
-               return (0, jw.akz)(Uw, "show", lw)
- ... (103 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-10-09T12:00:00Z"),
+         title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+         description: "Open Super Armour and Super Weapon lucky blocks to loot powerful new gear sets, each with its own special ability:\n \u2022 Spectral Armour - stand still to turn invisible.\n \u2022 Astral Armour - jump higher.\n \u2022 Magmasteel Weapons - set the ground un … [truncated]
+         image: "lucky_bedwars_gear_sets.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
+           body: "Loot new armour and weapon sets with special abilities - turn invisible, set enemies on fire and more!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6081-L6451` → after: `L403-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L403-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L403-L419) · [Before (L6081-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6081-L6451)

```diff
- 
-           function DP(ww, Uw, Fw) {
-             var Dw, uw, ow = Uw.theme,
-               Lw = void 0 === ow ? "" : ow,
-               Kw = Uw.disableScrolling,
-               tw = void 0 !== Kw && Kw,
-               ew = Uw.show,
-               Qw = void 0 !== ew && ew,
-               hw = Uw.showSwitchButton,
-               Ew = void 0 === hw || hw,
-               Zw = Uw.switchButtonPosition,
-               gw = void 0 === Zw ? {
-                 x: 0,
-                 y: 0
-               } : Zw,
-               Ww = Uw.activedPluginId,
- ... (355 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: ["Dirty Flea Sack", "ellie", "Harry", "AnxietreeDev"],
+         date: new Date("2026-10-07T08:00:00Z"),
+         title: "New Game: Skyblock!",
+         description: "Your Skyblock adventure begins! Complete quests, explore new islands and conquer dungeons in our new questing RPG!",
+         image: "skyblock_thumbnail_large.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "skyblock"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Start your adventure",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6453-L6547` → after: `L421-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L421-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L421-L441) · [Before (L6453-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6453-L6547)

```diff
- 
-           function QP(ww, Uw, Fw) {
-             var Dw = Uw.content,
-               uw = void 0 === Dw ? "" : Dw,
-               jw = Uw.handler,
-               pw = void 0 === jw ? void 0 : jw,
-               ow = {
-                 target: document.documentElement
-               },
-               Lw = !1;
-             return ww.$$set = function(ww) {
-               "content" in ww && Fw(2, uw = ww.content), "handler" in ww && Fw(3, pw = ww.handler)
-             }, [Lw, function(ww) {
-               (function(ww, Pw) {
-                 var Uw = (void 0 === Pw ? {} : Pw).target,
-                   Fw = void 0 === Uw ? document.body : Uw,
- ... (79 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "AnxietreeDev",
+         date: new Date("2026-10-02T12:00:00Z"),
+         title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+         description: "Turtles have come to the table to serve up chaos - play now in Lucky Bedwars!",
+         image: "lucky_bedwars_turtles.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Lucky Bedwars Map: Turtles! \ud83d\udc22",
+           body: "Play the new Lucky Bedwars map - Turtles!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6549-L6568` → after: `L443-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L443-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L443-L463) · [Before (L6549-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6549-L6568)

```diff
- 
-           function lP(ww) {
-             var Pw, Uw, Fw, Dw, uw = void 0 !== ww[1] && AP(ww);
-             return {
-               c: function() {
-                 uw && uw.c(), Pw = (0, jw.DhX)(), Uw = (0, jw.bGB)("i"), Fw = (0, jw.fLW)(ww[3]), (0, jw.Ljt)(Uw, "class", Dw = "vc-log-val vc-log-val-" + ww[4]), (0, jw.Ljt)(Uw, "style", ww[0]), (0, jw.VHj)(Uw, "vc-log-val-haskey", void 0 !== ww[1])
-               },
-               m: function(ww, Dw) {
-                 uw && uw.m(ww, Dw), (0, jw.$Tr)(ww, Pw, Dw), (0, jw.$Tr)(ww, Uw, Dw), (0, jw.R3I)(Uw, Fw)
-               },
-               p: function(ww, pw) {
-                 var ow = pw[0];
-                 void 0 !== ww[1] ? uw ? uw.p(ww, ow) : ((uw = AP(ww)).c(), uw.m(Pw.parentNode, Pw)) : uw && (uw.d(1), uw = null), 8 & ow && (0, jw.rTO)(Fw, ww[3]), 16 & ow && Dw !== (Dw = "vc-log-val vc-log-val-" + ww[4]) && (0, jw.Ljt)(Uw, "class", Dw), 1 & ow && (0, jw.Ljt)(Uw, … [truncated]
-               },
-               i: jw.ZTd,
-               o: jw.ZTd,
- ... (4 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "pegasys",
+         date: new Date("2026-09-30T12:00:00Z"),
+         title: "New Game: Lucky Bedwars \ud83c\udf40",
+         description: "Open lucky blocks, upgrade your gear and break enemy beds.\nLast team standing wins!",
+         image: "lucky_bedwars.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "luckyBedwars"
+         },
+         mobileNotification: {
+           title: "New Game: Lucky Bedwars \ud83c\udf40",
+           body: "Open lucky blocks, upgrade your gear and break enemy beds. Last team standing wins!"
+         },
+         callToAction: {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6570-L6663` → after: `L465-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L465-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L465-L483) · [Before (L6570-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6570-L6663)

```diff
- 
-           function dP(ww, Pw, Uw) {
-             var Fw = Pw.origData,
-               Dw = Pw.style,
-               uw = void 0 === Dw ? "" : Dw,
-               jw = Pw.dataKey,
-               ow = void 0 === jw ? void 0 : jw,
-               Lw = Pw.keyType,
-               Kw = void 0 === Lw ? "" : Lw,
-               tw = "",
-               ew = "",
-               Qw = !1;
-             return (0, pw.H3)((function() {
-               aP.use()
-             })), (0, pw.ev)((function() {
-               aP.unuse()
- ... (78 more removed lines; see GitHub link above)
+         }
+       }, {
+         author: "Slushie",
+         date: new Date("2026-09-29T12:00:00Z"),
+         title: "Stairs!!!",
+         description: "At long last, stairs are finally here!\nThey have collision, just like stairs should do!\nDid you know, slabs also have half-block collision?\nUse them in your builds!",
+         image: "stairs.jpg"
+       }, {
+         author: ["JBL", "AnxietreeDev"],
+         date: new Date("2026-09-24T16:00:00Z"),
+         title: "New Game: Horror Hotel",
+         description: "An infinite series of rooms?\n Check out the new game, but beware... you might not be the only one checking in at the Horror Hotel",
+         image: "horror_hotel.jpg",
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6665-L6668` → after: `L485-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L485-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L485-L500) · [Before (L6665-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6665-L6668)

```diff
- 
-           function iP(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[19] = Pw[Uw], Fw
+         }
+       }, {
+         date: new Date("2026-09-23T12:00:00Z"),
+         title: "Parkour Place!",
+         description: "Discover a hand-picked collection of parkour games in Parkour Place!",
+         image: "parkour_place.jpg",
+         onClickImage: {
+           type: "navigate",
+           to: "/place/parkourPlace"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Go to Parkour Place",
+           action: {
+             type: "navigate",
+             to: "/place/parkourPlace"
```

#### 22. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6670-L6673` → after: `L502-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L502-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L502-L514) · [Before (L6670-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6670-L6673)

```diff
- 
-           function kP(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[19] = Pw[Uw], Fw[21] = Uw, Fw
+         }
+       }, {
+         date: new Date("2026-09-22T12:00:00Z"),
+         title: "Oasis Biome",
+         image: "oasis_biome.jpg",
+         author: "Slushie",
+         description: "Discover a new oasis biome in Sandbox, with big palm trees, and lakes surrounded by lush grass!\n \u2022 Hop across lily pads that you can stand on!\n \u2022 Tame and saddle a camel, then bring a friend along for the ride! Two people can ride on a camel.\n \ … [truncated]
+         callToAction: {
+           color: "blue",
+           label: "Explore Survival",
+           action: {
+             type: "playGame",
+             game: "classic_survival"
```

#### 23. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6675-L6746` → after: `L516-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L516-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L516-L532) · [Before (L6675-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6675-L6746)

```diff
- 
-           function xP(ww) {
-             for (var Pw, Uw, Fw, Dw, uw, pw, ow, Lw = [], Kw = new Map, tw = [], ew = new Map, Qw = [], hw = new Map, Ew = ww[7], Zw = function(ww) {
-                 return ww[19]
-               }, gw = 0; gw < Ew.length; gw += 1) {
-               var Ww = kP(ww, Ew, gw),
-                 nw = Zw(Ww);
-               Kw.set(nw, Lw[gw] = vP(nw, Ww))
-             }
-             for (var sw = ww[11] < ww[7].length && CP(ww), aw = ww[9], Aw = function(ww) {
-                 return ww[19]
-               }, lw = 0; lw < aw.length; lw += 1) {
-               var dw = iP(ww, aw, lw),
-                 Hw = Aw(dw);
-               ew.set(Hw, tw[lw] = yP(Hw, dw))
-             }
- ... (56 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-18T12:00:00Z"),
+         title: "New Bedwars Map: Pine! \ud83c\udf32",
+         description: "Play now in Solos and Duos",
+         image: "bedwars_pine.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Pine! \ud83c\udf32",
+           body: "Play the new Bedwars map - Pine!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6748-L6778` → after: `L534-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L534-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L534-L550) · [Before (L6748-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6748-L6778)

```diff
- 
-           function GP(ww) {
-             var Pw, Uw;
-             return Pw = new rP({
-               props: {
-                 origData: ww[16](ww[19]),
-                 dataKey: ww[19],
-                 keyPath: ww[3] + "." + ww[19],
-                 toggle: ww[0]
-               }
-             }), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.yef)(Pw, ww, Fw), Uw = !0
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-10T12:00:00Z"),
+         title: "New Bedwars Map: Blossom! \ud83c\udf38",
+         description: "Redesigned, revamped and rebalanced! Back from its brief spotlight as a permanent addition - play now in Squads and Trios!",
+         image: "bedwars_blossom.jpg",
+         author: "AnxietreeDev",
+         mobileNotification: {
+           title: "New Bedwars Map: Blossom! \ud83c\udf38",
+           body: "Redesigned, revamped and rebalanced - play the new Bedwars map, Blossom!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6780-L6806` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L552-L564) · [Before (L6780-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6780-L6806)

```diff
- 
-           function vP(ww, Pw) {
-             var Uw, Fw, Dw, uw = Pw[21] < Pw[11] && GP(Pw);
-             return {
-               key: ww,
-               first: null,
-               c: function() {
-                 Uw = (0, jw.cSb)(), uw && uw.c(), Fw = (0, jw.cSb)(), this.first = Uw
-               },
-               m: function(ww, Pw) {
-                 (0, jw.$Tr)(ww, Uw, Pw), uw && uw.m(ww, Pw), (0, jw.$Tr)(ww, Fw, Pw), Dw = !0
-               },
-               p: function(ww, Uw) {
-                 (Pw = ww)[21] < Pw[11] ? uw ? (uw.p(Pw, Uw), 2176 & Uw && (0, jw.Ui)(uw, 1)) : ((uw = GP(Pw)).c(), (0, jw.Ui)(uw, 1), uw.m(Fw.parentNode, Fw)) : uw && ((0, jw.dvw)(), (0, jw.etI)(uw, 1, 1, (function() {
-                   uw = null
-                 })), (0, jw.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-09T12:00:00Z"),
+         title: "Featured Game: The Dark!",
+         description: "We are featuring The Dark as a really cool custom game we like! Play it to see what all the hype is about!",
+         image: "the_dark.jpg",
+         author: "Harry",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "classic_playerSchematic|BJF_uwRKR8FMGAS5xRGy6"
```

#### 26. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6808-L6824` → after: `L566-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L566-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L566-L582) · [Before (L6808-L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6808-L6824)

```diff
- 
-           function CP(ww) {
-             var Pw, Uw, Fw, Dw, uw = ww[14](ww[7].length - ww[11]) + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.fLW)(uw), (0, jw.Ljt)(Pw, "class", "vc-log-tree-loadmore")
-               },
-               m: function(uw, pw) {
-                 (0, jw.$Tr)(uw, Pw, pw), (0, jw.R3I)(Pw, Uw), Fw || (Dw = (0, jw.oLt)(Pw, "click", ww[17]), Fw = !0)
-               },
-               p: function(ww, Pw) {
-                 2176 & Pw && uw !== (uw = ww[14](ww[7].length - ww[11]) + "") && (0, jw.rTO)(Uw, uw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw), Fw = !1, Dw()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-09-04T12:00:00Z"),
+         title: "Bedwars Arena Collapse! \ud83d\udd25",
+         description: "No more late game stalling - towards the end of the match the arena will now start collapsing from the edges inwards until only the void is left.\n \u2022 Beds, generators and shops caught by the collapse are destroyed\n \u2022 Watch the countdown and stay i … [truncated]
+         image: "bedwars_arena_collapse.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Arena Collapse! \ud83d\udd25",
+           body: "Late game, the arena now collapses from the edges - no more stalling!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6826-L6860` → after: `L584-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L584-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L584-L600) · [Before (L6826-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6826-L6860)

```diff
- 
-           function yP(ww, Pw) {
-             var Uw, Fw, Dw;
-             return Fw = new rP({
-               props: {
-                 origData: Pw[16](Pw[19]),
-                 dataKey: String(Pw[19]),
-                 keyType: "symbol",
-                 keyPath: Pw[3] + "[" + String(Pw[19]) + "]",
-                 toggle: Pw[0]
-               }
-             }), {
-               key: ww,
-               first: null,
-               c: function() {
-                 Uw = (0, jw.cSb)(), (0, jw.YCL)(Fw.$$.fragment), this.first = Uw
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-27T12:00:00Z"),
+         title: "New Bedwars Map: Enchanted! \u2728",
+         description: "Play now in Squads and Trios",
+         image: "bedwars_enchanted.jpg",
+         author: "Harry",
+         mobileNotification: {
+           title: "New Bedwars Map: Enchanted! \u2728",
+           body: "Play the new Bedwars map - Enchanted!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6862-L6893` → after: `L602-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L602-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L602-L618) · [Before (L6862-L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6862-L6893)

```diff
- 
-           function RP(ww) {
-             var Pw, Uw;
-             return Pw = new rP({
-               props: {
-                 origData: ww[16](ww[19]),
-                 dataKey: ww[19],
-                 keyType: "private",
-                 keyPath: ww[3] + "." + ww[19],
-                 toggle: ww[0]
-               }
-             }), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-21T12:00:00Z"),
+         title: "Bedwars Mutations! \ud83e\uddec",
+         description: "Four new Bedwars mutations, picked on the map vote:\n \u2022 Treasure Guardians - Guardians protect the Diamond and Moonstone generators.\n \u2022 Weapon Roulette - every respawn rolls you a new random weapon.\n \u2022 Specialists - your chosen role grants r … [truncated]
+         image: "bedwars_mutations.jpg",
+         author: "pegasys",
+         mobileNotification: {
+           title: "Bedwars Mutations! \ud83e\uddec",
+           body: "Four new mutations - Guardians, random weapons, role perks and faster ores!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6895-L6921` → after: `L620-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L620-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L620-L632) · [Before (L6895-L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6895-L6921)

```diff
- 
-           function OP(ww, Pw) {
-             var Uw, Fw, Dw, uw = Pw[21] < Pw[12] && RP(Pw);
-             return {
-               key: ww,
-               first: null,
-               c: function() {
-                 Uw = (0, jw.cSb)(), uw && uw.c(), Fw = (0, jw.cSb)(), this.first = Uw
-               },
-               m: function(ww, Pw) {
-                 (0, jw.$Tr)(ww, Uw, Pw), uw && uw.m(ww, Pw), (0, jw.$Tr)(ww, Fw, Pw), Dw = !0
-               },
-               p: function(ww, Uw) {
-                 (Pw = ww)[21] < Pw[12] ? uw ? (uw.p(Pw, Uw), 4352 & Uw && (0, jw.Ui)(uw, 1)) : ((uw = RP(Pw)).c(), (0, jw.Ui)(uw, 1), uw.m(Fw.parentNode, Fw)) : uw && ((0, jw.dvw)(), (0, jw.etI)(uw, 1, 1, (function() {
-                   uw = null
-                 })), (0, jw.gbL)())
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-14T12:00:00Z"),
+         title: "Miner's Delight! \u26cf\ufe0f \n Bedwars",
+         description: "A new Bedwars mutation!\n\n Ores respawn twice as fast, and have a 50% chance of dropping double.\n\n Look for it on the map vote.",
+         image: "bedwars_miners_delight.png",
+         author: "pegasys",
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "bedwars_4v4v4v4"
```

#### 30. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6923-L6939` → after: `L634-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L634-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L634-L645) · [Before (L6923-L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6923-L6939)

```diff
- 
-           function cP(ww) {
-             var Pw, Uw, Fw, Dw, uw = ww[14](ww[8].length - ww[12]) + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.fLW)(uw), (0, jw.Ljt)(Pw, "class", "vc-log-tree-loadmore")
-               },
-               m: function(uw, pw) {
-                 (0, jw.$Tr)(uw, Pw, pw), (0, jw.R3I)(Pw, Uw), Fw || (Dw = (0, jw.oLt)(Pw, "click", ww[18]), Fw = !0)
-               },
-               p: function(ww, Pw) {
-                 4352 & Pw && uw !== (uw = ww[14](ww[8].length - ww[12]) + "") && (0, jw.rTO)(Uw, uw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw), Fw = !1, Dw()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-08-11T12:00:00Z"),
+         title: "Bloxd Mobile Trailer",
+         description: "We have released the mobile trailer for Bloxd!",
+         youtubeVideoId: "icITize2H3g",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/shorts/icITize2H3g"
```

#### 31. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6941-L6972` → after: `L647-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L647-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L647-L658) · [Before (L6941-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6941-L6972)

```diff
- 
-           function TP(ww) {
-             var Pw, Uw;
-             return Pw = new rP({
-               props: {
-                 origData: ww[16]("__proto__"),
-                 dataKey: "__proto__",
-                 keyType: "private",
-                 keyPath: ww[3] + ".__proto__",
-                 toggle: ww[0]
-               }
-             }), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
- ... (16 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-28T12:00:00Z"),
+         title: "Bloxd Official Trailer",
+         description: "We have released the official trailer for Bloxd!",
+         youtubeVideoId: "2N4m-PXYZqM",
+         callToAction: {
+           color: "blue",
+           label: "Watch on YouTube",
+           action: {
+             type: "openUrl",
+             url: "https://www.youtube.com/watch?v=2N4m-PXYZqM"
```

#### 32. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6974-L7008` → after: `L660-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L660-L676) · [Before (L6974-L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L6974-L7008)

```diff
- 
-           function JP(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow;
-             Fw = new qP({
-               props: {
-                 origData: ww[1],
-                 dataKey: ww[2],
-                 keyType: ww[4]
-               }
-             });
-             var Lw = ww[6] && ww[5] && xP(ww);
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), (0, jw.YCL)(Fw.$$.fragment), Dw = (0, jw.DhX)(), Lw && Lw.c(), (0, jw.Ljt)(Uw, "class", "vc-log-tree-node"), (0, jw.Ljt)(Pw, "class", "vc-log-tree"), (0, jw.Ljt)(Pw, "data-keypath", ww[3]), (0, jw.VHj)(Pw, "vc-togg … [truncated]
-               },
-               m: function(Kw, tw) {
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-21T13:00:00Z"),
+         title: "Frontline - Missile Silo! \ud83d\ude80",
+         image: "missile_silo_map.jpg",
+         description: "The front has a second battlefield - a hidden mountain missile facility!\n \u2022 Maps now rotate every round: Shipment and Missile Silo back to back\n \u2022 Play with your friends in parties or solo\n \u2022 Earn brand new kits, like the Demon Ripper and W … [truncated]
+         author: ["Harry", "ellie"],
+         mobileNotification: {
+           title: "The new Missile Silo map for Frontline is here!",
+           body: "Fight it out on a brand new map!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Storm the frontline!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7010-L7132` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L678-L694) · [Before (L7010-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7010-L7132)

```diff
- 
-           function VP(ww, Uw, Fw) {
-             var Dw, uw, jw, ow = Uw.origData,
-               Lw = Uw.dataKey,
-               Kw = void 0 === Lw ? void 0 : Lw,
-               tw = Uw.keyPath,
-               ew = void 0 === tw ? "" : tw,
-               Qw = Uw.keyType,
-               hw = void 0 === Qw ? "" : Qw,
-               Ew = Uw.toggle,
-               Zw = void 0 === Ew ? {} : Ew,
-               gw = !1,
-               Ww = !1,
-               nw = !1,
-               sw = 50,
-               aw = 50;
- ... (107 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-20T13:00:00Z"),
+         title: "Slimes and Night are in Survival! \ud83c\udf19",
+         image: "day_night_slime.jpg",
+         description: "Will tamed slimes help you survive the night?\n \u2022 Day & Night is now enabled by default in survival\n \u2022 New rare slime mobs with bright slime trails\n \u2022 New mob settings for custom game devs",
+         author: ["Harry", "Tom"],
+         mobileNotification: {
+           title: "Slimes and Day & Night in Survival!",
+           body: "Survival is bigger than ever!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7134-L7137` → after: `L696-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L696-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L696-L712) · [Before (L7134-L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7134-L7137)

```diff
- 
-           function DU(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[12] = Pw[Uw], Fw
+         }
+       }, {
+         date: new Date("2026-07-15T09:00:00Z"),
+         title: "Containment Breach - New Anomalies! \ud83e\uddea",
+         image: "containmentBreachBroodfather.jpg",
+         description: 'Two new anomalies just breached containment:\n \u2022 ANOM-0808 "Broodfather" \ud83e\udddf - spawns zombies faster than you can kill them, and the corpses explode. Don\'t stand near the bodies!\n \u2022 ANOM-1033 "Deadlock" \ud83d\udca3 - the room is rigged  … [truncated]
+         author: "ellie",
+         mobileNotification: {
+           title: "Containment Breach update \ud83e\uddea",
+           body: "Face the Broodfather & Deadlock, and build your perfect loadout!"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Fight the new anomalies!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7139-L7181` → after: `L714-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L714-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L714-L730) · [Before (L7139-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7139-L7181)

```diff
- 
-           function uU(ww) {
-             for (var Pw, Uw, Fw, Dw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew = [], Zw = new Map, gw = ww[0].groupLevel && jU(ww), Ww = ww[2] > 0 && oU(), nw = ww[1] && LU(ww), sw = ww[0].repeated && KU(ww), aw = ww[0].data, Aw = function(ww) {
-                 return ww[11]
-               }, lw = 0; lw < aw.length; lw += 1) {
-               var dw = FU(ww, aw, lw),
-                 Hw = Aw(dw);
-               Zw.set(Hw, Ew[lw] = QU(Hw, dw))
-             }
-             return Kw = new EP({
-               props: {
-                 handler: ww[6]
-               }
-             }), {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), gw && gw.c(), Uw = (0, jw.DhX)(), Ww && Ww.c(), Fw = (0, jw.DhX)(), nw && nw.c(), Dw = (0, jw.DhX)(), sw && sw.c(), uw = (0, jw.DhX)(), pw = (0, jw.bGB)("div");
- ... (27 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-08T09:00:00Z"),
+         title: "Bedwars ranked 1v1 and new 4v4 map",
+         image: "4v4_interchange.jpg",
+         description: "New ranked Bedwars mode for 1v1! \u2694\ufe0f\nSmaller map and faster pace, no teammates to blame now.\n\nAnd try out the new 4v4 map, Interchange! \ud83d\ude97\n\nAlso includes quality of life changes:\n \u2022 Win streak system\n \u2022 MVP system\n \u2022 … [truncated]
+         author: ["Harry", "jasninus", "pixelbaker"],
+         mobileNotification: {
+           title: "Play 1v1 Bedwars now!",
+           body: "Also try out new 4v4 Map: Interchange! \u2694\ufe0f"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play 1v1 now!",
+           action: {
+             type: "playGame",
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7183-L7209` → after: `L732-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L732-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L732-L790) · [Before (L7183-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7183-L7209)

```diff
- 
-           function jU(ww) {
-             for (var Pw, Uw = new Array(ww[0].groupLevel), Fw = [], Dw = 0; Dw < Uw.length; Dw += 1) Fw[Dw] = pU(DU(ww, Uw, Dw));
-             return {
-               c: function() {
-                 for (var ww = 0; ww < Fw.length; ww += 1) Fw[ww].c();
-                 Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Uw) {
-                 for (var Dw = 0; Dw < Fw.length; Dw += 1) Fw[Dw].m(ww, Uw);
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: function(ww, Dw) {
-                 if (1 & Dw) {
-                   var uw;
-                   for (Uw = new Array(ww[0].groupLevel), uw = 0; uw < Uw.length; uw += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-07-06T09:00:00Z"),
+         title: "Frontline \u2694\ufe0f vs Containment Breach \ud83e\uddea",
+         image: "FrontlineVContainmentBreach.png",
+         description: "Two new games are here, with two completely different fights. Which one's your favorite?\nFrontline \u2694\ufe0f :\n \u2022 Classic all-out warfare on a massive scale\n \u2022 Grab a vehicle, capture points for your team, and earn new powerful kits!\nContain … [truncated]
+         author: ["ellie", "Harry"],
+         mobileNotification: {
+           title: "Two new squad shooters \u2694\ufe0f\ud83e\uddea",
+           body: "Frontline 12v12 war or co-op Containment Breach - pick your fight!"
+         }
+       }, {
+         date: new Date("2026-07-01T09:00:00Z"),
+         title: "New Pirates map \ud83c\udff4\u200d\u2620\ufe0f",
+         description: "Play the new Pirates map - Dynasty Docks!",
+         image: "dynasty_docks.jpg",
+ ... (43 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7211-L7225` → after: `L792-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L792-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L792-L804) · [Before (L7211-L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7211-L7225)

```diff
- 
-           function pU(ww) {
-             var Pw;
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("i"), (0, jw.Ljt)(Pw, "class", "vc-log-padding")
-               },
-               m: function(ww, Uw) {
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: jw.ZTd,
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-06-22T13:00:00Z"),
+         title: "New Lighting Items! \ud83d\udd26",
+         description: "\n\u2022 Added Mining Helmet and Flashlight\n\u2022 Added Wood Clock and Gold Clock to Day & Night\n\u2022 Added an alternate (easier) torch recipe\n\u2022 Rare Draugr Warper mob spawns at night\n\u2022 Lots of lighting and material fixes\n\u2022 More Day &  … [truncated]
+         image: "flashlight_mining_helmet.jpg",
+         author: ["Harry", "Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try now in Day & Night!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalDayNight"
```

#### 38. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7227-L7240` → after: `L806-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L806-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L806-L818) · [Before (L7227-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7227-L7240)

```diff
- 
-           function oU(ww) {
-             var Pw;
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), (0, jw.Ljt)(Pw, "class", "vc-log-group-toggle")
-               },
-               m: function(ww, Uw) {
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-06-22T12:00:00Z"),
+         title: "\u2694\ufe0f New Weapons in PvP Civilisation! \u2694\ufe0f",
+         description: "Pick your loadout at the Weaponmaster in the safe zone!\n\u2022 Sword: Balanced reach and speed - the all-rounder\n\u2022 Axe: Slow swing, heavy hits\n\u2022 Spear: Long reach plus a dash - difficult to master but rewarding\n\u2022 Dagger: Fast combos and ba … [truncated]
+         image: "pvp_civ_weapons.png",
+         author: "pegasys",
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "pvpCiv"
```

#### 39. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7242-L7258` → after: `L820-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L820-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L820-L866) · [Before (L7242-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7242-L7258)

```diff
- 
-           function LU(ww) {
-             var Pw, Uw;
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.fLW)(ww[3]), (0, jw.Ljt)(Pw, "class", "vc-log-time")
-               },
-               m: function(ww, Fw) {
-                 (0, jw.$Tr)(ww, Pw, Fw), (0, jw.R3I)(Pw, Uw)
-               },
-               p: function(ww, Pw) {
-                 8 & Pw && (0, jw.rTO)(Uw, ww[3])
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-12T14:00:00Z"),
+         title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
+         description: "You can now go to the moon in Build a Factory \ud83c\udfed\nFind the new Lunite ore on the moon and use it to build Tier 2 machines \u26cf\ufe0f\nTier 2 machines work faster and can produce duplicate items \u26a1",
+         image: "survival_factory_update_5.jpg",
+         author: ["jasninus", "Harry", "Dirty Flea Sack"],
+         callToAction: {
+           color: "blue",
+           label: "Lift off now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
+           }
+         },
+         mobileNotification: {
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7260-L7276` → after: `L868-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L868-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L868-L886) · [Before (L7260-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7260-L7276)

```diff
- 
-           function KU(ww) {
-             var Pw, Uw, Fw, Dw = ww[0].repeated + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("i"), Fw = (0, jw.fLW)(Dw), (0, jw.Ljt)(Pw, "class", "vc-log-repeat")
-               },
-               m: function(ww, Dw) {
-                 (0, jw.$Tr)(ww, Pw, Dw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw)
-               },
-               p: function(ww, Pw) {
-                 1 & Pw && Dw !== (Dw = ww[0].repeated + "") && (0, jw.rTO)(Fw, Dw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-08T12:00:00Z"),
+         title: "Backrooms VS PvP Civilisation!",
+         description: "Two new limited time game modes are here for you to try:\n\n\ud83d\udfe8\ud83d\udfe8Backrooms\ud83d\udfe8\ud83d\udfe8:\n \u2022 Navigate endless yellow halls with your squad and find the blue room to escape \ud83d\udfe6\n \u2022 Watch out for the Stalker - s … [truncated]
+         image: "backrooms_vs_pvp_civ.jpg",
+         author: ["pegasys", "Harry"]
+       }, {
+         date: new Date("2026-06-05T11:00:00Z"),
+         title: "Build a Factory classic mode cheaper recipes!",
+         description: "Made all factory recipes in the Build a Factory classic mode considerably cheaper \ud83d\udd27\ud83d\udcb8\nGo try it out if you want to build a factory even faster! \u26a1\ud83c\udfed",
+         image: "survival_factory_update_4.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Automate now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7278-L7306` → after: `L888-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L888-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L888-L900) · [Before (L7278-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7278-L7306)

```diff
- 
-           function tU(ww) {
-             var Pw, Uw;
-             return Pw = new qP({
-               props: {
-                 origData: ww[9].origData,
-                 style: ww[9].style
-               }
-             }), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.yef)(Pw, ww, Fw), Uw = !0
-               },
-               p: function(ww, Uw) {
- ... (13 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-05T10:59:00Z"),
+         title: "The Bloxd SMP - Season 2!",
+         description: "The Bloxd SMP has been updated with a new season!\n\u2022 Earn lottery tickets to redeem for rare uncraftable items\n\u2022 Sell enchanted items at the marketplace\n\u2022 Economy and worlds have been reset",
+         image: "bloxd_smp2_update.jpg",
+         author: ["Stan"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "classic_smp2"
```

#### 42. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7308-L7337` → after: `L902-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L902-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L902-L920) · [Before (L7308-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7308-L7337)

```diff
- 
-           function eU(ww) {
-             var Pw, Uw;
-             return Pw = new IP({
-               props: {
-                 origData: ww[9].origData,
-                 keyPath: String(ww[11]),
-                 toggle: ww[0].toggle
-               }
-             }), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.yef)(Pw, ww, Fw), Uw = !0
-               },
- ... (14 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-04T12:00:00Z"),
+         title: "Eat to Grow vs Break Lucky Blocks for Aura !",
+         description: "Two brand new games just dropped - go check them out!\n\nEat to Grow:\n Eat the map and grow to crazy sizes! \ud83c\udfd9\ufe0f\n Can you become the biggest in the lobby?\n\nBreak Lucky Blocks for Aura:\nMine lucky blocks, roll auras, and increase your luck! … [truncated]
+         image: "aura-vs-eat.jpg",
+         author: ["ellie"]
+       }, {
+         date: new Date("2026-06-03T13:00:00Z"),
+         title: "Day & Night Update! \ud83c\udf1e",
+         description: "Sleeping, sun damage, stats, and more!\n\u2022 You can skip the night when players are sleeping\n\u2022 Hostile mobs take damage from sunlight\n\u2022 Number of days survived is now tracked\n\u2022 Better sunset and difficulty balancing",
+         image: "day_night_sunlight.jpg",
+         author: ["Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7339-L7371` → after: `L922-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L922-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L922-L934) · [Before (L7339-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7339-L7371)

```diff
- 
-           function QU(ww, Pw) {
-             var Uw, Fw, Dw, uw, pw, ow, Lw = [eU, tU],
-               Kw = [];
- 
-             function tw(ww, Pw) {
-               return 1 & Pw && (Fw = null), null == Fw && (Fw = !!ww[4](ww[9].origData)), Fw ? 0 : 1
-             }
-             return Dw = tw(Pw, -1), uw = Kw[Dw] = Lw[Dw](Pw), {
-               key: ww,
-               first: null,
-               c: function() {
-                 Uw = (0, jw.cSb)(), uw.c(), pw = (0, jw.cSb)(), this.first = Uw
-               },
-               m: function(ww, Pw) {
-                 (0, jw.$Tr)(ww, Uw, Pw), Kw[Dw].m(ww, Pw), (0, jw.$Tr)(ww, pw, Pw), ow = !0
- ... (17 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-06-03T12:00:00Z"),
+         title: "Build a Factory Auto Harvester!",
+         description: "\u2022 The Auto Harvester will automatically harvest and replant crops around it \ud83c\udf3e\n\u2022 Did some FPS and server optimizations yesterday and today \ud83d\ude80\n\u2022 Also allowed special pipes to connect directly to other special pipes \ud83d\ … [truncated]
+         image: "survival_factory_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
```

#### 44. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7373-L7398` → after: `L936-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L936-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L936-L948) · [Before (L7373-L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7373-L7398)

```diff
- 
-           function hU(ww) {
-             var Pw, Uw, Fw = ww[0] && uU(ww);
-             return {
-               c: function() {
-                 Fw && Fw.c(), Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Dw) {
-                 Fw && Fw.m(ww, Dw), (0, jw.$Tr)(ww, Pw, Dw), Uw = !0
-               },
-               p: function(ww, Uw) {
-                 var Dw = Uw[0];
-                 ww[0] ? Fw ? (Fw.p(ww, Dw), 1 & Dw && (0, jw.Ui)(Fw, 1)) : ((Fw = uU(ww)).c(), (0, jw.Ui)(Fw, 1), Fw.m(Pw.parentNode, Pw)) : Fw && ((0, jw.dvw)(), (0, jw.etI)(Fw, 1, 1, (function() {
-                   Fw = null
-                 })), (0, jw.gbL)())
-               },
- ... (10 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-29T12:00:00Z"),
+         title: "Build a Factory persistent mode!",
+         description: "Tired of the world getting reset every 6 hours?\nYou can now build for as long as you'd like in the persistent mode! \ud83c\udfed\nLimitations on how many machines you can build per chunk do exist though.\nAlso added Merger Pipes",
+         image: "survival_factory_persistent.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactoryPersistent"
```

#### 45. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7400-L7542` → after: `L950-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L950-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L950-L962) · [Before (L7400-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7400-L7542)

```diff
- 
-           function EU(ww, Uw, Fw) {
-             var Dw = Uw.log,
-               uw = Uw.showTimestamps,
-               jw = void 0 !== uw && uw,
-               ow = Uw.groupHeader,
-               Lw = void 0 === ow ? 0 : ow,
-               Kw = (0, pw.x)(),
-               tw = "",
-               ew = function(ww, Pw) {
-                 var Uw = "000" + ww;
-                 return Uw.substring(Uw.length - Pw)
-               };
-             return (0, pw.H3)((function() {
-               UU.use()
-             })), (0, pw.ev)((function() {
- ... (127 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-28T12:00:00Z"),
+         title: "Solar panels and new pipes!",
+         description: "Try out the new blocks in Build a Factory! \ud83c\udfed\n\u2022 Connect an Auto Miner to a Solar Panel using Wire to power it for free! \u2600\ufe0f\n\u2022 Use Splitter Pipes to split items into multiple outputs! \u2b05\ufe0f\u27a1\ufe0f\n\u2022 Use Filter  … [truncated]
+         image: "survival_factory_update_1.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactory"
```

#### 46. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7544-L8030` → after: `L964-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L964-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L964-L976) · [Before (L7544-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L7544-L8030)

```diff
- 
-           function zU(ww, Pw, Uw) {
-             var Fw, Dw = Pw.$$slots,
-               uw = void 0 === Dw ? {} : Dw,
-               ow = Pw.$$scope,
-               Lw = Pw.show,
-               Kw = void 0 === Lw ? !mU() : Lw,
-               tw = Pw.top,
-               ew = Pw.zW,
-               Qw = void 0 === ew ? function() {} : ew,
-               hw = null,
-               Ew = mU();
-             return (0, pw.H3)((function() {
-               if (Kw && Qw(Fw.getBoundingClientRect().height), Ew) {
-                 var ww = fU();
-                 (hw = new ww((function(ww) {
- ... (471 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-26T13:00:00Z"),
+         title: "Day & Night Survival! \ud83c\udf19",
+         description: "Fight for survival with a day-night cycle. Make the most of the day by getting geared and storing your loot somewhere safe. Use torches to protect your base from the monsters that thrive at night!",
+         image: "day_night_survival.jpg",
+         author: ["Tom"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalDayNight"
```

#### 47. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8032-L8055` → after: `L978-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L978-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L978-L990) · [Before (L8032-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8032-L8055)

```diff
- 
-           function KF(ww) {
-             var Pw, Uw = ww[24].empty,
-               Fw = (0, jw.nuO)(Uw, ww, ww[31], FF);
-             return {
-               c: function() {
-                 Fw && Fw.c()
-               },
-               m: function(ww, Uw) {
-                 Fw && Fw.m(ww, Uw), Pw = !0
-               },
-               p: function(ww, Dw) {
-                 Fw && Fw.p && (!Pw || 1 & Dw[1]) && (0, jw.kmG)(Fw, Uw, ww, ww[31], Pw ? (0, jw.u2N)(Uw, ww[31], Dw, UF) : (0, jw.VOJ)(ww[31]), FF)
-               },
-               i: function(ww) {
-                 Pw || ((0, jw.Ui)(Fw, ww), Pw = !0)
- ... (8 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-26T12:00:00Z"),
+         title: "Try out Build a Factory!",
+         description: "Automate mining and crafting in this new survival mode \ud83c\udfed\nBuild a rocket to win \ud83d\ude80 Who can do it the fastest? \ud83c\udfc6\n\nUse the new blocks: Auto Miner, Auto Crafter and Pipes!",
+         image: "survival_factory.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Automate now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalFactory"
```

#### 48. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8057-L8092` → after: `L992-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L992-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L992-L1010) · [Before (L8057-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8057-L8092)

```diff
- 
-           function tF(ww) {
-             for (var Pw, Uw, Fw = [], Dw = new bU, uw = ww[10], pw = function(ww) {
-                 return ww[53].key
-               }, ow = 0; ow < uw.length; ow += 1) {
-               var Lw = DF(ww, uw, ow),
-                 Kw = pw(Lw);
-               Dw.set(Kw, Fw[ow] = QF(Kw, Lw))
-             }
-             return {
-               c: function() {
-                 for (var ww = 0; ww < Fw.length; ww += 1) Fw[ww].c();
-                 Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Dw) {
-                 for (var uw = 0; uw < Fw.length; uw += 1) Fw[uw].m(ww, Dw);
- ... (20 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-22T13:53:00Z"),
+         title: "\u2747\ufe0f New Cave Blocks! \u2747\ufe0f",
+         description: "New blocks can be found in caves! While lighting would normally make caves dark, these new light sources will glow, helping you discover underground treasures. \ud83c\udf44",
+         image: "cave_decorations.jpg",
+         author: ["Harry", "Tom"]
+       }, {
+         date: new Date("2026-05-20T12:50:00Z"),
+         title: "\ud83c\udfdc\ufe0f Core Defenders Desert Map! \ud83c\udfdc\ufe0f",
+         description: "Core Defenders gets a brand new map and a huge gear expansion!\n\n\ud83c\udfdc\ufe0f Explore the treacherous Desert Map with new terrain and bosses!\n\u2694\ufe0f Unleash devastating damage with all-new swords, bow, and arrow upgrades!\n\u2728 Upgrade your a … [truncated]
+         image: "core-defenders-desert.jpg",
+         author: ["Harry", "ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Fight in the Sand!",
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8094-L8131` → after: `L1012-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1012-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1012-L1024) · [Before (L8094-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8094-L8131)

```diff
- 
-           function eF(ww) {
-             var Pw, Uw, Fw = ww[24].item,
-               Dw = (0, jw.nuO)(Fw, ww, ww[31], jF),
-               uw = Dw || function() {
-                 var ww;
-                 return {
-                   c: function() {
-                     ww = (0, jw.fLW)("Missing template")
-                   },
-                   m: function(Pw, Uw) {
-                     (0, jw.$Tr)(Pw, ww, Uw)
-                   },
-                   d: function(Pw) {
-                     Pw && (0, jw.ogt)(ww)
-                   }
- ... (22 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-19T13:00:00Z"),
+         title: "\ud83d\udc1d33% off the Bee Pack for World Bee Day!\ud83d\udc1d",
+         description: "To celebrate World Bee Day, the Bee Pack is 33% off until end of day on May 20th!\n\nBees pollinate the food we eat and sustain the ecosystems we depend on, let's celebrate them this World Bee Day!",
+         image: "beePackSale.jpg",
+         author: "Oliver",
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: SO.s.COSMETIC_SHOP
```

#### 50. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8133-L8179` → after: `L1026-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1026-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1026-L1038) · [Before (L8133-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8133-L8179)

```diff
- 
-           function QF(ww, Pw) {
-             var Uw, Fw, Dw;
- 
-             function uw() {
-               for (var ww, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
-               return (ww = Pw)[26].apply(ww, [Pw[53]].concat(Fw))
-             }
-             return Fw = new SU({
-               props: {
-                 show: Pw[53].show,
-                 top: Pw[9][Pw[53].index],
-                 zW: uw,
-                 $$slots: {
-                   default: [eF]
-                 },
- ... (31 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-14T13:00:00Z"),
+         title: "\u2728New Cosmetic Packs!\u2728",
+         description: "The Cosmetic Shop has been refreshed, check out our 3 brand new packs!\n\n\ud83c\udfa9 High Society: Suit up with top hats, monocles and aristocratic flair.\n\ud83d\udc1d Bee: Buzz around as a bee, with a bee keeper and a gardener.\n\u269c\ufe0f Medieval: Kn … [truncated]
+         image: "cosmetics2.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: SO.s.COSMETIC_SHOP
```

#### 51. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8181-L8204` → after: `L1040-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1040-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1040-L1052) · [Before (L8181-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8181-L8204)

```diff
- 
-           function hF(ww) {
-             var Pw, Uw, Fw = ww[24].footer,
-               Dw = (0, jw.nuO)(Fw, ww, ww[31], PF);
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Dw && Dw.c(), (0, jw.Ljt)(Pw, "class", "vc-scroller-footer")
-               },
-               m: function(Fw, uw) {
-                 (0, jw.$Tr)(Fw, Pw, uw), Dw && Dw.m(Pw, null), ww[28](Pw), Uw = !0
-               },
-               p: function(ww, Pw) {
-                 Dw && Dw.p && (!Uw || 1 & Pw[1]) && (0, jw.kmG)(Dw, Fw, ww, ww[31], Uw ? (0, jw.u2N)(Fw, ww[31], Pw, wF) : (0, jw.VOJ)(ww[31]), PF)
-               },
-               i: function(ww) {
-                 Uw || ((0, jw.Ui)(Dw, ww), Uw = !0)
- ... (8 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-13T14:30:00Z"),
+         title: "Core Defenders - Brave the Night",
+         description: "How far can you get in Core Defenders?!\nBrave infinite waves, giant boss mobs, and wild beasts.\nUpgrade your core for more health, buffs, and to unlock new tower slots!\nTry out the new bomb turrets, which target the highest-health enemies in their range." … [truncated]
+         image: "core-defenders-brave-the-night.jpg",
+         author: ["ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Brave the Night!",
+           action: {
+             type: "playGame",
+             game: "coreDefenders"
```

#### 52. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8206-L8223` → after: `L1054-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1054-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1054-L1066) · [Before (L8206-L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8206-L8223)

```diff
- 
-           function EF(ww) {
-             var Pw, Uw, Fw = ww[7] + "%",
-               Dw = ww[8] + "%";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), (0, jw.Ljt)(Uw, "class", "vc-scroller-scrollbar-thumb"), (0, jw.czc)(Uw, "height", Fw, !1), (0, jw.czc)(Uw, "top", Dw, !1), (0, jw.Ljt)(Pw, "class", "vc-scroller-scrollbar-track"), (0, jw.czc)(Pw, "display", ww[7]  … [truncated]
-               },
-               m: function(ww, Fw) {
-                 (0, jw.$Tr)(ww, Pw, Fw), (0, jw.R3I)(Pw, Uw)
-               },
-               p: function(ww, uw) {
-                 128 & uw[0] && Fw !== (Fw = ww[7] + "%") && (0, jw.czc)(Uw, "height", Fw, !1), 256 & uw[0] && Dw !== (Dw = ww[8] + "%") && (0, jw.czc)(Uw, "top", Dw, !1), 128 & uw[0] && (0, jw.czc)(Pw, "display", ww[7] < 100 ? "block" : "none", !1)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-13T12:00:00Z"),
+         title: "\ud83d\udd2b\ud83d\udc08 Pets pack heat in Survival with Guns!",
+         description: "Tame a mob and they'll fight by your side, armed with their own gun.\n\n Each pet type can have a range of different guns so try and get the strongest! \ud83d\udcaa",
+         image: "pets_with_guns.png",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "classic_survivalGuns"
```

#### 53. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8225-L8274` → after: `L1068-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1068-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1068-L1086) · [Before (L8225-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8225-L8274)

```diff
- 
-           function ZF(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw, Kw, tw, ew, Qw = ww[15].header && LF(ww),
-               hw = [tF, KF],
-               Ew = [];
- 
-             function Zw(ww, Pw) {
-               return ww[0].length ? 0 : 1
-             }
-             uw = Zw(ww), pw = Ew[uw] = hw[uw](ww);
-             var gw = ww[15].footer && hF(ww),
-               Ww = ww[1] && EF(ww);
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), Qw && Qw.c(), Fw = (0, jw.DhX)(), Dw = (0, jw.bGB)("div"), pw.c(), ow = (0, jw.DhX)(), gw && gw.c(), Lw = (0, jw.DhX)(), Ww && Ww.c(), (0, jw.Ljt)(Dw, "class", "vc-scroller-items"), (0, jw.Ljt)(Uw, "class", "vc-scr … [truncated]
-               },
- ... (34 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-12T13:00:00Z"),
+         title: "Emotes are here! \ud83d\udc4b",
+         description: "Hold Z, middle mouse click, or press the Emote button to open the emote wheel.\n\nWave at a friend, cheer on a teammate, or sit down and admire your build!",
+         image: "emotes.jpg",
+         author: ["Oliver", "Harry"]
+       }, {
+         date: new Date("2026-05-11T12:00:00Z"),
+         title: "New game: Survival with Guns!",
+         description: "A brand new twist on Survival has arrived! \ud83d\udd2b\n\u2022 Craft a variety of guns from materials like wood, stone, iron, gold, diamond and moonstone\n\u2022 Watch out for armed mobs. Zombies, Skeletons, Golems and even Draugr Knights now pack heat!\n\u … [truncated]
+         image: "survival_guns.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8276-L8691` → after: `L1088-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1088-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1088-L1100) · [Before (L8276-L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8276-L8691)

```diff
- 
-           function gF(ww, Pw, Uw) {
-             var Fw, Dw, uw, ow, Lw, Kw, tw, ew = Pw.$$slots,
-               Qw = void 0 === ew ? {} : ew,
-               hw = Pw.$$scope,
-               Ew = (0, jw.XGm)(Qw),
-               Zw = this && this.__awaiter || function(ww, Pw, Uw, Fw) {
-                 return new(Uw || (Uw = Promise))((function(Dw, uw) {
-                   function jw(ww) {
-                     try {
-                       ow(Fw.next(ww))
-                     } catch (ww) {
-                       uw(ww)
-                     }
-                   }
- 
- ... (400 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-08T13:00:00Z"),
+         title: "Sky Islands perks and diamond bounty",
+         description: "Sky Islands now has perks, buy them from the perks NPC in the lobby!\nThere are also added diamond bounties on the diamond spawner island \ud83d\udc8e\nThe diamond spawner on the spiky ice island will now spawn more diamonds, but staying too long puts a mark … [truncated]
+         image: "sky_islands_perks.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now!",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 55. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8693-L8723` → after: `L1102-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1102-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1102-L1114) · [Before (L8693-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8693-L8723)

```diff
- 
-           function aF(ww) {
-             var Pw, Uw;
-             return (Pw = new gU({
-               props: {
-                 slot: "item",
-                 log: ww[16],
-                 showTimestamps: ww[1],
-                 groupHeader: ww[16].groupHeader
-               }
-             })).$on("groupCollapsed", ww[6]), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.yef)(Pw, ww, Fw), Uw = !0
- ... (15 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-07T13:00:00Z"),
+         title: "\ud83d\udea8Cosmetic Shop Refresh!",
+         description: "The Cosmetic Shop is being refreshed on May 14th, and the current packs are leaving, this is your last chance to grab them!\n\nHere's a sneak peek of what's coming \ud83d\udc40\n\n\u203c\ufe0f The Y2K, Spring and Astro packs will disappear, so pick them up n … [truncated]
+         image: "newCosmetics.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: SO.s.COSMETIC_SHOP
```

#### 56. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8725-L8745` → after: `L1116-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1116-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1116-L1134) · [Before (L8725-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8725-L8745)

```diff
- 
-           function AF(ww) {
-             var Pw, Uw;
-             return (Pw = new WU.Z({})).$on("filterText", ww[5]), {
-               c: function() {
-                 (0, jw.YCL)(Pw.$$.fragment)
-               },
-               m: function(ww, Fw) {
-                 (0, jw.yef)(Pw, ww, Fw), Uw = !0
-               },
-               p: jw.ZTd,
-               i: function(ww) {
-                 Uw || ((0, jw.Ui)(Pw.$$.fragment, ww), Uw = !0)
-               },
-               o: function(ww) {
-                 (0, jw.etI)(Pw.$$.fragment, ww), Uw = !1
- ... (5 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-07T12:00:00Z"),
+         title: "Heroes vs Brainrots & Core Defenders are here!",
+         description: "Two brand new games just dropped - go check them out!\n\nHeroes vs Brainrots:\nSuit up as a hero or unleash chaos as a brainrot in this all - out PvP showdown \ud83e\uddb8\nMaster your powers, rack up the kills, and prove who really runs this city \ud83d\udc … [truncated]
+         image: "heroes_vs_core.jpg",
+         author: ["ellie", "Harry"]
+       }, {
+         date: new Date("2026-05-05T12:00:00Z"),
+         title: "5 More New Guns in Cube Warfare!",
+         description: "5 brand new guns are now available in Cube Warfare! Unlock them from the shop and take them into Teams or Free-For-All, or try them all out in Gun Game:\n\u2022 SKAR: Hard hitting automatic assault rifle\n\u2022 Mini Izu: Rapid-fire machine pistol\n\u2022 DM … [truncated]
+         image: "new_guns_2.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out",
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8747-L8771` → after: `L1136-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1136-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1136-L1148) · [Before (L8747-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8747-L8771)

```diff
- 
-           function lF(ww) {
-             var Pw, Uw, Fw = ww[0] && AF(ww);
-             return {
-               c: function() {
-                 Fw && Fw.c(), Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Dw) {
-                 Fw && Fw.m(ww, Dw), (0, jw.$Tr)(ww, Pw, Dw), Uw = !0
-               },
-               p: function(ww, Uw) {
-                 ww[0] ? Fw ? (Fw.p(ww, Uw), 1 & Uw && (0, jw.Ui)(Fw, 1)) : ((Fw = AF(ww)).c(), (0, jw.Ui)(Fw, 1), Fw.m(Pw.parentNode, Pw)) : Fw && ((0, jw.dvw)(), (0, jw.etI)(Fw, 1, 1, (function() {
-                   Fw = null
-                 })), (0, jw.gbL)())
-               },
-               i: function(ww) {
- ... (9 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-05-01T12:00:00Z"),
+         title: "New Sky Islands islands and guns!",
+         description: "4 brand new islands have been added to Sky Islands!\n\u2022 Parkour: Are you up for the challenge? \ud83e\udd14\n\u2022 Golden Temple: Filled with gold \ud83e\ude99\n\u2022 Skyscraper: An overrun skyscraper \ud83c\udf07\n\u2022 Cabin: A cozy wooden cabin wit … [truncated]
+         image: "sky_islands_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 58. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8773-L8832` → after: `L1150-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1150-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1150-L1162) · [Before (L8773-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8773-L8832)

```diff
- 
-           function dF(ww) {
-             var Pw, Uw, Fw, Dw;
- 
-             function uw(Pw) {
-               ww[15](Pw)
-             }
-             var pw = {
-               items: ww[4],
-               itemKey: "_id",
-               itemHeight: 30,
-               buffer: 100,
-               stickToBottom: !0,
-               scrollbar: !0,
-               $$slots: {
-                 footer: [lF],
- ... (44 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-30T12:00:00Z"),
+         title: "New Pet Lucky Block!",
+         description: "A brand new lucky block has been added to Lucky Block Battlegrounds!\n\u2022 Break a Pet Lucky Block to instantly tame a random pet \ud83d\udc3e\n\u2022 Pets also will no longer disappear when entering spawn areas\n\u2022 Already at your pet limit? One of yo … [truncated]
+         image: "lucky_battlegrounds_pet_luckyblock.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Play now!",
+           action: {
+             type: "playGame",
+             game: "luckyBattlegrounds"
```

#### 59. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8834-L9164` → after: `L1164-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1164-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1164-L1176) · [Before (L8834-L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L8834-L9164)

```diff
- 
-           function HF(ww, Pw, Uw) {
-             var Fw, Dw = jw.ZTd;
-             ww.$$.on_destroy.push((function() {
-               return Dw()
-             }));
-             var uw, ow, Lw = Pw.pluginId,
-               Kw = void 0 === Lw ? "default" : Lw,
-               tw = Pw.showCmd,
-               ew = void 0 !== tw && tw,
-               Qw = Pw.filterType,
-               hw = void 0 === Qw ? "all" : Qw,
-               Ew = Pw.showTimestamps,
-               Zw = void 0 !== Ew && Ew,
-               gw = !1,
-               Ww = "",
- ... (315 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-29T12:00:00Z"),
+         title: "5 More New Guns!",
+         description: "5 brand new guns have been added to Clutch! They are available to buy and upgrade from the armoury.\n\u2022 SKAR: Hard hitting automatic assault rifle\n\u2022 Mini Izu: Rapid-fire machine pistol\n\u2022 DMR: Scoped marksman rifle for precision picks\n\u2022  … [truncated]
+         image: "new_guns_2.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out!",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 60. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9166-L9444` → after: `L1178-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1178-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1178-L1190) · [Before (L9166-L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9166-L9444)

```diff
- 
-           function GF(ww, Pw) {
-             (null == Pw || Pw > ww.length) && (Pw = ww.length);
-             for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
-             return Fw
-           }
-           var vF = function(ww, Uw) {
-               void 0 === Uw && (Uw = {}), Pw.Kn(Uw) || (Uw = {});
-               var Fw = ww ? ww.split("?") : [];
-               if (Fw.shift(), Fw.length > 0)
-                 for (var Dw, uw = xF(Fw = Fw.join("?").split("&")); !(Dw = uw()).done;) {
-                   var jw = Dw.value.split("=");
-                   try {
-                     Uw[jw[0]] = decodeURIComponent(jw[1])
-                   } catch (ww) {
-                     Uw[jw[0]] = jw[1]
- ... (263 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-27T13:00:00Z"),
+         title: "Goal Rush rework!",
+         description: "We're trying something new with Goal Rush, to hopefully make it more fun.\n\u2022 The pitch has been made much smaller, which should make every kick more impactful\n\u2022 You can now take possession of the ball while it's on the ground, and it will follow y … [truncated]
+         image: "goal_rush_rework.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Score now!",
+           action: {
+             type: "playGame",
+             game: "goalRush"
```

#### 61. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9446-L9700` → after: `L1192-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1192-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1192-L1204) · [Before (L9446-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9446-L9700)

```diff
- 
-           function rF(ww, Pw) {
-             (null == Pw || Pw > ww.length) && (Pw = ww.length);
-             for (var Uw = 0, Fw = new Array(Pw); Uw < Pw; Uw++) Fw[Uw] = ww[Uw];
-             return Fw
-           }
-           JF.origXMLHttpRequest = XMLHttpRequest;
-           var IF = function() {
-               function ww(ww, Pw, Uw) {
-                 this.resp = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.resp = ww, this.item = Pw, this.onUpdateCallback = Uw, this.mockReader()
-               }
-               var Uw = ww.prototype;
-               return Uw.set = function(ww, Pw, Uw) {
-                 return Reflect.set(ww, Pw, Uw)
-               }, Uw.get = function(ww, Pw) {
-                 var Uw = this,
- ... (239 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-24T09:00:00Z"),
+         title: "Sky Islands PvE mode",
+         description: "\n\u2022 PvE mode: Try out a more peaceful version of Sky Islands where players can't damage each other \u262e\ufe0f\n\u2022 Also added coal to islands, so you can actually smelt the iron and gold you find \ud83d\udd25",
+         image: "sky_islands_update_2.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 62. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9702-L9705` → after: `L1206-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1206-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1206-L1218) · [Before (L9702-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9702-L9705)

```diff
- 
-           function eD(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[11] = Pw[Uw][0], Fw[12] = Pw[Uw][1], Fw
+         }
+       }, {
+         date: new Date("2026-04-23T12:00:00Z"),
+         title: "New Guns in Cube Warfare!",
+         description: "The 4 new guns are now available in Cube Warfare! Unlock them from the shop and take them into Teams or Free-For-All:\n\u2022 FMR: Reliable burst fire rifle\n\u2022 Deagle: Classic handgun with a high damage output\n\u2022 Striker-12: Lethal fully automatic  … [truncated]
+         image: "new_guns_1.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try them out",
+           action: {
+             type: "playGame",
+             game: "shooting_tdm"
```

#### 63. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9707-L9710` → after: `L1220-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1220-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1220-L1232) · [Before (L9707-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9707-L9710)

```diff
- 
-           function QD(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[11] = Pw[Uw][0], Fw[12] = Pw[Uw][1], Fw
+         }
+       }, {
+         date: new Date("2026-04-22T12:00:00Z"),
+         title: "New Clutch Map: Station!",
+         description: "\ud83d\ude89 The new Station map has been added to Clutch.\n\nOutplay your opponents in this brand new train station arena!",
+         image: "clutch_station_map.jpg",
+         author: ["pegasys", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 64. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9712-L9715` → after: `L1234-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1234-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1234-L1246) · [Before (L9712-L9715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9712-L9715)

```diff
- 
-           function hD(ww, Pw, Uw) {
-             var Fw = ww.slice();
-             return Fw[11] = Pw[Uw][0], Fw[12] = Pw[Uw][1], Fw
+         }
+       }, {
+         date: new Date("2026-04-22T11:59:00Z"),
+         title: "Sky Islands update - Blitz mode and new islands",
+         description: "\n\u2022 Blitz mode: Fast-paced version of Sky Islands keeping you on your toes while you rush through the phases \u26a1\n\u2022 New islands: Snowy Mountain, Flowers and Pyramid \ud83d\uddfb\ud83c\udf38",
+         image: "skyislands_update_1.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "skyIslands"
```

#### 65. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9717-L9733` → after: `L1248-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1248-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1248-L1266) · [Before (L9717-L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9717-L9733)

```diff
- 
-           function ED(ww) {
-             var Pw, Uw, Fw;
-             return {
-               c: function() {
-                 Pw = (0, jw.fLW)("("), Uw = (0, jw.fLW)(ww[0]), Fw = (0, jw.fLW)(")")
-               },
-               m: function(ww, Dw) {
-                 (0, jw.$Tr)(ww, Pw, Dw), (0, jw.$Tr)(ww, Uw, Dw), (0, jw.$Tr)(ww, Fw, Dw)
-               },
-               p: function(ww, Pw) {
-                 1 & Pw && (0, jw.rTO)(Uw, ww[0])
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw), ww && (0, jw.ogt)(Uw), ww && (0, jw.ogt)(Fw)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-21T13:00:00Z"),
+         title: "New games - Sky Islands and Goal Rush!",
+         description: "Go check out the new games!\nSky Islands: Explore and play around in a sandbox of islands.\nFind loot and secrets, power up and compete for kills and diamonds \u2694\ufe0f\n\nGoal Rush: Become the best soccer player!\nUse dashes and powerups to make every ki … [truncated]
+         image: "skyislands_vs_goalrush.jpg",
+         author: ["jasninus", "Harry"]
+       }, {
+         date: new Date("2026-04-17T12:00:00Z"),
+         title: "New Guns!",
+         description: "4 brand new guns have been added to the game! They are available to buy and upgrade from the armoury in Clutch.\n\u2022 FMR: Reliable burst fire rifle\n\u2022 Deagle: Classic handgun with a high damage output\n\u2022 Striker-12: Lethal fully automatic shotgu … [truncated]
+         image: "new_guns_1.jpg",
+         author: ["pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Give them a try!",
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9735-L9751` → after: `L1268-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1268-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1268-L1280) · [Before (L9735-L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9735-L9751)

```diff
- 
-           function ZD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow = ww[0] > 0 && ED(ww);
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("dl"), Uw = (0, jw.bGB)("dd"), Fw = (0, jw.fLW)("Name "), ow && ow.c(), (Dw = (0, jw.bGB)("dd")).textContent = "Method", (uw = (0, jw.bGB)("dd")).textContent = "Status", (pw = (0, jw.bGB)("dd")).textContent = "Time", (0, jw.Ljt)(Uw, "class", "vc-t … [truncated]
-               },
-               m: function(ww, Lw) {
-                 (0, jw.$Tr)(ww, Pw, Lw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw), ow && ow.m(Uw, null), (0, jw.R3I)(Pw, Dw), (0, jw.R3I)(Pw, uw), (0, jw.R3I)(Pw, pw)
-               },
-               p: function(ww, Pw) {
-                 ww[0] > 0 ? ow ? ow.p(ww, Pw) : ((ow = ED(ww)).c(), ow.m(Uw, null)) : ow && (ow.d(1), ow = null)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw), ow && ow.d()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-15T12:00:00Z"),
+         title: "Nuketown has been reworked",
+         description: "The Nuketown map has been completely remade from the ground up.\n\nTry it out now in Clutch and let us know what you think!",
+         image: "nuketown_rework.jpg",
+         author: ["Harry", "pegasys"],
+         callToAction: {
+           color: "blue",
+           label: "Try it out",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 67. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9753-L9767` → after: `L1282-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1282-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1282-L1294) · [Before (L9753-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9753-L9767)

```diff
- 
-           function gD(ww) {
-             var Pw;
-             return {
-               c: function() {
-                 (Pw = (0, jw.bGB)("div")).textContent = "Empty", (0, jw.Ljt)(Pw, "slot", "empty"), (0, jw.Ljt)(Pw, "class", "vc-plugin-empty")
-               },
-               m: function(ww, Uw) {
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: jw.ZTd,
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
-             }
+         }
+       }, {
+         date: new Date("2026-04-10T15:02:00Z"),
+         title: "\u2728Cosmetic Shop!\u2728",
+         description: "The Cosmetic Shop has just opened! Three packs are available:\n\xa0\xa0\xa0\xa0Y2K: retro-futuristic streetwear vibes\n\xa0\xa0\xa0\xa0Spring: floral hats, animal suits and pastel looks\n\xa0\xa0\xa0\xa0Astro: spacesuits, alien skins and cosmic gear\n\n\u203 … [truncated]
+         image: "CosmeticPacks.jpg",
+         author: ["Harry", "Oliver"],
+         callToAction: {
+           color: "rainbow",
+           label: "Go to Shop!",
+           action: {
+             type: "openMenu",
+             menu: SO.s.COSMETIC_SHOP
```

#### 68. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9769-L9810` → after: `L1296-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1296-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1296-L1308) · [Before (L9769-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9769-L9810)

```diff
- 
-           function WD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw;
-             pw = new EP({
-               props: {
-                 content: ww[10].requestHeader
-               }
-             });
-             for (var Kw = Object.entries(ww[10].requestHeader), tw = [], ew = 0; ew < Kw.length; ew += 1) tw[ew] = nD(hD(ww, Kw, ew));
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("dl"), Fw = (0, jw.bGB)("dt"), Dw = (0, jw.fLW)("Request Headers\n                "), uw = (0, jw.bGB)("i"), (0, jw.YCL)(pw.$$.fragment), ow = (0, jw.DhX)();
-                 for (var ww = 0; ww < tw.length; ww += 1) tw[ww].c();
-                 (0, jw.Ljt)(uw, "class", "vc-table-row-icon"), (0, jw.Ljt)(Fw, "class", "vc-table-col vc-table-col-title"), (0, jw.Ljt)(Uw, "class", "vc-table-row vc-left-border")
-               },
-               m: function(ww, Kw) {
- ... (26 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-10T11:00:00Z"),
+         title: "The Frozen Wastes arrive in DimensionZ!",
+         description: "Check out the new Frozen Wastes Dimension!\nExplore new locations, from frigid lakes to an abandoned lab complex, fight new bosses for rare and legendary loot, and hunt down the Collector, a mysterious tradesman with special loot for sale!\n\nA new training  … [truncated]
+         image: "DimensionZ_FrozenWastes.jpg",
+         author: ["ellie"],
+         callToAction: {
+           color: "blue",
+           label: "Brave the cold!",
+           action: {
+             type: "playGame",
+             game: "extraction"
```

#### 69. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9812-L9829` → after: `L1310-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1310-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1310-L1328) · [Before (L9812-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9812-L9829)

```diff
- 
-           function nD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw = ww[11] + "",
-               Kw = ww[4](ww[12]) + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), Fw = (0, jw.fLW)(Lw), Dw = (0, jw.DhX)(), uw = (0, jw.bGB)("div"), pw = (0, jw.fLW)(Kw), ow = (0, jw.DhX)(), (0, jw.Ljt)(Uw, "class", "vc-table-col vc-table-col-2"), (0, jw.Ljt)(uw, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(ww, Lw) {
-                 (0, jw.$Tr)(ww, Pw, Lw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw), (0, jw.R3I)(Pw, Dw), (0, jw.R3I)(Pw, uw), (0, jw.R3I)(uw, pw), (0, jw.R3I)(Pw, ow)
-               },
-               p: function(ww, Pw) {
-                 1024 & Pw && Lw !== (Lw = ww[11] + "") && (0, jw.rTO)(Fw, Lw), 1024 & Pw && Kw !== (Kw = ww[4](ww[12]) + "") && (0, jw.rTO)(pw, Kw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-07T13:00:00Z"),
+         title: "Lighting has been added to Graphics Settings!",
+         description: "This new graphics setting makes the world look more dynamic and realistic, and is now available for everyone! While we are still optimising it, it will make the world generate a little slower, so try it out and let us know what you think!\n\nWe've also added … [truncated]
+         image: "lighting_setting_cave.jpg",
+         author: ["Tom", "Arthur"]
+       }, {
+         date: new Date("2026-04-07T10:00:00Z"),
+         title: "One Block shops and quests!",
+         description: "Check out the guild shops in the newly opened town hall!\nThese shops can be upgraded to unlock even more items.\n\nThere are also new daily and weekly quests!\nExplore the Hub as well for hidden chests\nThese mostly contain coins, but also something else... … [truncated]
+         image: "one_block_guilds.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Start mining!",
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9831-L9872` → after: `L1330-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1330-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1330-L1360) · [Before (L9831-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9831-L9872)

```diff
- 
-           function sD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw;
-             pw = new EP({
-               props: {
-                 content: ww[10].getData
-               }
-             });
-             for (var Kw = Object.entries(ww[10].getData), tw = [], ew = 0; ew < Kw.length; ew += 1) tw[ew] = aD(QD(ww, Kw, ew));
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("dl"), Fw = (0, jw.bGB)("dt"), Dw = (0, jw.fLW)("Query String Parameters\n                "), uw = (0, jw.bGB)("i"), (0, jw.YCL)(pw.$$.fragment), ow = (0, jw.DhX)();
-                 for (var ww = 0; ww < tw.length; ww += 1) tw[ww].c();
-                 (0, jw.Ljt)(uw, "class", "vc-table-row-icon"), (0, jw.Ljt)(Fw, "class", "vc-table-col vc-table-col-title"), (0, jw.Ljt)(Uw, "class", "vc-table-row vc-left-border")
-               },
-               m: function(ww, Kw) {
- ... (26 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-04-07T09:00:00Z"),
+         title: "Custom Games & Worlds - Code Editor and more!",
+         description: "A bunch of new updates have been added to creating Custom Games & Worlds!\n\u2022 Code Editor: A new and improved code editor with syntax highlighting and autocomplete\n\u2022 Mesh entities: You can now spawn custom Mesh Entities and Throwables\n\u2022 Lobby … [truncated]
+         image: "code_editor.jpg",
+         author: "Slushie"
+       }, {
+         date: new Date("2026-04-02T11:00:00Z"),
+         title: "The Bloxd SMP - Duels!",
+         description: "Lots of improvements to the Bloxd SMP!\n\u2022 1v1 Duels are now available from the spawn hub\n\u2022 You can now cancel your market listings at any time\n\u2022 Increased max number of listings (20 \u2192 50) per player",
+         image: "smp_update_duels.jpg",
+         author: "Stan"
+       }, {
+         date: new Date("2026-03-31T13:00:00Z"),
+         title: "Dress Up VS DimensionZ!",
+ ... (15 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9874-L9891` → after: `L1362-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1362-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1362-L1374) · [Before (L9874-L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9874-L9891)

```diff
- 
-           function aD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw = ww[11] + "",
-               Kw = ww[4](ww[12]) + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), Fw = (0, jw.fLW)(Lw), Dw = (0, jw.DhX)(), uw = (0, jw.bGB)("div"), pw = (0, jw.fLW)(Kw), ow = (0, jw.DhX)(), (0, jw.Ljt)(Uw, "class", "vc-table-col vc-table-col-2"), (0, jw.Ljt)(uw, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(ww, Lw) {
-                 (0, jw.$Tr)(ww, Pw, Lw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw), (0, jw.R3I)(Pw, Dw), (0, jw.R3I)(Pw, uw), (0, jw.R3I)(uw, pw), (0, jw.R3I)(Pw, ow)
-               },
-               p: function(ww, Pw) {
-                 1024 & Pw && Lw !== (Lw = ww[11] + "") && (0, jw.rTO)(Fw, Lw), 1024 & Pw && Kw !== (Kw = ww[4](ww[12]) + "") && (0, jw.rTO)(pw, Kw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-26T12:00:00Z"),
+         title: "New Clutch Map: Construction!",
+         description: "\ud83c\udfd7\ufe0f The new Construction map has been added to Clutch.\n\nOutplay your opponents in on this multi level arena!",
+         image: "clutch_construction_map.jpg",
+         author: ["pegasys", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "clutch"
```

#### 72. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9893-L9927` → after: `L1376-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1376-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1376-L1388) · [Before (L9893-L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9893-L9927)

```diff
- 
-           function AD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw;
- 
-             function Kw(ww, Pw) {
-               return "string" == typeof ww[10].postData ? dD : lD
-             }
-             pw = new EP({
-               props: {
-                 content: ww[10].postData
-               }
-             });
-             var tw = Kw(ww),
-               ew = tw(ww);
-             return {
-               c: function() {
- ... (19 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-24T11:00:00Z"),
+         title: "Tsunami Gauntlet!",
+         description: '\u26a0\ufe0fGet ready to test your skills in the Gauntlet!\u26a0\ufe0f\n\u2022 Complete courses with parkour and mobs while still avoiding the waves \ud83c\udf0a\n\u2022 Are you bold enough to try Nightmare difficulty? \ud83d\udc80\n\u2022 Earn diamonds for  … [truncated]
+         image: "tsunami_gauntlet.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 73. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9929-L9955` → after: `L1390-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1390-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1390-L1414) · [Before (L9929-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9929-L9955)

```diff
- 
-           function lD(ww) {
-             for (var Pw, Uw = Object.entries(ww[10].postData), Fw = [], Dw = 0; Dw < Uw.length; Dw += 1) Fw[Dw] = HD(eD(ww, Uw, Dw));
-             return {
-               c: function() {
-                 for (var ww = 0; ww < Fw.length; ww += 1) Fw[ww].c();
-                 Pw = (0, jw.cSb)()
-               },
-               m: function(ww, Uw) {
-                 for (var Dw = 0; Dw < Fw.length; Dw += 1) Fw[Dw].m(ww, Uw);
-                 (0, jw.$Tr)(ww, Pw, Uw)
-               },
-               p: function(ww, Dw) {
-                 if (1040 & Dw) {
-                   var uw;
-                   for (Uw = Object.entries(ww[10].postData), uw = 0; uw < Uw.length; uw += 1) {
- ... (11 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-23T12:00:00Z"),
+         title: "Knockout VS Clutch!",
+         description: "Two new game modes are here for you to try:\n\u2022 KNOCKOUT: Bonk your way to victory in this chaotic boat brawl \ud83d\udea3\n\u2022 CLUTCH: Pick your loadout, buy upgrades, and outplay your opponents in fast paced shooting combat \ud83d\udd2b",
+         image: "knockout_vs_clutch.jpg",
+         author: ["pegasys"]
+       }, {
+         date: new Date("2026-03-19T16:00:00Z"),
+         title: "Torch and Neon blocks!",
+         description: "New blocks have been added!\n\u2022 Normal torches are crafted using planks and coal\n\u2022 Colourful torches are crafted at artisan benches using torches and flowers\n\u2022 Colourful neon blocks are crafted at artisan benches using colourful torches and g … [truncated]
+         image: "torch_and_neon.jpg",
+         author: ["Tom", "Harry"]
+       }, {
+         date: new Date("2026-03-18T16:00:00Z"),
+         title: "Fishing: Fire & Ice!",
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9957-L9973` → after: `L1416-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1416-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1416-L1428) · [Before (L9957-L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9957-L9973)

```diff
- 
-           function dD(ww) {
-             var Pw, Uw, Fw, Dw = ww[10].postData + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("pre"), Fw = (0, jw.fLW)(Dw), (0, jw.Ljt)(Uw, "class", "vc-table-col vc-table-col-value vc-max-height-line"), (0, jw.Ljt)(Uw, "data-scrollable", "1"), (0, jw.Ljt)(Pw, "class", "vc-table-row vc-left-border vc-small")
-               },
-               m: function(ww, Dw) {
-                 (0, jw.$Tr)(ww, Pw, Dw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw)
-               },
-               p: function(ww, Pw) {
-                 1024 & Pw && Dw !== (Dw = ww[10].postData + "") && (0, jw.rTO)(Fw, Dw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
-               }
- ... (1 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-18T11:00:00Z"),
+         title: "Alien Invasion in Tsunami!",
+         description: "Check out the new Alien Invasion event in Tsunami!\n\u2022 UFOs are abducting brainrots to ENHANCE them. Be careful not to get abducted yourself \ud83d\udef8\n\u2022 Use the vote menu to pick the next Ultimate Event \ud83d\uddf3\ufe0f\n\u2022 Also go check o … [truncated]
+         image: "tsunami_alien_invasion.jpg",
+         author: ["jasninus"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+           action: {
+             type: "playGame",
+             game: "tsunami"
```

#### 75. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9975-L9992` → after: `L1430-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L1430-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/267.js#L1430-L1448) · [Before (L9975-L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/267.js#L9975-L9992)

```diff
- 
-           function HD(ww) {
-             var Pw, Uw, Fw, Dw, uw, pw, ow, Lw = ww[11] + "",
-               Kw = ww[4](ww[12]) + "";
-             return {
-               c: function() {
-                 Pw = (0, jw.bGB)("div"), Uw = (0, jw.bGB)("div"), Fw = (0, jw.fLW)(Lw), Dw = (0, jw.DhX)(), uw = (0, jw.bGB)("div"), pw = (0, jw.fLW)(Kw), ow = (0, jw.DhX)(), (0, jw.Ljt)(Uw, "class", "vc-table-col vc-table-col-2"), (0, jw.Ljt)(uw, "class", "vc-table-col vc-table- … [truncated]
-               },
-               m: function(ww, Lw) {
-                 (0, jw.$Tr)(ww, Pw, Lw), (0, jw.R3I)(Pw, Uw), (0, jw.R3I)(Uw, Fw), (0, jw.R3I)(Pw, Dw), (0, jw.R3I)(Pw, uw), (0, jw.R3I)(uw, pw), (0, jw.R3I)(Pw, ow)
-               },
-               p: function(ww, Pw) {
-                 1024 & Pw && Lw !== (Lw = ww[11] + "") && (0, jw.rTO)(Fw, Lw), 1024 & Pw && Kw !== (Kw = ww[4](ww[12]) + "") && (0, jw.rTO)(pw, Kw)
-               },
-               d: function(ww) {
-                 ww && (0, jw.ogt)(Pw)
- ... (2 more removed lines; see GitHub link above)
+         }
+       }, {
+         date: new Date("2026-03-17T09:00:00Z"),
+         title: "Simon Says VS The Bloxd SMP",
+         description: "Check out the new Simon Says and The Bloxd SMP games!\n\u2022 Simon Says: Carefully follow Simon's bizarre instructions to complete a series of competitive tasks! \ud83e\udd14\n\u2022 The Bloxd SMP: Trade, Sell and Buy to become the wealthiest player in all  … [truncated]
+         image: "update_simon_says_vs_the_bloxd_smp.jpg",
+         author: ["Stan"]
+       }, {
+         date: new Date("2026-03-11T09:00:00Z"),
+         title: "Base skins and more brainrots!",
+         description: "Lots of new stuff in Tsunami Steal Brainrots!\n\u2022 Show off your wealth and customize your base with new skins! \u2728\n\u2022 Look out for the new brainrots, who can get one of each first? \ud83d\udd0d\n\u2022 Spawn cannon upgrade which lets you skip som … [truncated]
+         image: "tsunami_update_3.jpg",
+         author: ["jasninus", "Harry"],
+         callToAction: {
+           color: "blue",
+           label: "Try it now",
+ ... (3 more added lines; see GitHub link above)
```
