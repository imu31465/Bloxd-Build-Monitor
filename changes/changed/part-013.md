# Changed — Bundle Modifications Report (Part 013 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `13 / 84` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 25. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L837-L858` → after: `L206-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L206-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L206-L389) · [Before (L837-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L837-L858)

```diff
- 
-     function TG() {
-       return QV.b.refetchWhileShown()
-     }
- 
-     function cG(VV) {
-       let {
-         price: GV,
-         item: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, XV.D)(), lV = (0, GG.e)(6e4), fV = 1 === GV ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, oV.jsx)("div", {
-         className: "CreatorPurchaseHint",
- ... (6 more removed lines; see GitHub link above)
+     const ti = [
+       [1, "Mouse1"],
+       [4, "Mouse2"],
+       [2, "Mouse3"],
+       [8, "Mouse4"],
+       [16, "Mouse5"]
+     ];
+     class Ti {
+       constructor(ii) {
+         this.source = ii, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(zi.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
+           this.keyTable = null
+         })), ii.onPlayStateChanged((() => {
+           this.playStateChanged()
+         }))
+       }
+       onKey(ii) {
+ ... (168 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L862-L889` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L393-L394) · [Before (L862-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L862-L889)

```diff
-       const {
-         t: GV
-       } = (0, XV.D)(), {
-         prompt: FV
-       } = VV;
-       return FV.isHeld ? (0, oV.jsx)(aG, {
-         prompt: FV,
-         title: GV("creatorPurchase:titleMember", {
-           item: FV.name
-         }),
-         children: (0, oV.jsx)(gV.h, {
-           className: "CreatorPurchaseOk",
-           padDefaultFocus: !0,
-           onClick: VV.onClose,
-           children: GV("creatorPurchase:ok")
-         })
- ... (12 more removed lines; see GitHub link above)
+       var ui;
+       return null !== (ui = ii.composedPath()[0]) && void 0 !== ui ? ui : ii.target
```

#### 27. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L892-L907` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L397-L400) · [Before (L892-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L892-L907)

```diff
-     function aG(VV) {
-       let {
-         prompt: GV,
-         title: FV,
-         children: kV
-       } = VV;
-       return (0, oV.jsxs)("div", {
-         className: "PremiumCurrencyPurchase CreatorPurchase",
-         children: [(0, oV.jsx)(UV, {
-           title: FV,
-           aside: null
-         }), (0, oV.jsx)(uV, {
-           prompt: GV,
-           price: !1
-         }), kV]
-       })
+     function gi(ii, ui) {
+       return ii.push(ui), () => {
+         const Ui = ii.indexOf(ui); - 1 !== Ui && ii.splice(Ui, 1)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L910-L1004` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L406-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L406-L408) · [Before (L910-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L910-L1004)

```diff
-     function BG(VV) {
-       var GV, FV;
-       let {
-         prompt: kV,
-         buy: iV,
-         onOpenMemberCores: lV,
-         onLogIn: fV
-       } = VV;
-       const {
-         t: KV
-       } = (0, XV.D)(), yV = (0, VG.i)(QV.b, !1), {
-         reading: IV,
-         read: dV
-       } = xV(QV.b, {
-         skip: kV.isTest,
-         watch: TG
- ... (79 more removed lines; see GitHub link above)
+     function ni() {
+       var ii;
+       return (null !== (ii = Ri.e.get("customButtons")) && void 0 !== ii ? ii : []).filter(vi.g).map((ii => ii.keycode))
```

#### 29. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1121-L1135` → after: `L411-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L411-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L411-L425) · [Before (L1121-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1121-L1135)

```diff
-     function CG(VV) {
-       let {
-         prompt: GV,
-         gate: FV,
-         close: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, XV.D)(), {
-         wrapperProps: lV
-       } = wV(FV);
-       return (0, oV.jsxs)("div", {
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${mG}ms`
+     function Vi() {
+       return null === ji && "0" !== String(Xi.i.getItem(ri)) && (ji = new Ti({
+         isInPlay: () => "inGame" === ei.c.get("gameState") && !(0, li.q)() && !(0, Wi.e)() && !(0, Di.b)(),
+         isTyping: Ii.c,
+         getBindings: () => ({
+           ...Zi.x,
+           customButtons: ni(),
+           pageKeys: (0, Gi.f)()
+         }),
+         ignoredActions: ki,
+         onBindingsChanged: ii => {
+           mi.h.subscribe("customBindingsChanged", ii), Ri.e.subscribe("customButtons", ii), Ri.e.subscribeReset(ii), (0, Gi.g)(ii)
+         },
+         onPlayStateChanged: ii => {
+           (0, Ii.g)(ii), (0, Wi.k)(ii), (0, li.C)(ii), mi.h.subscribe("appManagerUpdated|gameState", ii)
```

#### 30. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1137-L1198` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L427-L429) · [Before (L1137-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1137-L1198)

```diff
-         children: [(0, oV.jsx)(UV, {
-           title: iV("creatorPurchase:got", {
-             item: GV.name
-           }),
-           aside: GV.isTest && (0, oV.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: iV("creatorPurchase:testBadge")
-           })
-         }), (0, oV.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, oV.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
-             children: [(0, oV.jsx)("div", {
-               className: "CreatorPurchaseSuccessRays"
-             }), (0, oV.jsx)("div", {
-               className: "CreatorPurchaseSuccessConfetti",
- ... (46 more removed lines; see GitHub link above)
+         isOnGame: ii => ii instanceof Element && (0, Si.j)(ii) && !(0, Pi.j)(ii),
+         now: Qi.d
+       }), ji.listen(window, document)), ji
```

#### 31. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1202-L1285` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L447) · [Before (L1202-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1202-L1285)

```diff
-       const {
-         prompt: GV
-       } = VV;
-       let FV = !1,
-         kV = !1,
-         iV = () => {},
-         dV = null;
-       const XV = () => {
-           dV ??= function(VV) {
-             const GV = new YV(mG, (() => performance.now())),
-               FV = lV.NotificationProvider.showCustomPopup({
-                 body: FV => (0, oV.jsx)(CG, {
-                   prompt: VV,
-                   gate: GV,
-                   close: FV
-                 }),
- ... (68 more removed lines; see GitHub link above)
+       return ii instanceof Element && ii.hasAttribute(Wi)
```

#### 32. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1290-L1292` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L451-L452) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1290-L1292)

```diff
-     function uG(VV, GV) {
-       const FV = VV.waitingBuy;
-       VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
+     function Ii(ii) {
+       Gi = ii
```

#### 33. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1295-L1300` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L455-L460) · [Before (L1295-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1295-L1300)

```diff
-     function rG(VV, GV) {
-       kV.gameBridge.send("answerCreatorPurchase", {
-         xK: VV,
-         accepted: !0,
-         sK: GV
-       })
+     function vi() {
+       const ii = document.createElement("div"),
+         {
+           style: ui
+         } = ii;
+       return ui.position = "absolute", ui.left = "0", ui.right = "0", ui.pointerEvents = "none", ii
```

#### 34. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1304-L1308` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L464-L465) · [Before (L1304-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1304-L1308)

```diff
-       kV.gameBridge.send("answerCreatorPurchase", {
-         xK: VV,
-         accepted: !1,
-         sK: 0
-       })
+       const ui = vi();
+       return ui.style[ii] = "0", ui.style.height = 100 * ei.b + "%", ui.style.background = "#000000", ui.style.pointerEvents = "auto", Pi(ui), ui
```

#### 35. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1312` → after: `L469-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L469-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L469-L476) · [Before (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1312)

```diff
-       return "notEnoughCores" === VV || "alreadyMember" === VV ? (console.warn(`Creator purchase: a product prompt got the membership state ${VV}`), "failed") : VV
+       ii.setAttribute(Wi, "");
+       const ui = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       ii.addEventListener("mousedown", Zi), ii.addEventListener("contextmenu", Di);
+       for (const Ui of ui) ii.addEventListener(Ui, Di);
+       return () => {
+         ii.removeAttribute(Wi), ii.removeEventListener("mousedown", Zi), ii.removeEventListener("contextmenu", Di);
+         for (const Ui of ui) ii.removeEventListener(Ui, Di)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1316-L1351` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L480) · [Before (L1316-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1316-L1351)

```diff
-       return "notEnough" === VV ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : VV
-     }
- 
-     function SG(VV, GV) {
-       const FV = {
-           sku: VV.cpSku,
-           name: VV.cpName,
-           description: VV.cpDescription,
-           icon: VV.cpIcon,
-           price: VV.cpPrice,
-           gameName: VV.cpGameName,
-           isTest: VV.cpIsTest,
-           isHeld: VV.cpIsHeld
-         },
-         kV = VV => FV => function(VV, GV, FV) {
-           return new Promise((kV => {
- ... (20 more removed lines; see GitHub link above)
+       ii.preventDefault(), ii.stopPropagation()
```

#### 37. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1355-L1356` → after: `L484-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L484-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L484-L492) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1355-L1356)

```diff
-       const GV = VV;
-       "prompt" === GV.cpMsg ? function(VV) {
+       Di(ii);
+       const ui = document.activeElement;
+       ui instanceof HTMLElement && ui !== document.body && ui.blur()
+     }
+     class Xi {
+       constructor(ii) {
+         this.getContainer = ii, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(ii, ui) {
```

#### 38. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1358-L1373` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L494) · [Before (L1358-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1358-L1373)

```diff
-         if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
-         const FV = {
-             xK: VV.cpPromptId,
-             close: () => {},
-             showSuccess: () => {},
-             ended: !1,
-             declined: !1,
-             waitingBuy: null
-           },
-           kV = UG(SG(VV, FV));
-         FV.close = kV.close, FV.showSuccess = kV.showSuccess, EG = FV, (0, iV.d)((() => {
-           FV.ended = !0, kV.close(), uG(FV, "failed"), EG === FV && (EG = null)
-         })), kV.result.then((VV => {
-           "declined" !== VV || FV.ended || (FV.declined = !0, ZG(FV.xK))
-         }))
-       }(GV) : "state" === GV.cpMsg ? function(VV) {
+         if (!this.elements && ui <= 0) return;
```

#### 39. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1375-L1412` → after: `L496-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L496-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L496-L500) · [Before (L1375-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1375-L1412)

```diff
-           cpPromptId: GV,
-           cpState: FV
-         } = VV, kV = EG, iV = "notEnough" === FV || "notEnoughCores" === FV;
-         (null === kV || void 0 === kV ? void 0 : kV.xK) !== GV || kV.ended || iV && null === kV.waitingBuy || (iV || (kV.ended = !0), "closed" === FV || null === kV.waitingBuy ? kV.close() : "purchased" === FV && kV.showSuccess(), uG(kV, "closed" === FV ? "failed" : FV))
-       }(GV) : console.warn("Creator purchase: unknown game message", VV)
-     }
-   },
-   10094: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
-     }
- 
-     function iV(VV, GV, FV) {
-       const iV = GV - VV.freeCores;
-       if (iV <= 0) return null;
-       const lV = kV(VV, GV);
- ... (22 more removed lines; see GitHub link above)
+           fade: ei
+         } = this.getElements(), Ri = null !== (Ui = Gi) && void 0 !== Ui ? Ui : this.getContainer();
+         ei.parentElement !== Ri && Ri.appendChild(ei);
+         const Wi = this.markHost(ui > 0 ? Gi : null, ui >= 1);
+         (ii !== this.colour || ui !== this.alpha || Wi) && (ii !== this.colour && (ei.style.background = ii), ei.style.opacity = String(ui), ei.style.display = ui > 0 ? "" : "none", this.fadeKeeperHosts(ui), this.colour = ii, this.alpha = ui)
```

#### 40. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1414-L1420` → after: `L502-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L502-L506) · [Before (L1414-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1414-L1420)

```diff
-       yV.sort(((VV, GV) => GV.cores - VV.cores));
-       const XV = [];
-       let MV = 0,
-         LV = 0;
-       for (const [kV, eV] of yV.entries()) {
-         if (MV >= fV) break;
-         XV.push(eV), MV += eV.cores, LV = kV
+       fadeKeeperHosts(ii) {
+         var ui;
+         const Ui = null === (ui = this.markedHost) || void 0 === ui ? void 0 : ui.parentElement;
+         if (Ui)
+           for (const ei of Ui.querySelectorAll("[data-camera-keeper-host]")) ei.style.setProperty("--camera-fade-alpha", String(ii))
```

#### 41. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1422-L1429` → after: `L508-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L508-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L508-L545) · [Before (L1422-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1422-L1429)

```diff
-       const jV = XV[XV.length - 1],
-         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
-       return void 0 !== RV && (XV[XV.length - 1] = RV), {
-         shortBy: iV,
-         kind: "locked",
-         until: dV,
-         toEnd: XV,
-         upgradeTo: lV
+       setLetterbox(ii, ui) {
+         if (ii === this.letterbox) return;
+         if (!this.elements && !ii) return;
+         const {
+           top: Ui,
+           bottom: ei
+         } = this.getElements();
+         this.letterbox = ii;
+         const Ri = !ui || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         Ui.style.transition = Ri, ei.style.transition = Ri, Ui.style.transform = ii ? "translateY(0)" : "translateY(-100%)", ei.style.transform = ii ? "translateY(0)" : "translateY(100%)"
+       }
+       clear() {
+         const {
+           elements: ii
+         } = this;
+         ii && (this.markHost(null, !1), ii.fade.remove(), ii.top.remove(), ii.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1447` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L549) · [Before (L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1447)

```diff
-   39356: (VV, GV, FV) => {
+   42322: (ii, ui, Ui) => {
```

#### 43. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1449` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L551-L552) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1449)

```diff
-       d: () => fV
+       b: () => ei,
+       f: () => Ri
```

#### 44. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1451-L1491` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L554-L555) · [Before (L1451-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1451-L1491)

```diff
-     var kV = FV(76);
-     const iV = 2e3,
-       lV = 10;
- 
-     function fV(VV) {
-       let {
-         waiting: GV,
-         store: FV,
-         data: fV,
-         arrived: KV,
-         onArrived: yV,
-         onGaveUp: IV
-       } = VV;
-       const dV = (0, kV.useRef)({
-         arrived: KV,
-         onArrived: yV,
- ... (25 more removed lines; see GitHub link above)
+     const ei = .12,
+       Ri = 1 - 2 * ei
```

#### 45. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1493` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L557) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1493)

```diff
-   10106: (VV, GV, FV) => {
+   42811: (ii, ui, Ui) => {
```

#### 46. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1495` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L559-L561) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1495)

```diff
-       d: () => iV
+       c: () => mi,
+       f: () => li,
+       g: () => Gi
```

#### 47. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1497` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L563-L564) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1497)

```diff
-     var kV = FV(1565);
+     const ei = new Map,
+       Ri = [];
```

#### 48. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1499-L1505` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L566-L567) · [Before (L1499-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1499-L1505)

```diff
-     function iV(VV, GV, FV) {
-       return (0, kV.i)(VV, GV, function(VV) {
-         return 6e4 * Math.ceil(VV / 6e4)
-       }(FV), {
-         month: "short",
-         day: "numeric"
-       })
+     function Wi() {
+       for (const ii of Ri) ii()
```

#### 49. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1514-L1570` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L570-L574) · [Before (L1514-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1514-L1570)

```diff
-     function iV(VV, GV, FV) {
-       const iV = (0, kV.p)(VV, GV),
-         lV = FV.map((VV => {
-           let {
-             membershipName: GV,
-             game: FV
-           } = VV;
-           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
-             membership: GV,
-             game: FV.name
-           })
-         }));
-       return new Intl.ListFormat(iV, {
-         type: "conjunction"
-       }).format(lV)
-     }
- ... (41 more removed lines; see GitHub link above)
+     function mi(ii) {
+       var ui;
+       return ei.set(ii, (null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : 0) + 1), Wi(), () => {
+         const ui = ei.get(ii) - 1;
+         0 === ui ? ei.delete(ii) : ei.set(ii, ui), Wi()
```

#### 50. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1576-L1584` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L579) · [Before (L1576-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1576-L1584)

```diff
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
-       }
+       return [...ei.keys()]
```

#### 51. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1587-L1588` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L582-L583) · [Before (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1587-L1588)

```diff
-     function MV(VV, GV) {
-       return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
+     function Gi(ii) {
+       Ri.push(ii)
```

#### 52. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1591` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L586) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1591)

```diff
-   10068: (VV, GV, FV) => {
+   42813: (ii, ui, Ui) => {
```

#### 53. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1594-L1598` → after: `L589-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L589-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L589-L596) · [Before (L1594-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1594-L1598)

```diff
-       d: () => IV,
-       e: () => fV,
-       h: () => dV,
-       i: () => KV,
-       k: () => lV
+       c: () => Qi,
+       f: () => zi,
+       j: () => vi,
+       l: () => Zi,
+       p: () => Pi,
+       r: () => Ii,
+       s: () => Di,
+       w: () => Si
```

#### 54. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1600-L1616` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L598) · [Before (L1600-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1600-L1616)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(41550);
```

#### 55. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1618-L1619` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L600-L601) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1618-L1619)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
+       memoryBytes: () => 0,
+       busy: () => !1
```

#### 56. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1623-L1626` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L609) · [Before (L1623-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1623-L1626)

```diff
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
-       }))
+       Wi = ii
```

#### 57. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1629-L1630` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L612-L613) · [Before (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1629-L1630)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
+     function vi() {
+       return Wi
```

#### 58. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1633-L1641` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L616-L617) · [Before (L1633-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1633-L1641)

```diff
-     function dV(VV, GV, FV) {
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
-       })))
+     function Si(ii) {
+       mi = ii, Gi = null === ii ? Ri : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri
```

#### 59. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1658-L1659` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L620-L621) · [Before (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1658-L1659)

```diff
-     function dV(VV) {
-       return null !== VV && VV.info.store === (0, fV.getBillingStore)()
+     function Pi() {
+       return mi
```

#### 60. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1663` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L625) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1663)

```diff
-       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+       li = ii
```

#### 61. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1666-L1676` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L628-L629) · [Before (L1666-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1666-L1676)

```diff
-     function MV(VV) {
-       let {
-         subscription: GV,
-         reload: FV
-       } = VV;
-       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
-       return null === GV || 0 === kV.length ? null : {
-         subscription: GV,
-         levels: kV,
-         reload: FV
-       }
+     function Zi() {
+       return li
```

#### 62. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1679-L1691` → after: `L632-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L632-L634) · [Before (L1679-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1679-L1691)

```diff
-     function LV(VV) {
-       let {
-         subscription: GV
-       } = VV;
-       const FV = dV(GV),
-         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
-         lV = FV ? GV.info.pendingProductId : null,
-         fV = null === lV ? null : (0, iV.I)(lV);
-       return null === GV || 0 === kV.length && null === fV ? null : {
-         subscription: GV,
-         levels: kV,
-         movingTo: fV
-       }
+     function Xi() {
+       var ii, ui;
+       return !0 === (null === (ii = mi) || void 0 === ii || null === (ui = ii.currentViewer) || void 0 === ui ? void 0 : ui.inPlayback)
```

#### 63. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1701-L1737` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L637-L641) · [Before (L1701-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1701-L1737)

```diff
-     function RV(VV) {
-       let {
-         inPopup: GV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FV = (0, fV.useMemberCorePlansSold)(),
-         {
-           offer: dV,
-           purchaseUnderWay: XV,
-           notice: MV,
-           subscribeHeld: LV,
-           mountedRef: RV,
-           checkOut: eV,
-           retry: gV
-         } = (0, IV.g)(jV, VV),
-         [YV, wV] = (0, kV.useState)(!1);
-       let oV = null;
- ... (21 more removed lines; see GitHub link above)
+     function Qi(ii, ui, Ui) {
+       let Ri = "off";
+       return !0 === (null === ii || void 0 === ii ? void 0 : ii.recording) ? Ri = "rec" : ui ? Ri = "busy" : !0 === (null === ii || void 0 === ii ? void 0 : ii.clipping) && (Ri = "clip"), "off" === Ri && 0 === Ui ? null : {
+         recState: Ri,
+         recorderMiB: Math.round(Ui / ei.h)
```

#### 64. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1741` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L650) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1741)

```diff
-   10078: (VV, GV, FV) => {
+   41550: (ii, ui, Ui) => {
```

#### 65. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1744` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L653-L654) · [Before (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1744)

```diff
-       h: () => YV
+       h: () => Ri,
+       k: () => Wi
```

#### 66. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1746-L1758` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L656-L657) · [Before (L1746-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1746-L1758)

```diff
-     var kV = FV(76),
-       iV = FV(4824),
-       lV = FV(4821),
-       fV = FV(162),
-       KV = FV(1472),
-       yV = FV(2223),
-       IV = FV(2727),
-       dV = FV(4875),
-       XV = FV(5132),
-       MV = FV(5136),
-       LV = FV(5113),
-       jV = FV(4801),
-       RV = FV(4808);
+     const ei = 1024,
+       Ri = 1024 * ei;
```

#### 67. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1760-L1768` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L659-L660) · [Before (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1760-L1768)

```diff
-     function eV(VV, GV) {
-       let {
-         customerInfo: FV
-       } = VV;
-       const kV = (0, fV.d)(FV.entitlements, GV);
-       if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
-         let [, GV] = VV;
-         return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
-       }))
+     function Wi(ii) {
+       return (ii / Ri).toFixed(1)
```

#### 68. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1772-L1773` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L678) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1772-L1773)

```diff
-       var GV;
-       return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
+       return void 0 === ii ? -1 : Ri.indexOf(ii)
```

#### 69. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1777-L1875` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L682) · [Before (L1777-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1777-L1875)

```diff
-       var FV;
-       const {
-         userContext: iV
-       } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
-       OV.current = VV;
-       const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
-       (0, kV.useEffect)((() => {
-         if (!wV) return;
-         let VV = !1;
-         const GV = () => {
-           (async function(VV) {
-             var GV, FV;
-             const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV … [truncated]
-             return [kV, null === fV ? iV : await (0, jV.i)(fV)]
-           })(OV.current).then((GV => {
-             let [FV, kV] = GV;
- ... (83 more removed lines; see GitHub link above)
+       return li(ui) > li(ii) ? ui : ii
```

#### 70. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1878-L1888` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L685) · [Before (L1878-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1878-L1888)

```diff
-   9784: (VV, GV, FV) => {
-     function kV(VV) {
-       let GV = lV[VV];
-       const FV = VV.split(" ");
-       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
-         const VV = FV.join(" "),
-           kV = iV[VV];
-         kV && (GV = kV)
-       }
-       return GV
-     }
+   9900: (ii, ui, Ui) => {
```

#### 71. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L1891-L2086` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L688) · [Before (L1891-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L1891-L2086)

```diff
-       d: () => kV
-     });
-     const iV = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
- ... (180 more removed lines; see GitHub link above)
+       e: () => Wi,
```

#### 72. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2088-L2089` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L690) · [Before (L2088-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L2088-L2089)

```diff
-       m: () => XV,
-       p: () => MV
+       k: () => Ii
```

#### 73. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2091-L2097` → after: `L692-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L692-L699) · [Before (L2091-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L2091-L2097)

```diff
-     var kV = FV(9778),
-       iV = FV(9791),
-       lV = FV(9784),
-       fV = FV(162);
-     const KV = new Set(["Air", "Unloaded", "temp"]),
-       yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       IV = new Set(kV.f);
+     const ei = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ii => `Key${ii}`)), ...Array.from({
+         length: 10
+       }, ((ii, ui) => `Digit${ui}`)), ...Array.from({
+         length: 12
+       }, ((ii, ui) => `F${ui+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((ii, ui) => `Numpad${ui}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Ri = new Map(ei.map(((ii, ui) => [ii, ui])));
```

#### 74. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2101` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L703) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L2101)

```diff
-       return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
+       return null !== (ui = Ri.get(ii)) && void 0 !== ui ? ui : 0
```

#### 75. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2105` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L708) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L2105)

```diff
-       return IV.has(VV)
+       return /^Key[A-Z]$/.test(ii) ? "letter" : /^(Digit|Numpad)\d$/.test(ii) ? "digit" : mi.has(ii) ? "symbol" : null
```

#### 76. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L2109` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/174.js#L713) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/174.js#L2109)

```diff
-       return dV(VV) || XV(VV)
+       return 1 << Gi.indexOf(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   43260: (VV, GV, FV) => {
+   43834: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L6-L8)

```diff
-       emptyColumnHeight: () => wV,
-       loadHeatmapSchematic: () => oV,
-       readSchematicBlocks: () => OV
+       default: () => zu
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L10` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L8-L25) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L10)

```diff
-     var kV = FV(3449),
+     Ui(8242), Ui(9931), Ui(9902);
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(8144),
+       mi = Ui(1845),
+       li = Ui(1956),
+       Gi = Ui(2013),
+       Ii = Ui(1939),
+       vi = Ui(2038),
+       Si = Ui(9925),
+       Pi = Ui(9929),
+       Di = Ui(8225),
+       Zi = Ui(9952),
+       Xi = Ui(1557),
+       Qi = Ui(1807),
+       zi = Ui(1397),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L12-L41` → after: `L27-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L27-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L27-L93) · [Before (L12-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L12-L41)

```diff
-       lV = FV(3408),
-       fV = FV(43267),
-       KV = FV(948),
-       yV = FV(9799),
-       IV = FV(43285);
-     const dV = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
-       }],
-       XV = [{
- ... (14 more removed lines; see GitHub link above)
+       Oi = Ui(9974),
+       ti = Ui(5328),
+       Ti = Ui(2304),
+       qi = Ui(7470),
+       gi = Ui(10212),
+       ri = Ui(9966),
+       ki = Ui(1366);
+     const ji = 40,
+       ni = (0, ei.memo)((function(ii) {
+         let {
+           name: ui,
+           assets: Ui,
+           picked: ei,
+           onPick: Ri
+         } = ii;
+         const Wi = (0, Oi.l)(ui) ? (0, ri.g)(ui) : ui;
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L43-L70` → after: `L95-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L95-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L95-L309) · [Before (L43-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L43-L70)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...dV, {
-               name: "rle",
-               type: "bytes"
-             }]
-           }
-         }
-       }],
-       MV = iV().Type.forSchema({
-         type: "record",
-         fields: XV
-       }),
- ... (12 more removed lines; see GitHub link above)
+         value: "symbols",
+         label: mi("creatorMonetise:iconKind_symbols")
+       }]), [mi]);
+       return (0, ki.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, ki.jsx)(Ti.c, {
+           className: "CreatorProductIconSearch",
+           placeholderText: mi("creatorMonetise:iconSearch"),
+           ariaLabel: mi("creatorMonetise:iconSearch"),
+           onValueChange: vi,
+           enterKeyHint: "search",
+           passEscape: !0
+         }), !Pi && (0, ki.jsx)(ti.e, {
+           className: "CreatorProductIconKind",
+           options: Xi,
+           value: li,
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L73-L93` → after: `L325-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L325-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L325-L356) · [Before (L73-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L73-L93)

```diff
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: dV
-           }
-         }]
-       }),
-       jV = 2,
-       RV = 6,
-       eV = 16,
-       gV = 4096,
-       YV = KV.h.UX,
-       wV = -2147483648;
-     async function oV(VV) {
-       const GV = await (0, IV.e)(),
- ... (5 more removed lines; see GitHub link above)
+         }), (0, ki.jsxs)(fi.g, {
+           label: di("creatorMonetise:skuLabel"),
+           caption: Oi ? di("creatorMonetise:skuHint") : void 0,
+           problem: Di("sku"),
+           children: [Oi && (0, ki.jsx)(Ti.c, {
+             className: "CreatorProductEditorInput CreatorProductEditorSku",
+             domRef: si,
+             defaultValue: li.sku,
+             maxLength: Zi.r,
+             placeholderText: "membership" === ui ? "vip" : "speed_boost",
+             autoCapitalize: "none",
+             autoCorrect: "off",
+             onValueChange: ii => {
+               zi(), Xi({
+                 sku: ii
+               })
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L95-L106` → after: `L358-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L358-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L358-L424) · [Before (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L95-L106)

```diff
-     async function OV(VV, GV) {
-       var FV;
-       if (VV.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const kV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength).getUint32(0, !0);
-       if (kV > RV) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const iV = (kV >= jV ? LV : MV).decode(lV.oX.from(VV.subarray(4)), 0).value;
-       if (!iV) throw new Error("The file isn't a schematic.");
-       if (0 === iV.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const KV = null !== (FV = iV.pasteOffset) && void 0 !== FV ? FV : {
-           x: 0,
-           y: 0,
-           z: 0
+ 
+     function wi(ii) {
+       let {
+         kind: ui,
+         price: Ui,
+         locked: ei,
+         problem: Wi,
+         onChange: mi,
+         onBlur: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ri.H)();
+       return (0, ki.jsx)(fi.g, {
+         label: Gi(`creatorMonetise:priceLabel_${ui}`),
+         caption: Gi(ei ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${ui}`, Ei.d),
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L108-L126` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L426-L427) · [Before (L108-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L108-L126)

```diff
-         yV = [KV.x, KV.y, KV.z].map((VV => Math.floor(VV / YV))),
-         IV = iV.chunkData.map((VV => ({
-           x: VV.x + yV[0],
-           y: VV.y + yV[1],
-           z: VV.z + yV[2],
-           rle: VV.rle
-         }))),
-         dV = new Map;
-       for (const [lV, MV] of IV.entries()) {
-         const VV = new Uint16Array(YV ** 3);
-         fV.decode(MV.rle, VV), dV.set(`${MV.x},${MV.y},${MV.z}`, VV), lV % eV === eV - 1 && await AV()
-       }
-       const XV = (VV, GV, FV) => VV * YV * YV + GV * YV + FV,
-         gV = (VV, GV, FV) => {
-           var kV, iV;
-           const lV = Math.floor(VV / YV),
- ... (3 more removed lines; see GitHub link above)
+         xi = ii => {
+           li(ii), Gi()
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L128-L155` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L429-L436) · [Before (L128-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L128-L155)

```diff
-         oV = new Map,
-         OV = [],
-         qV = [];
-       for (const [lV, fV] of IV.entries()) {
-         const VV = dV.get(`${fV.x},${fV.y},${fV.z}`),
-           FV = [fV.x * YV, fV.y * YV, fV.z * YV],
-           kV = (GV, kV, iV) => GV < 0 || kV < 0 || iV < 0 || GV >= YV || kV >= YV || iV >= YV ? gV(FV[0] + GV, FV[1] + kV, FV[2] + iV) : VV[XV(GV, kV, iV)],
-           iV = `${fV.x},${fV.z}`;
-         let KV = oV.get(iV);
-         void 0 === KV && (KV = {
-           chunkX: fV.x,
-           chunkZ: fV.z,
-           heights: new Int32Array(YV * YV).fill(wV),
-           colours: new Uint8Array(YV * YV * 3)
-         }, oV.set(iV, KV));
-         for (let lV = 0; lV < YV; lV++)
- ... (12 more removed lines; see GitHub link above)
+         ai = ii => {
+           fi(!0), yi(null), (0, Ci.v)(Si, {
+             schematicId: Ui.schematicId,
+             sku: Di.sku,
+             kind: ui,
+             listing: ii,
+             ...null === Wi ? {} : {
+               expectedVersion: Wi.version
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L157-L165` → after: `L438-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L438-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L438-L451) · [Before (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L157-L165)

```diff
-         lV % eV === eV - 1 && await AV()
-       }
-       if (0 === OV.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: iV.name,
-         surface: {
-           positions: Int32Array.from(OV),
-           colours: Uint8Array.from(qV),
-           count: OV.length / 3
+           }).then((Ui => {
+             if ("saved" !== Ui.outcome) {
+               if ("conflict" === Ui.outcome && null !== Ui.product) {
+                 if (Ui.product.kind === ui && (0, Ei.r)(Ui.product, ii) && null === Ui.product.rejectionReason) return void xi(Ui.product);
+                 li(Ui.product)
+               }
+               yi((0, Ei.m)(Ui, Pi)), fi(!1)
+             } else xi(Ui.product)
+           })).catch((ii => {
+             console.error("Failed to save a creator product", ii), yi({
+               field: null,
+               key: "creatorMonetise:saveFailed"
+             }), fi(!1)
+           }))
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L167-L168` → after: `L453-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L453-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L453-L588) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L167-L168)

```diff
-         columnTops: [...oV.values()]
-       }
+         Ai = null === Wi ? null : Wi.live,
+         Mi = null !== Wi && null !== Ai && (null !== Wi.draft || (0, Li.k)(Wi)) && (0, ki.jsx)(Ii.U, {
+           className: "CreatorProductEditorBackToLive",
+           disabled: Vi,
+           onClick: () => {
+             ai(Ai)
+           },
+           children: vi(null === Wi.draft ? "creatorMonetise:dismissRejection" : "creatorMonetise:withdrawChange")
+         }),
+         bi = ii => {
+           fi(!0), yi(null), ii.then((ii => {
+             const {
+               product: ui,
+               problemKey: Ui
+             } = "deleted" in ii ? {
+               product: null,
+ ... (120 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L172-L174` → after: `L592-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L592-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L592-L667) · [Before (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L172-L174)

```diff
-       if (0 === VV) return !0;
-       const GV = yV.l[VV];
-       return void 0 === GV || GV.gM || GV.transTex || !1 === GV.solid
+       var ui;
+       let {
+         kind: Ui,
+         game: Wi,
+         countBySku: li,
+         assets: Gi,
+         canEdit: vi,
+         isDeveloper: Si,
+         onProduct: Pi,
+         onDeleted: Di
+       } = ii;
+       const {
+         t: Xi
+       } = (0, Ri.H)(), [Qi, zi] = (0, ei.useState)(void 0), Yi = (0, ei.useMemo)((() => (0, Li.y)(Wi.products.filter((ii => ii.kind === Ui)))), [Wi.products, Ui]), di = Yi.filter((ii => "approved" === ii.status || "pendingReview" === ii.status)).length >= Zi.j[Ui], si = vi && "pr … [truncated]
+         zi(ii)
+       }), []), ti = (0, ei.useCallback)((() => {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L178-L222` → after: `L694-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L694-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L694-L714) · [Before (L178-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L178-L222)

```diff
-       let GV = 1 / 0,
-         FV = -1 / 0,
-         kV = 1 / 0,
-         iV = -1 / 0;
-       for (const {
-           chunkX: jV,
-           chunkZ: RV,
-           heights: eV
-         }
-         of VV) eV.forEach(((VV, lV) => {
-         if (VV === wV) return;
-         const fV = jV * YV + lV % YV,
-           KV = RV * YV + Math.floor(lV / YV);
-         GV = Math.min(GV, fV), FV = Math.max(FV, fV), kV = Math.min(kV, KV), iV = Math.max(iV, KV)
-       }));
-       const lV = FV - GV + 1,
- ... (29 more removed lines; see GitHub link above)
+       let {
+         label: ui,
+         icon: Ui,
+         value: ei,
+         lead: Ri
+       } = ii;
+       return (0, ki.jsxs)(Xi.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: si()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Ri
+         }),
+         children: [(0, ki.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Ui, ui]
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L225-L228` → after: `L717-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L717-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L717-L779) · [Before (L225-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L225-L228)

```diff
-     function AV() {
-       return new Promise((VV => {
-         setTimeout(VV, 0)
-       }))
+     function Su(ii) {
+       let {
+         state: ui,
+         hasApproved: Ui,
+         earnings: ei
+       } = ii;
+       const {
+         t: Wi
+       } = (0, Ri.H)(), li = "loaded" === ui.status && (ui.data.superGems > 0 || ui.data.bySku.length > 0);
+       return Ui || li || "error" === ui.status ? (0, ki.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, ki.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, ki.jsx)(mi.e, {
+             name: "coins"
+           }), Wi("creatorMonetise:salesTitle")]
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L230-L236` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L781-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L781-L786) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L230-L236)

```diff
-   },
-   43285: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV
-     });
-     var kV = FV(43292);
-     async function iV() {
+     const Pu = [];
+ 
+     function Du(ii) {
+       let {
+         status: ui
+       } = ii;
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L238-L240` → after: `L788-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L788-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L788-L814) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L238-L240)

```diff
-         averageColors: VV
-       } = await FV.e(9).then((() => FV(39539)));
-       return new kV.d(VV)
+         t: Ui
+       } = (0, Ri.H)(), [Wi, li] = (0, ei.useState)(!1), Gi = (0, Di.p)(ui, !0).canAccept, Pi = (0, ki.jsxs)(ki.Fragment, {
+         children: [(0, ki.jsx)(mi.e, {
+           name: Di.n.icon
+         }), Ui(Di.n.labelKey)]
+       });
+       return (0, ki.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, ki.jsx)("p", {
+           children: Ui(null !== ui.agreement ? "creatorMonetise:reacceptLine" : Di.n.lineKey)
+         }), Gi && (0, ki.jsx)(Ii.j, {
+           onClick: () => {
+             li(!0)
+           },
+           children: Pi
+         }), !Gi && (0, ki.jsx)(Ii.j, {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L242-L281` → after: `L816-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L816-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L816-L957) · [Before (L242-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L242-L281)

```diff
-   },
-   43292: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => KV,
-       f: () => fV
-     });
-     var kV = FV(9799);
-     const iV = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       lV = [150, 150, 150],
-       fV = -2147483648;
-     class KV {
-       constructor(VV) {
-         this.averages = VV, this.byId = new Map
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Zu(ii) {
+       let {
+         schematicId: ui,
+         gameName: Ui,
+         published: Gi,
+         earnings: Ii,
+         isOwner: vi,
+         isDeveloper: Si
+       } = ii;
+       const {
+         t: Pi
+       } = (0, Ri.H)(), {
+         state: Di,
+         onProduct: Zi,
+         onDeleted: Xi
+ ... (126 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L284` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L960) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L284)

```diff
-   9924: (VV, GV, FV) => {
+   9910: (ii, ui, Ui) => {
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L287` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L963-L964) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L287)

```diff
-       e: () => lV
+       e: () => vi,
+       g: () => Ii
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L289-L294` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L966-L971) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L289-L294)

```diff
-     var kV = FV(9845);
-     const iV = "Air",
-       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   43267: (VV, GV, FV) => {
-     var kV = FV(43276);
+     var ei = Ui(9905),
+       Ri = Ui(764),
+       Wi = Ui(1470),
+       mi = Ui(4469),
+       li = Ui(1815),
+       Gi = Ui(1366);
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L297-L323` → after: `L974-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L974-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L974-L978) · [Before (L297-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L297-L323)

```diff
-       for (var GV, FV, iV = 0, lV = VV.length, fV = 0; fV < VV.length;) {
-         for (GV = VV[fV], FV = 0; fV < lV && VV[fV] === GV;) ++fV, ++FV;
-         iV += kV.log2(FV) / 7 | 0, iV += kV.log2(GV >>> 0) / 7 | 0, iV += 2
-       }
-       return iV
-     }
-     GV.size = iV, GV.encode = function(VV, GV) {
-       GV || (GV = new Uint8Array(iV(VV)));
-       for (var FV, kV, lV = 0, fV = GV.length, KV = 0; KV < VV.length;) {
-         for (FV = VV[KV], kV = 0; KV < VV.length && VV[KV] === FV;) ++KV, ++kV;
-         for (; lV < fV && kV >= 128;) GV[lV++] = 128 + (127 & kV), kV >>>= 7;
-         if (lV >= fV) throw new Error("RLE buffer overflow");
-         for (GV[lV++] = kV, FV >>>= 0; lV < fV && FV >= 128;) GV[lV++] = 128 + (127 & FV), FV >>>= 7;
-         if (lV >= fV) throw new Error("RLE buffer overflow");
-         GV[lV++] = FV
-       }
- ... (11 more removed lines; see GitHub link above)
+       const ui = (0, ei.e)(ii);
+       return 0 === ui ? (0, Ri.Q)(Math.round(ii)) : ii.toLocaleString(void 0, {
+         minimumFractionDigits: ui,
+         maximumFractionDigits: ui
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L325-L326` → after: `L980-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L980-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L980-L987) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L325-L326)

```diff
-   },
-   43276: (VV, GV) => {
+     const vi = [{
+       id: "superGems",
+       icon: (0, Gi.jsx)(mi.k, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Gi.jsx)(mi.d, {})
+     }];
+ 
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L328-L377` → after: `L989-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L989-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/175.js#L989-L1023) · [Before (L328-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/175.js#L328-L377)

```diff
-       var GV = 32;
-       return (VV &= -VV) && GV--, 65535 & VV && (GV -= 16), 16711935 & VV && (GV -= 8), 252645135 & VV && (GV -= 4), 858993459 & VV && (GV -= 2), 1431655765 & VV && (GV -= 1), GV
-     }
-     GV.INT_BITS = 32, GV.INT_MAX = 2147483647, GV.INT_MIN = -1 << 31, GV.sign = function(VV) {
-       return (VV > 0) - (VV < 0)
-     }, GV.abs = function(VV) {
-       var GV = VV >> 31;
-       return (VV ^ GV) - GV
-     }, GV.min = function(VV, GV) {
-       return GV ^ (VV ^ GV) & -(VV < GV)
-     }, GV.max = function(VV, GV) {
-       return VV ^ (VV ^ GV) & -(VV < GV)
-     }, GV.isPow2 = function(VV) {
-       return !(VV & VV - 1) && !!VV
-     }, GV.log2 = function(VV) {
-       var GV, FV;
- ... (34 more removed lines; see GitHub link above)
+       let {
+         earnings: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Wi.H)();
+       return null === ui ? (0, Gi.jsx)("td", {
+         children: "-"
+       }) : (0, Gi.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Gi.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Ii(ui.total)
+         }), (0, Gi.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: vi.map((ii => {
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   43867: (VV, GV, FV) => {
+   55125: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => kV,
-       textureAnimationData: () => iV.v,
-       textureNameToIndex: () => iV.z
+       onCreatorPurchaseGameMessage: () => Mu
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L10-L11` → after: `L8-L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L8-L1380) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L10-L11)

```diff
-     const kV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));
-     var iV = FV(9799)
+     var ei = Ui(2616),
+       Ri = Ui(42258),
+       Wi = Ui(1803),
+       mi = Ui(1970),
+       li = Ui(5180),
+       Gi = Ui(3235),
+       Ii = Ui(5961);
+     Ui(4977);
+     var vi = Ui(2696),
+       Si = Ui(1470),
+       Pi = Ui(4941),
+       Di = Ui(4469),
+       Zi = Ui(80),
+       Xi = Ui(1320),
+       Qi = Ui.n(Xi),
+       zi = Ui(1939);
+ ... (1357 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L13` → after: `L1382-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1382-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L1382-L1439) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L13)

```diff
-   9924: (VV, GV, FV) => {
+   10315: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       return ii.active.reduce(((ii, ui) => ii + ui.cores), ui)
+     }
+ 
+     function Ri(ii, ui, Ui) {
+       const Ri = ui - ii.freeCores;
+       if (Ri <= 0) return null;
+       const Wi = ei(ii, ui);
+       if (ii.ownedCores < ui) return {
+         shortBy: Ri,
+         kind: "ownTooFew",
+         owned: ii.ownedCores,
+         delegated: Wi - ui,
+         upgradeTo: Wi
+       };
+ ... (42 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L16` → after: `L1443-L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1443-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L1443-L2154) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L16)

```diff
-       e: () => lV
+       g: () => ei,
+       j: () => Wi
+     })
+   },
+   39395: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = 2e3,
+       Wi = 10;
+ 
+     function mi(ii) {
+       let {
+         waiting: ui,
+         store: Ui,
+ ... (696 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L18-L20` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/176.js#L2156-L2157) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/176.js#L18-L20)

```diff
-     var kV = FV(9845);
-     const iV = "Air",
-       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   42988: (VV, GV, FV) => {
+   43224: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L6-L8) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L6-L11)

```diff
-       getBlockFaces: () => MV,
-       getBlockTextureUrl: () => LV,
-       getIngameIconUrl: () => eV,
-       getItemIconUrl: () => RV,
-       getItemTextureUrl: () => jV,
-       getParticleTextureUrl: () => gV
+       emptyColumnHeight: () => di,
+       loadHeatmapSchematic: () => si,
+       readSchematicBlocks: () => Oi
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L13-L19` → after: `L10-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L10-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L10-L169) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L13-L19)

```diff
-     var kV = FV(9874),
-       iV = FV(9791),
-       lV = FV(13530),
-       fV = FV(6152);
-     const KV = new Set,
-       yV = new Set;
-     let IV = null;
+     var ei = Ui(3469),
+       Ri = Ui.n(ei),
+       Wi = Ui(3430),
+       mi = Ui(43226),
+       li = Ui(914),
+       Gi = Ui(10003),
+       Ii = Ui(43232);
+     const vi = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (144 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L22-L32` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L172-L174) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L22-L32)

```diff
-       KV.has(VV) || (KV.add(VV), yV.add(VV), IV ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${yV.size} names`, [...yV]), yV.clear(), IV = null
-       }), 1e3))
-     }
- 
-     function XV(VV, GV) {
-       try {
-         return (0, lV.getDefaultTexture)(VV, GV).url
-       } catch {
-         return dV(VV), null
-       }
+       if (0 === ii) return !0;
+       const ui = Gi.n[ii];
+       return void 0 === ui || ui.lP || ui.transTex || !1 === ui.solid
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L36-L38` → after: `L178-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L178-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L178-L236) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L36-L38)

```diff
-       var GV, FV;
-       const lV = iV.m[VV];
-       if (!lV || lV.itemTexture || !lV.textureInfo) return null;
+       let ui = 1 / 0,
+         Ui = -1 / 0,
+         ei = 1 / 0,
+         Ri = -1 / 0;
+       for (const {
+           chunkX: Zi,
+           chunkZ: Xi,
+           heights: Qi
+         }
+         of ii) Qi.forEach(((ii, Wi) => {
+         if (ii === di) return;
+         const mi = Zi * Yi + Wi % Yi,
+           li = Xi * Yi + Math.floor(Wi / Yi);
+         ui = Math.min(ui, mi), Ui = Math.max(Ui, mi), ei = Math.min(ei, li), Ri = Math.max(Ri, li)
+       }));
+       const Wi = Ui - ui + 1,
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L40-L51` → after: `L238-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L238-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L238-L294) · [Before (L40-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L40-L51)

```diff
-         textureInfo: KV,
-         texturePerSide: yV
-       } = lV, IV = VV => {
-         return "string" === typeof(GV = yV && Array.isArray(KV) ? KV[yV[VV]] : KV) ? XV(GV, fV.f.BLOCK) : GV && "object" === typeof GV && "animTextures" in GV ? XV((0, kV.i)(GV), fV.f.BLOCK) : null;
-         var GV
-       }, dV = IV(2);
-       return dV ? {
-         top: dV,
-         left: null !== (GV = IV(4)) && void 0 !== GV ? GV : dV,
-         right: null !== (FV = IV(0)) && void 0 !== FV ? FV : dV
-       } : null
-     }
+         averageColors: ii
+       } = await Ui.e(9).then((() => Ui(39557)));
+       return new ei.b(ii)
+     }
+   },
+   43237: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li,
+       d: () => mi
+     });
+     var ei = Ui(10003);
+     const Ri = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       Wi = [150, 150, 150],
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L54-L56` → after: `L297-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L297-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L297-L326) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L54-L56)

```diff
-       return XV(VV.replace(/\.png$/, ""), fV.f.BLOCK)
-     }
- 
+       for (var ui, Ui, Ri = 0, Wi = ii.length, mi = 0; mi < ii.length;) {
+         for (ui = ii[mi], Ui = 0; mi < Wi && ii[mi] === ui;) ++mi, ++Ui;
+         Ri += ei.log2(Ui) / 7 | 0, Ri += ei.log2(ui >>> 0) / 7 | 0, Ri += 2
+       }
+       return Ri
+     }
+     ui.size = Ri, ui.encode = function(ii, ui) {
+       ui || (ui = new Uint8Array(Ri(ii)));
+       for (var Ui, ei, Wi = 0, mi = ui.length, li = 0; li < ii.length;) {
+         for (Ui = ii[li], ei = 0; li < ii.length && ii[li] === Ui;) ++li, ++ei;
+         for (; Wi < mi && ei >= 128;) ui[Wi++] = 128 + (127 & ei), ei >>>= 7;
+         if (Wi >= mi) throw new Error("RLE buffer overflow");
+         for (ui[Wi++] = ei, Ui >>>= 0; Wi < mi && Ui >= 128;) ui[Wi++] = 128 + (127 & Ui), Ui >>>= 7;
+         if (Wi >= mi) throw new Error("RLE buffer overflow");
+         ui[Wi++] = Ui
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L58-L63` → after: `L328-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L328-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L328-L342) · [Before (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L58-L63)

```diff
-       var GV;
-       const FV = iV.m[VV];
-       return XV(null !== (GV = null === FV || void 0 === FV ? void 0 : FV.itemTexture) && void 0 !== GV ? GV : "string" === typeof(null === FV || void 0 === FV ? void 0 : FV.textureInfo) ? FV.textureInfo : VV, fV.f.ITEM)
-     }
- 
-     function RV(VV) {
+       var ui = 32;
+       return (ii &= -ii) && ui--, 65535 & ii && (ui -= 16), 16711935 & ii && (ui -= 8), 252645135 & ii && (ui -= 4), 858993459 & ii && (ui -= 2), 1431655765 & ii && (ui -= 1), ui
+     }
+     ui.INT_BITS = 32, ui.INT_MAX = 2147483647, ui.INT_MIN = -1 << 31, ui.sign = function(ii) {
+       return (ii > 0) - (ii < 0)
+     }, ui.abs = function(ii) {
+       var ui = ii >> 31;
+       return (ii ^ ui) - ui
+     }, ui.min = function(ii, ui) {
+       return ui ^ (ii ^ ui) & -(ii < ui)
+     }, ui.max = function(ii, ui) {
+       return ii ^ (ii ^ ui) & -(ii < ui)
+     }, ui.isPow2 = function(ii) {
+       return !(ii & ii - 1) && !!ii
+     }, ui.log2 = function(ii) {
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L65-L244` → after: `L344-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L344-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/177.js#L344-L377) · [Before (L65-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/177.js#L65-L244)

```diff
-       return iV.m[VV] ? null !== (GV = null === (FV = MV(VV)) || void 0 === FV ? void 0 : FV.top) && void 0 !== GV ? GV : jV(VV) : null
-     }
- 
-     function eV(VV) {
-       return XV(VV, fV.f.ICON)
-     }
- 
-     function gV(VV) {
-       try {
-         return Object(function() {
-           var VV = new Error("Cannot find module 'undefined'");
-           throw VV.code = "MODULE_NOT_FOUND", VV
-         }())
-       } catch {
-         return dV(VV), null
-       }
- ... (164 more removed lines; see GitHub link above)
+       return ui = (ii > 65535) << 4, ui |= Ui = ((ii >>>= ui) > 255) << 3, ui |= Ui = ((ii >>>= Ui) > 15) << 2, (ui |= Ui = ((ii >>>= Ui) > 3) << 1) | (ii >>>= Ui) >> 1
+     }, ui.log10 = function(ii) {
+       return ii >= 1e9 ? 9 : ii >= 1e8 ? 8 : ii >= 1e7 ? 7 : ii >= 1e6 ? 6 : ii >= 1e5 ? 5 : ii >= 1e4 ? 4 : ii >= 1e3 ? 3 : ii >= 100 ? 2 : ii >= 10 ? 1 : 0
+     }, ui.popCount = function(ii) {
+       return 16843009 * ((ii = (858993459 & (ii -= ii >>> 1 & 1431655765)) + (ii >>> 2 & 858993459)) + (ii >>> 4) & 252645135) >>> 24
+     }, ui.countTrailingZeros = Ui, ui.nextPow2 = function(ii) {
+       return ii += 0 === ii, --ii, ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) + 1
+     }, ui.prevPow2 = function(ii) {
+       return ii |= ii >>> 1, ii |= ii >>> 2, ii |= ii >>> 4, ii |= ii >>> 8, (ii |= ii >>> 16) - (ii >>> 1)
+     }, ui.parity = function(ii) {
+       return ii ^= ii >>> 16, ii ^= ii >>> 8, ii ^= ii >>> 4, 27030 >>> (ii &= 15) & 1
+     };
+     var ei = new Array(256);
+     ! function(ii) {
+       for (var ui = 0; ui < 256; ++ui) {
+         var Ui = ui,
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/178.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   42367: (VV, GV, FV) => {
+   43852: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FORMER_BLOCK_IMAGE_NAMES: () => ei,
+       textureAnimationData: () => Ri.x,
+       textureNameToIndex: () => Ri.A
+     });
+     const ei = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ii => [ii, `${ii}_block`])));
+     var Ri = Ui(10003)
+   },
+   10132: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L119-L806` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/178.js#L18-L20) · [Before (L119-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/178.js#L119-L806)

```diff
-     let kV = null;
-     const iV = function(VV) {
-         const GV = {
-           cycle: VV,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return kV = GV, () => {
-           kV === GV && (kV = null)
-         }
-       },
-       lV = () => {
-         var VV;
-         return null !== (VV = kV) && void 0 !== VV && VV.canCycle() ? kV.cycle : null
-       }
-   },
-   65662: (VV, GV, FV) => {
- ... (672 more removed lines; see GitHub link above)
+     var ei = Ui(10042);
+     const Ri = "Air",
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/179.js#L4-L7)

```diff
-   10047: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => yV
+   42965: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       getBlockFaces: () => Pi,
+       getBlockTextureUrl: () => Di,
+       getIngameIconUrl: () => Qi,
+       getItemIconUrl: () => Xi,
+       getItemTextureUrl: () => Zi,
+       getParticleTextureUrl: () => zi
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L25` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L13-L31) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/179.js#L9-L25)

```diff
-     var kV = FV(5029),
-       iV = FV(4052),
-       lV = FV(5232),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       let {
-         item: GV
-       } = VV;
-       if ("giftVoucher" === GV.kind) {
-         const VV = (0, kV.d)(GV.pack);
-         return null === VV ? null : (0, fV.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: VV,
-           alt: "",
-           draggable: !1
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(10086),
+       Ri = Ui(9997),
+       Wi = Ui(13824),
+       mi = Ui(6466);
+     const li = new Set,
+       Gi = new Set;
+     let Ii = null;
+ 
+     function vi(ii) {
+       li.has(ii) || (li.add(ii), Gi.add(ii), Ii ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${Gi.size} names`, [...Gi]), Gi.clear(), Ii = null
+       }), 1e3))
+     }
+ 
+     function Si(ii, ui) {
+       try {
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L27-L65` → after: `L33-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L33-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L33-L79) · [Before (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/179.js#L27-L65)

```diff
-       const FV = function(VV) {
-         switch (VV.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: VV.multiplier
-             };
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: VV.currency, amount: VV.amount
-             };
-           default:
-             return null
-         }
-       }(GV);
-       return null === FV ? null : (0, fV.jsx)(lV.e, {
-         reward: FV
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function Pi(ii) {
+       var ui, Ui;
+       const Wi = Ri.l[ii];
+       if (!Wi || Wi.itemTexture || !Wi.textureInfo) return null;
+       const {
+         textureInfo: li,
+         texturePerSide: Gi
+       } = Wi, Ii = ii => {
+         return "string" === typeof(ui = Gi && Array.isArray(li) ? li[Gi[ii]] : li) ? Si(ui, mi.f.BLOCK) : ui && "object" === typeof ui && "animTextures" in ui ? Si((0, ei.e)(ui), mi.f.BLOCK) : null;
+         var ui
+       }, vi = Ii(2);
+       return vi ? {
+         top: vi,
+         left: null !== (ui = Ii(4)) && void 0 !== ui ? ui : vi,
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L69-L550` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L83) · [Before (L69-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/179.js#L69-L550)

```diff
-   10020: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => EV
-     });
-     FV(10029);
-     var kV = FV(76),
-       iV = FV(797),
-       lV = FV(7623),
-       fV = FV(1565),
-       KV = FV(2235),
-       yV = FV(1897),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(10036),
-       LV = FV(1472),
- ... (466 more removed lines; see GitHub link above)
+   10161: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L554-L596` → after: `L87-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L87-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/179.js#L87-L246) · [Before (L554-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/179.js#L554-L596)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422);
- 
-     function KV() {
-       const VV = (0, iV.o)();
-       (0, kV.useEffect)((() => {
-         lV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), fV.f.close({
-           gameState: "landingPage"
-         })
-       }), [VV.key])
-     }
-   },
- ... (27 more removed lines; see GitHub link above)
+     const ei = {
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
+ ... (144 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10047: (VV, GV, FV) => {
+   42352: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L7` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L7-L12) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L7)

```diff
-       d: () => yV
+       g: () => Yi,
+       i: () => Di,
+       l: () => si,
+       p: () => Pi,
+       t: () => di,
+       w: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L9-L12` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L14-L22) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L9-L12)

```diff
-     var kV = FV(5029),
-       iV = FV(4052),
-       lV = FV(5232),
-       fV = FV(1444);
+     var ei = Ui(39285),
+       Ri = Ui(4573),
+       Wi = Ui(4575),
+       mi = Ui(13175),
+       li = Ui(1928),
+       Gi = Ui(6951),
+       Ii = Ui(80),
+       vi = Ui(96),
+       Si = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L14-L42` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L24-L27) · [Before (L14-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L14-L42)

```diff
-     function KV(VV) {
-       let {
-         item: GV
-       } = VV;
-       if ("giftVoucher" === GV.kind) {
-         const VV = (0, kV.d)(GV.pack);
-         return null === VV ? null : (0, fV.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: VV,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const FV = function(VV) {
-         switch (VV.kind) {
-           case "xpBoost":
- ... (13 more removed lines; see GitHub link above)
+     function Pi() {
+       var ii;
+       return (0, li.i)(Ri.e, (0, Ri.u)()), (0, Si.jsx)(Si.Fragment, {
+         children: null === (ii = (0, Ri.u)()) || void 0 === ii ? void 0 : ii.content
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L121-L123` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L34) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L121-L123)

```diff
-         onRenamed: FV,
-         passEscape: LV = !1,
-         autoFocus: jV = !1
+         show: Ui
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L125-L138` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L36-L38) · [Before (L125-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L125-L138)

```diff
-       const {
-         t: RV
-       } = (0, lV.D)(), {
-         userContext: eV
-       } = (0, yV.e)(), [gV, YV] = (0, kV.useState)(null !== (GV = eV.getPlayerName()) && void 0 !== GV ? GV : ""), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = (0, kV.useRef)(FV);
-       AV.current = FV;
-       const TV = (0, kV.useRef)(!0);
- 
-       function cV(VV) {
-         VV !== gV && ((0, iV.s)(VV) ? (VV = (0, iV.u)(VV), oV(RV("homePage:nameCharacters"))) : oV(null), qV.current && (qV.current.value = VV), YV(VV))
-       }
-       return (0, kV.useEffect)((() => (TV.current = !0, () => {
-         TV.current = !1
-       })), []), (0, kV.useEffect)((() => {
+       (0, li.i)(Ri.e, (0, Ri.u)());
+       const Gi = null === (ui = (0, Ri.u)()) || void 0 === ui ? void 0 : ui.menu;
+       return (0, Ii.useEffect)((() => {
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L140-L194` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L40-L44) · [Before (L140-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L140-L194)

```diff
-         YV(null !== (VV = eV.getPlayerName()) && void 0 !== VV ? VV : "")
-       }), [eV]), (0, kV.useEffect)((() => {
-         const VV = qV.current;
-         jV && VV && (VV.focus(), VV.setSelectionRange(VV.value.length, VV.value.length))
-       }), []), (0, MV.jsxs)(MV.Fragment, {
-         children: [(0, MV.jsxs)("div", {
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, MV.jsxs)("div", {
-             className: "EnterAccNameInputRow",
-             children: [fV.featureFlags.canChangeName && (0, MV.jsx)(dV.c, {
-               className: "EnterName",
-               placeholderText: RV("homePage:enterName"),
-               maxLength: iV.k,
-               defaultValue: gV,
-               onValueChange: VV => {
- ... (39 more removed lines; see GitHub link above)
+         Ui || (null === Gi || void 0 === Gi || null === (ii = Gi.onClose) || void 0 === ii || ii.call(Gi), (0, Wi.p)())
+       }), [Ui, Gi]), (0, Ii.useEffect)((() => Ui ? (0, mi.g)(Wi.v, Wi.e) : void 0), [Ui]), (0, Si.jsx)(ei.d, {
+         showing: Ui,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Gi || void 0 === Gi ? void 0 : Gi.content
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L197-L213` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L47) · [Before (L197-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L197-L213)

```diff
-   },
-   38948: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => XV,
-       d: () => dV
-     });
-     var kV = FV(1565),
-       iV = FV(116),
-       lV = FV(7270),
-       fV = FV(1472),
-       KV = FV(1979),
-       yV = FV(1897),
-       IV = FV(1444);
- 
-     function dV(VV) {
-       return iV.featureFlags.useLogin && (null !== VV.loggedInInfo || VV.isLoggedIn())
- ... (1 more removed lines; see GitHub link above)
+     const Zi = new Map;
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L216-L236` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L50-L51) · [Before (L216-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L216-L236)

```diff
-       let {
-         className: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, kV.D)(), {
-         userContext: iV
-       } = (0, fV.e)();
-       return dV(iV) ? (0, IV.jsxs)(KV.N, {
-         onClick: () => {
-           (0, lV.i)(iV.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: iV.type
-         },
- ... (5 more removed lines; see GitHub link above)
+       let ui = Zi.get(ii);
+       return ui || (ui = new Gi.c, Zi.set(ii, ui)), ui
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L270-L272` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L56) · [Before (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L270-L272)

```diff
-         status: GV,
-         shownName: FV,
-         onRetry: kV
+         placement: ui = "bottom"
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L274-L289` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L58-L64) · [Before (L274-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L274-L289)

```diff
-       const {
-         t: iV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, cV.jsx)(AV.e, {
-           name: "face-dizzy"
-         }), (0, cV.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === GV ? iV("socialBar:playerNotFound", {
-             playerName: FV
-           }) : iV("playerProfile:loadFailed")
-         }), "failed" === GV && (0, cV.jsx)(TV.d, {
-           onClick: kV,
-           children: iV("general:tryAgain")
-         })]
+       const Ui = (0, Ii.useRef)(null);
+       return (0, Ii.useLayoutEffect)((() => Xi(ui).claim(Ui.current)), [ui]), (0, Si.jsx)("div", {
+         ref: Ui,
+         id: `clientGameHud-${ui}`,
+         style: {
+           display: "contents"
+         }
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L308-L345` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L69) · [Before (L308-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L308-L345)

```diff
-       let {
-         player: GV,
-         isEditing: FV,
-         onEdit: kV,
-         onClose: iV,
-         onRenamed: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, qV.D)();
-       if (FV) return (0, cV.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, cV.jsx)(ZV.d, {
-           onRenamed: lV,
-           passEscape: !0,
-           autoFocus: !0
- ... (22 more removed lines; see GitHub link above)
+       return (0, Gi.g)(Xi(ii))
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L354-L355` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L74-L75) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L354-L355)

```diff
-         previewRef: GV,
-         onClosed: FV
+         children: ui,
+         placement: Ui = "bottom"
```

#### 14. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L357-L378` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L77-L78) · [Before (L357-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L357-L378)

```diff
-       const {
-         t: iV
-       } = (0, qV.D)(), {
-         userContext: lV
-       } = (0, LV.e)(), fV = (0, vV.h)(), KV = (0, kV.useRef)(null);
-       return (0, kV.useEffect)((() => {
-         var VV;
-         const kV = KV.current;
-         !fV && kV && (KV.current = null, null !== (VV = GV.current) && void 0 !== VV && VV.isReady() && GV.current.setAllCosmetics(lV.getPlayerCosmetics()), kV.whenSaved().then((VV => {
-           "saved" === VV ? FV() : "failed" === VV && HV.i.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
-           })
-         })))
-       }), [fV]), (0, cV.jsxs)(TV.d, {
-         className: "PlayerProfileCustomise",
-         onClick: () => {
- ... (6 more removed lines; see GitHub link above)
+       const ei = zi(Ui);
+       return ei ? (0, vi.createPortal)(ui, ei) : null
```

#### 15. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L380-L471` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L80) · [Before (L380-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L380-L471)

```diff
-     var xV = FV(2866),
-       sV = FV(2984),
-       NV = FV(38948),
-       zV = FV(1649);
- 
-     function bV(VV) {
-       let {
-         mode: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, qV.D)(), [iV, lV] = (0, kV.useState)(!1);
-       return "prominent" === GV ? (0, cV.jsxs)(zV.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
- ... (76 more removed lines; see GitHub link above)
+     const di = new Gi.c;
```

#### 16. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L474-L514` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L83-L91) · [Before (L474-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L474-L514)

```diff
-       const {
-         t: VV
-       } = (0, qV.D)(), {
-         userContext: GV
-       } = (0, LV.e)(), FV = (0, KG.E)(GV);
-       if (null === FV || 0 === FV.items.length) return null;
-       const kV = (0, lG.d)(FV.items),
-         iV = function(VV) {
-           return VV.items.filter((VV => VV.isNew)).length
-         }(FV) > 0;
-       return (0, cV.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, cV.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, cV.jsx)(kG.c, {}), VV("metaInventory:title")]
-         }), (0, cV.jsxs)(FG.LinkPreserveSearch, {
- ... (25 more removed lines; see GitHub link above)
+       const ii = (0, Gi.g)(di);
+       return (0, Si.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === ii ? void 0 : {
+           "--top-hud-floor": `${ii}px`
+         },
+         children: (0, Si.jsx)(Qi, {
+           placement: "topCentre"
+         })
```

#### 17. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L520-L523` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L104-L109) · [Before (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L520-L523)

```diff
-         icon: GV,
-         label: FV,
-         value: kV,
-         tone: iV
+         children: ui,
+         showing: Ui,
+         globallyUniqueKey: Wi,
+         alwaysMountChildren: mi = !1,
+         doGameplayStartStopOnShow: li = !0,
+         keepsMovement: Gi = !1
```

#### 18. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L525-L541` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L111) · [Before (L525-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L525-L541)

```diff
-       return (0, cV.jsxs)(zV.e, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${iV}`,
-         children: [(0, cV.jsx)(AV.e, {
-           name: GV,
-           className: "PlayerProfileStatIcon"
-         }), (0, cV.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, cV.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: FV
-           }), (0, cV.jsx)("div", {
-             className: "PlayerProfileStatValue",
-             children: kV
-           })]
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
```

#### 19. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L543-L559` → after: `L113-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L113-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L113-L131) · [Before (L543-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L543-L559)

```diff
-     var XG = FV(5171);
- 
-     function MG(VV) {
-       var GV;
-       let {
-         profile: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, qV.D)();
-       let lV = kV("homePage:profileUnknown");
-       if (FV.lastOnline) {
-         const VV = (0, qV.p)(iV.code, "homePage:profileTimeAgo");
-         lV = kV("homePage:profileTimeAgo", {
-           time: (0, QV.R)(VV, FV.lastOnline, Date.now())
- ... (1 more removed lines; see GitHub link above)
+   },
+   13175: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi,
+       g: () => Ri
+     });
+     let ei = null;
+     const Ri = function(ii) {
+         const ui = {
+           cycle: ii,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return ei = ui, () => {
+           ei === ui && (ei = null)
+         }
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L561-L593` → after: `L133-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L133-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L133-L140) · [Before (L561-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L561-L593)

```diff
-       let fV = kV("homePage:profileUnknown");
-       FV.accountCreatedAt && (fV = new Date(FV.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const KV = null !== (GV = FV.matchesPlayed) && void 0 !== GV ? GV : 0;
-       return (0, cV.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== FV.timePlayedHidden && (0, cV.jsx)(dG, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: kV("homePage:profileTimePlayed"),
-           value: (0, XG.c)(FV.totalPlayMinutes)
-         }), (0, cV.jsx)(dG, {
-           tone: "teal",
- ... (17 more removed lines; see GitHub link above)
+   },
+   65762: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(65766),
+       Ri = Ui(1366);
+     const Wi = 1.5;
```

#### 21. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L597` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L144-L146) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L597)

```diff
-         releasedGames: GV
+         zoom: ui,
+         zoomInLabel: Ui,
+         zoomOutLabel: mi
```

#### 22. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L603-L621` → after: `L149-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L149-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L149-L165) · [Before (L603-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L603-L621)

```diff
-         className: "PlayerProfileGames",
-         children: [(0, cV.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: FV("homePage:profileReleasedGames")
-         }), 0 === GV.length && (0, cV.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: FV("homePage:profileNoReleasedGames")
-         }), GV.length > 0 && (0, cV.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: GV.map((VV => (0, cV.jsx)(LG.f, {
-             source: {
-               type: "preview",
-               preview: VV
-             },
-             gameWidth: "100%",
-             useLongRatio: !0,
- ... (3 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Ri.jsx)("button", {
+           type: "button",
+           "aria-label": Ui,
+           disabled: ui.view.zoom >= ei.b,
+           onClick: () => {
+             ui.zoomBy(Wi)
+           },
+           children: "+"
+         }), (0, Ri.jsx)("button", {
+           type: "button",
+           "aria-label": mi,
+           disabled: ui.view.zoom <= 1,
+           onClick: () => {
+             ui.zoomBy(1 / Wi)
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L625-L631` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L169-L170) · [Before (L625-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L625-L631)

```diff
-     var RG = FV(38950),
-       eG = FV(6959);
-     var gG = FV(5288),
-       YG = FV(1878),
-       wG = FV(7045),
-       oG = FV(7047);
- 
+   },
+   65732: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L983-L1023` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L174-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L174-L187) · [Before (L983-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L983-L1023)

```diff
-         t: kV
-       } = (0, qV.D)(), iV = JG(), lV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.tags.filter(aG)) && void 0 !== GV ? GV : [];
-       return FV && 0 !== lV.length ? (0, cV.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, cV.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: kV("homePage:profileTagsTitle")
-         }), (0, cV.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: lV.map((VV => {
-             const GV = iV(VV);
-             return (0, cV.jsx)("button", {
-               type: "button",
-               className: tV()("PlayerProfileTag", UG[BG(VV).rarity]),
-               onClick: () => {
-                 var GV;
- ... (25 more removed lines; see GitHub link above)
+         width: Ri,
+         height: Wi
+       } = Ui, mi = null !== (ei = ii.text) && void 0 !== ei ? ei : ii, li = (mi.x / 100 - .5) * Ri, Gi = (mi.y / 100 - .5) * Wi, Ii = Ri / 2 - ui.x;
+       if (null !== ii.text && Math.abs(li) <= Ii && Gi >= ui.top - Wi / 2 && Gi <= Wi / 2 - ui.bottom) return {
+         x: mi.x,
+         y: mi.y
+       };
+       const vi = Math.min(0 === li ? 1 / 0 : Ii / Math.abs(li), Gi > 0 ? (Wi / 2 - ui.bottom) / Gi : Gi < 0 ? (ui.top - Wi / 2) / Gi : 1 / 0);
+       return !Number.isFinite(vi) || vi < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+         x: 50 + li * vi / Ri * 100,
+         y: 50 + Gi * vi / Wi * 100
```

#### 25. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1073-L1120` → after: `L190-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L190-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L190-L202) · [Before (L1073-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1073-L1120)

```diff
-     var ZG = FV(10169),
-       WG = FV(10254);
- 
-     function vG(VV) {
-       let {
-         name: GV,
-         isOwnProfile: FV,
-         source: kV,
-         goTo: iV,
-         openFullList: lV,
-         openOverlay: fV = ZG.h
-       } = VV;
-       const {
-         t: KV
-       } = (0, qV.D)();
-       return (0, cV.jsx)(WG.d, {
- ... (32 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       c: () => ei
+     })
+   },
+   65766: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri,
+       e: () => ei,
+       f: () => Gi,
+       i: () => vi,
+       m: () => Pi,
+       q: () => Si
+     });
```

#### 26. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1122-L1125` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L204-L206) · [Before (L1122-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1122-L1125)

```diff
-         playDays: "homePage:profileDaysPlayed",
-         timePlayed: "homePage:profileTimePlayed",
-         matchesPlayed: "homePage:profileMatchesPlayed",
-         matchHistory: "playerProfile:privacyMatchHistory"
+         zoom: 1,
+         x: 0,
+         y: 0
```

#### 27. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1128` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L210-L213) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1128)

```diff
-         matchHistory: "playerProfile:privacyMatchHistoryNote"
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
```

#### 28. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1130-L1138` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L215) · [Before (L1130-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1130-L1138)

```diff
-       GF = {
-         gameAndTime: "friendsFeed:playsGameAndTime",
-         gameOnly: "friendsFeed:playsGameOnly",
-         hidden: "friendsFeed:hidden"
-       },
-       FF = {
-         shown: "friendsFeed:shown",
-         hidden: "friendsFeed:hidden"
-       };
+       mi = .45;
```

#### 29. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1140-L1170` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L217-L218) · [Before (L1140-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1140-L1170)

```diff
-     function kF(VV) {
-       let {
-         labelKey: GV,
-         noteKey: FV,
-         values: kV,
-         valueLabelKeys: iV,
-         value: lV,
-         onChange: fV,
-         className: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)("div", {
-         className: void 0 === KV ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${KV}`,
-         children: [(0, cV.jsx)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function li(ii, ui, Ui) {
+       return Math.min(Ui, Math.max(ui, ii))
```

#### 30. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1173-L1209` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L221-L229) · [Before (L1173-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1173-L1209)

```diff
-     function iF(VV) {
-       let {
-         privacy: GV,
-         setPrivacy: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, qV.D)();
-       return (0, cV.jsxs)(cV.Fragment, {
-         children: [(0, cV.jsxs)("div", {
-           className: "PlayerProfilePrivacyHeading",
-           children: [(0, cV.jsx)("div", {
-             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-             children: kV("friendsFeed:privacyTitle")
-           }), (0, cV.jsx)("div", {
-             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
- ... (21 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui) {
+       const ei = Math.min(1, Ui * ui / ii),
+         Ri = Math.min(1, ii / (Ui * ui));
+       return {
+         x0: (1 - ei) / 2,
+         y0: (1 - Ri) / 2,
+         x1: (1 + ei) / 2,
+         y1: (1 + Ri) / 2
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1212-L1245` → after: `L232-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L232-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L232-L236) · [Before (L1212-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1212-L1245)

```diff
-     function lF(VV) {
-       var GV;
-       let {
-         privacy: FV,
-         setVisibility: kV,
-         setFeedPrivacy: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, qV.D)(), fV = (0, zG.f)(FV), KV = null === fV || void 0 === fV ? void 0 : fV.profile, yV = null !== (GV = null === fV || void 0 === fV ? void 0 : fV.feed) && void 0 !== GV ? GV : null;
-       return (0, cV.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, cV.jsx)(hG.d, {
-           children: lV("homePage:profilePrivacy")
-         }), (0, cV.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
- ... (18 more removed lines; see GitHub link above)
+     function Ii(ii, ui, Ui, ei) {
+       const Ri = ui * (ei - Ui);
+       if (Ri <= 1) return .5 - ui * (Ui + ei) / 2;
+       const Wi = mi * Math.min(1, Ri - 1);
+       return li(ii, 1 - ui * ei - Wi, Wi - ui * Ui)
```

#### 32. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1248-L1310` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L239-L245) · [Before (L1248-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1248-L1310)

```diff
-     function fF(VV) {
-       let {
-         privacy: GV,
-         setVisibility: FV,
-         feedPrivacy: iV,
-         setFeedPrivacy: lV
-       } = VV;
-       const {
-         t: fV
-       } = (0, qV.D)(), KV = (0, kV.useMemo)((() => new zG.b), []);
-       (0, kV.useEffect)((() => {
-         KV.set({
-           profile: GV,
-           feed: iV
-         })
-       }), [KV, GV, iV]);
- ... (47 more removed lines; see GitHub link above)
+     function vi(ii, ui) {
+       const Ui = li(ii.zoom, 1, Ri);
+       return {
+         zoom: Ui,
+         x: Ii(ii.x, Ui, ui.x0, ui.x1),
+         y: Ii(ii.y, Ui, ui.y0, ui.y1)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1314-L1420` → after: `L248-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L248-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L248-L256) · [Before (L1314-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1314-L1420)

```diff
-     function yF(VV) {
-       var GV, FV;
-       let {
-         profile: iV,
-         isOwnProfile: lV,
-         userContext: fV,
-         loginMode: KV,
-         ownPrivacy: {
-           privacy: yV,
-           setVisibility: IV
-         },
-         friendsFeed: dV,
-         ownAchievementsPlayer: XV,
-         refetchProfile: MV,
-         matchHistorySource: LV
-       } = VV;
- ... (91 more removed lines; see GitHub link above)
+     function Si(ii, ui, Ui, ei) {
+       let mi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Wi;
+       const Gi = li(ii.zoom * ui, 1, Ri),
+         Ii = Gi / ii.zoom;
+       return vi({
+         zoom: Gi,
+         x: Ui - (Ui - ii.x) * Ii,
+         y: ei - (ei - ii.y) * Ii
+       }, mi)
```

#### 34. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1424-L1742` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L259-L265) · [Before (L1424-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1424-L1742)

```diff
-     function dF() {
-       var VV, GV, FV, OV;
-       const qV = (0, IV.y)(),
-         {
-           playerName: AV,
-           playerUrlName: TV
-         } = (0, iV.r)(),
-         mV = (0, iV.o)(),
-         ZV = (0, lV.f)(mV.pathname),
-         vV = ZV && ("urlId" in ZV ? `urlId:${ZV.urlId}` : `name:${ZV.lowerCaseName}`),
-         SV = (0, kV.useRef)(vV);
-       SV.current = vV;
-       const {
-         userContext: PV,
-         isUserContextUpdating: HV
-       } = (0, LV.e)(), sV = (0, kV.useRef)(null), NV = (0, kV.useRef)(null), zV = (0, kV.useRef)(null), bV = (0, kV.useRef)(!1), GG = (0, kV.useRef)(null), [kG, iG] = (0, kV.useState)((() => {
- ... (303 more removed lines; see GitHub link above)
+     function Pi(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wi;
+       return vi({
+         zoom: ii.zoom,
+         x: ii.x + ui,
+         y: ii.y + Ui
+       }, ei)
```

#### 35. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1745` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L268) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1745)

```diff
-   10290: (VV, GV, FV) => {
+   65777: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1747-L1749` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L270) · [Before (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1747-L1749)

```diff
-       d: () => LV,
-       g: () => RV,
-       h: () => jV
+       b: () => mi
```

#### 37. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1751-L1803` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L272-L274) · [Before (L1751-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1751-L1803)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(10263),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1996),
-       yV = FV(1979),
-       IV = FV(1897),
-       dV = FV(10242),
-       XV = FV(10237),
-       MV = FV(1444);
- 
-     function LV(VV) {
-       let {
-         clips: GV,
-         saver: FV,
- ... (37 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(65781),
+       Wi = Ui(1366);
```

#### 38. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1807-L1809` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L278) · [Before (L1807-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1807-L1809)

```diff
-         clips: GV,
-         saver: FV,
-         goTo: iV
+         icon: ui
```

#### 39. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1811-L1886` → after: `L280-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L280-L285) · [Before (L1811-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1811-L1886)

```diff
-       const {
-         t: LV,
-         selectedLanguage: jV
-       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
-       return (0, MV.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: GV.map((VV => {
-           const GV = (0, XV.y)(VV.game);
-           return (0, MV.jsxs)("div", {
-             className: "SavedMatchRow",
-             children: [(0, MV.jsxs)("button", {
-               type: "button",
-               className: "MatchHistoryRow Result-none",
-               onClick: () => {
-                 iV((0, XV.F)(VV.key, VV.game))
-               },
- ... (60 more removed lines; see GitHub link above)
+       const Ui = (0, ei.useCallback)((ii => {
+         null === ii || void 0 === ii || ii.replaceChildren((0, Ri.b)(ui))
+       }), [ui]);
+       return (0, Wi.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: Ui
```

#### 40. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1890` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L289) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1890)

```diff
-   38950: (VV, GV, FV) => {
+   65781: (ii, ui, Ui) => {
```

#### 41. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1892` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L291-L292) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1892)

```diff
-       d: () => gV
+       b: () => Ti,
+       c: () => ti
```

#### 42. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1894-L1904` → after: `L294-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L294-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L294-L311) · [Before (L1894-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1894-L1904)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(7134),
-       fV = FV(1565),
-       KV = FV(1897),
-       yV = FV(1979),
-       IV = FV(2019),
-       dV = FV(1863),
-       XV = FV(4480),
-       MV = FV(1649),
-       LV = FV(1444);
+     const ei = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       Ri = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       Wi = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var mi = Ui(65790);
+     const li = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var Gi = Ui(65793);
+     var Ii = Ui(65693);
+     var vi = Ui(65797);
+     const Si = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     Ui(80);
+     const Pi = Ui.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const Di = Ui.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       Zi = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var Xi = Ui(22961),
+       Qi = Ui(25031),
+       zi = Ui(27509),
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1906-L1930` → after: `L313-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L313-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L313-L397) · [Before (L1906-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1906-L1930)

```diff
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
-         color: "#0F0F0F",
-         name: "TikTok"
-       },
-       instagram: {
-         icon: "instagram",
-         color: "#E1306C",
-         name: "Instagram"
-       },
-       twitter: {
- ... (9 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: Xi,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: Qi,
+       cow: li,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: Ui(30851),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: ei,
+       fishing_1: ei,
+ ... (69 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1933-L1948` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L400-L402) · [Before (L1933-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1933-L1948)

```diff
-     function RV(VV) {
-       let {
-         platform: GV
-       } = VV;
-       const FV = "youtube" === GV;
-       return (0, LV.jsxs)("span", {
-         className: iV()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: FV
-         }),
-         children: [FV && (0, LV.jsx)(XV.c, {
-           variant: "white"
-         }), !FV && (0, LV.jsx)(KV.e, {
-           name: jV[GV].icon,
-           kit: "brands"
-         })]
-       })
+     function Oi(ii, ui) {
+       const Ui = document.createElement("img");
+       return Ui.className = ui, Ui.src = ii, Ui.alt = "", Ui.draggable = !1, Ui
```

#### 45. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L1952-L2069` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L406) · [Before (L1952-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L1952-L2069)

```diff
-       let {
-         platform: GV,
-         link: FV,
-         editable: kV,
-         userContext: iV,
-         onLinksUpdated: XV
-       } = VV;
-       const {
-         t: eV
-       } = (0, fV.D)(), gV = jV[GV];
-       if (!FV && !kV) return null;
- 
-       function YV() {
-         var VV;
-         if (!iV || !XV) return;
-         dV.NotificationProvider.showInputPopup({
- ... (102 more removed lines; see GitHub link above)
+       return Object.hasOwn(si, ii) || ii.startsWith("npc_")
```

#### 46. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2073-L2094` → after: `L410-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L410-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L410-L416) · [Before (L2073-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2073-L2094)

```diff
-       let {
-         socialLinks: GV,
-         editable: FV = !1,
-         userContext: kV,
-         onLinksUpdated: iV
-       } = VV;
-       if (!FV && 0 === GV.length) return null;
-       const fV = new Map(GV.map((VV => [VV.platform, VV]))),
-         KV = FV ? lV.l : GV.map((VV => VV.platform));
-       return (0, LV.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, LV.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: KV.map((VV => (0, LV.jsx)(eV, {
-             platform: VV,
-             link: fV.get(VV),
- ... (6 more removed lines; see GitHub link above)
+       var ui;
+       const Ui = null !== (ui = si[ii]) && void 0 !== ui ? ui : ii.startsWith("npc_") ? mi : Zi;
+       if ("portal" !== ii) return Oi(Ui, "SkyblockMapIcon");
+       const ei = document.createElement("span");
+       ei.className = "SkyblockMapIcon Portal";
+       const Ri = document.createElement("span");
+       return Ri.className = "SkyblockMapIconTint", Ri.style.maskImage = Ri.style.webkitMaskImage = `url("${Si}")`, ei.append(Oi(Ui, "SkyblockMapIconLayer"), Ri, Oi(Si, "SkyblockMapIconLayer SkyblockMapIconShade")), ei
```

#### 47. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2097` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L419) · [Before (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2097)

```diff
-   10151: (VV, GV, FV) => {
+   65813: (ii, ui, Ui) => {
```

#### 48. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2099-L2101` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L421) · [Before (L2099-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2099-L2101)

```diff
-       c: () => fV,
-       d: () => KV,
-       e: () => IV
+       d: () => Wi
```

#### 49. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2103-L2110` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L423-L424) · [Before (L2103-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2103-L2110)

```diff
-     var kV = FV(76),
-       iV = FV(2019),
-       lV = FV(10158);
- 
-     function fV() {
-       return FV.e(185).then((() => FV(43859)))
-     }
-     const KV = "own";
+     var ei = Ui(6028),
+       Ri = Ui(1470);
```

#### 50. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2113-L2174` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L427-L437) · [Before (L2113-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2113-L2174)

```diff
-       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
-     }
- 
-     function IV(VV, GV) {
-       var FV;
-       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
-         userContext: VV,
-         target: GV
-       });
-       LV.current = {
-         userContext: VV,
-         target: GV
-       };
-       const jV = (0, kV.useRef)(0),
-         RV = (0, kV.useCallback)(((VV, GV) => {
-           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
- ... (46 more removed lines; see GitHub link above)
+       const {
+         t: Wi
+       } = (0, Ri.H)();
+       (0, ei.e)(15e3, Ui);
+       const mi = Math.ceil((ui - Date.now()) / 6e4);
+       return mi <= 0 ? Wi(ii.rotatesSoon) : mi < 60 ? Wi(ii.rotatesMinutes, {
+         minutes: String(mi)
+       }) : Wi(ii.rotatesHours, {
+         hours: String(Math.floor(mi / 60)),
+         minutes: String(mi % 60)
+       })
```

#### 51. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2177` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L440) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2177)

```diff
-   10158: (VV, GV, FV) => {
+   65752: (ii, ui, Ui) => {
```

#### 52. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2179` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L442) · [Before (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2179)

```diff
-       c: () => fV
+       b: () => Ri
```

#### 53. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2181-L2189` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L444) · [Before (L2181-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2181-L2189)

```diff
-     var kV = FV(76),
-       iV = FV(1863);
- 
-     function lV(VV, GV, FV) {
-       const kV = {
-         ...VV
-       };
-       return kV[GV] = FV, kV
-     }
+     var ei = Ui(13801);
```

#### 54. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2191-L2253` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L446-L447) · [Before (L2191-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2191-L2253)

```diff
-     function fV(VV, GV, FV, fV, KV) {
-       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
-       dV !== GV && (XV(GV), IV(null));
-       const MV = (0, kV.useRef)({}),
-         LV = (0, kV.useRef)(0),
-         jV = (0, kV.useRef)(null),
-         RV = (0, kV.useRef)({}),
-         eV = (0, kV.useRef)(!0);
-       (0, kV.useEffect)((() => (eV.current = !0, () => {
-         eV.current = !1
-       })), []);
-       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
-           IV((kV => {
-             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
-             return {
-               userContext: VV,
- ... (47 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       ii.playSound(ui, (0, ei.d)("rpgHandleSmallLeather"), 1, 1), ii.playSound(ui, "chestOpen", .6, 1)
```

#### 55. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2256` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L450) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2256)

```diff
-   10038: (VV, GV, FV) => {
+   65769: (ii, ui, Ui) => {
```

#### 56. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2258` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L452) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2258)

```diff
-       d: () => KV
+       e: () => li
```

#### 57. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2260-L2263` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L454-L457) · [Before (L2260-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2260-L2263)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422);
+     var ei = Ui(80),
+       Ri = Ui(65766);
+     const Wi = 4,
+       mi = .0015;
```

#### 58. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2265-L2266` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L459-L460) · [Before (L2265-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2265-L2266)

```diff
-     function KV() {
-       const VV = (0, iV.o)();
+     function li(ii, ui, Ui, li) {
+       const [Gi, Ii] = (0, ei.useState)(Ri.e);
```

#### 59. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2268-L2314` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L462-L480) · [Before (L2268-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2268-L2314)

```diff
-         lV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), fV.f.close({
-           gameState: "landingPage"
-         })
-       }), [VV.key])
-     }
-   },
-   38945: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       i: () => fV
-     });
-     var kV = FV(2645),
-       iV = FV(2019);
-     const lV = new class {
- ... (31 more removed lines; see GitHub link above)
+         Ii(Ri.e)
+       }), [Ui]), (0, ei.useEffect)((() => {
+         const Ui = ii.current;
+         if (!ui || !Ui) return;
+         const ei = () => (0, Ri.f)(Ui.clientWidth, Ui.clientHeight, li),
+           Gi = ii => {
+             const ui = Ui.getBoundingClientRect();
+             return {
+               x: (ii.clientX - ui.left) / ui.width,
+               y: (ii.clientY - ui.top) / ui.height
+             }
+           },
+           vi = new Map;
+         let Si = {
+             x: 0,
+             y: 0
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2316-L2317` → after: `L482-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L482-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L482-L501) · [Before (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2316-L2317)

```diff
-             for (const {
-                 Ii: kV
+             ii.preventDefault();
+             const ui = ii.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * ii.deltaY : ii.deltaY,
+               Ui = Gi(ii);
+             Ii((ii => (0, Ri.q)(ii, Math.exp(-ui * mi), Ui.x, Ui.y, ei())))
+           },
+           Xi = ii => {
+             "mouse" === ii.pointerType && 0 !== ii.button || (vi.set(ii.pointerId, Gi(ii)), 1 === vi.size && (Si = {
+               x: ii.clientX,
+               y: ii.clientY
+             }, Pi = !1), Di = 0)
+           },
+           Qi = ii => {
+             const ui = vi.get(ii.pointerId);
+             if (!ui) return;
+             const mi = Gi(ii);
+             if (vi.set(ii.pointerId, mi), 2 === vi.size) {
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2319` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L503-L504) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2319)

```diff
-               of GV) this.latestSend.get(kV) === FV && (VV ? this.unsaved.delete(kV) : this.unsaved.set(kV, FV))
+               return Di = Ui, void(Pi = !0)
+             }!Pi && Math.hypot(ii.clientX - Si.x, ii.clientY - Si.y) < Wi || (Pi || (Pi = !0, Ui.setPointerCapture(ii.pointerId)), Ii((ii => (0, Ri.m)(ii, mi.x - ui.x, mi.y - ui.y, ei()))))
```

#### 62. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2321-L2346` → after: `L506-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L506-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L506-L520) · [Before (L2321-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2321-L2346)

```diff
-           lV = this.heldWaiters;
-         this.heldWaiters = [];
-         const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
-           KV = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
-         this.sendsInFlight++, this.inFlight = Promise.all([KV, fV]).then((VV => {
-           let [GV, FV] = VV;
-           return this.sendsInFlight--, GV && FV
-         })), this.inFlight.then((VV => {
-           for (const GV of lV) GV(VV)
-         }))
-       }
-       get sendCount() {
-         return this.sends
-       }
-       failedSince(VV) {
-         return [...this.unsaved.values()].some((GV => GV > VV))
- ... (10 more removed lines; see GitHub link above)
+           zi = ii => {
+             vi.delete(ii.pointerId), Di = 0
+           },
+           Yi = ii => {
+             Pi && (ii.stopPropagation(), ii.preventDefault(), Pi = !1)
+           },
+           di = new ResizeObserver((() => {
+             Ii((ii => (0, Ri.i)(ii, ei())))
+           }));
+         return di.observe(Ui), Ui.addEventListener("wheel", Zi, {
+           passive: !1
+         }), Ui.addEventListener("pointerdown", Xi), Ui.addEventListener("pointermove", Qi), Ui.addEventListener("pointerup", zi), Ui.addEventListener("pointercancel", zi), Ui.addEventListener("click", Yi, !0), () => {
+           di.disconnect(), Ui.removeEventListener("wheel", Zi), Ui.removeEventListener("pointerdown", Xi), Ui.removeEventListener("pointermove", Qi), Ui.removeEventListener("pointerup", zi), Ui.removeEventListener("pointercancel", zi), Ui.removeEventListener("click", Yi, !0)
+         }
+       }), [ii, ui, Ui, li]);
```

#### 63. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2348-L2350` → after: `L522-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L522-L525) · [Before (L2348-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2348-L2350)

```diff
-         whenSaved: async () => {
-           const GV = await lV.whenSaved();
-           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         view: Gi,
+         zoomBy: ui => {
+           const Ui = ii.current;
+           Ui && Ii((ii => (0, Ri.q)(ii, ui, .5, .5, (0, Ri.f)(Ui.clientWidth, Ui.clientHeight, li))))
```

#### 64. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2365` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L530) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2365)

```diff
-   38937: (VV, GV, FV) => {
+   10232: (ii, ui, Ui) => {
```

#### 65. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2367-L2370` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L532-L533) · [Before (L2367-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2367-L2370)

```diff
-       d: () => YV,
-       e: () => IV,
-       g: () => RV,
-       j: () => jV
+       b: () => Ri,
+       e: () => mi
```

#### 66. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2372-L2408` → after: `L535-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L535-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L535-L737) · [Before (L2372-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2372-L2408)

```diff
-     var kV = FV(453),
-       iV = FV(1634),
-       lV = FV(1572),
-       fV = FV(1475),
-       KV = FV(2421);
-     const yV = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function IV(VV) {
-       return yV[VV]
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     const ei = [{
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
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (187 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2411-L2444` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L746-L750) · [Before (L2411-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2411-L2444)

```diff
-     async function jV(VV) {
-       const GV = await XV(VV, "/index/name/random", {});
-       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
-         outcome: "changed",
-         name: GV.name
-       })
-     }
-     async function RV(VV, GV) {
-       const FV = await XV(VV, "/index/name/update", {
-         name: GV
-       });
-       return MV(FV) ? FV : "err" in FV ? LV(FV.err) : FV.nameExists ? {
-         outcome: "taken"
-       } : (VV.setPlayerName(GV), {
-         outcome: "changed",
-         name: GV
- ... (18 more removed lines; see GitHub link above)
+     const Wi = ei.map((ii => {
+       let {
+         threshold: ui,
+         suffix: Ui
+       } = ii;
```

#### 68. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2446` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L752-L753) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2446)

```diff
-         outcome: "taken"
+         threshold: Number(ui),
+         suffix: Ui
```

#### 69. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2450-L2458` → after: `L778-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L778-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L778-L803) · [Before (L2450-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2450-L2458)

```diff
-   10145: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV,
-       i: () => iV,
-       m: () => lV
-     });
-     const kV = 50,
-       iV = ["gameAndTime", "gameOnly", "hidden"],
-       lV = ["shown", "hidden"]
+   22961: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25031: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27509: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29199: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   30830: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30851: ii => {
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2460` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/180.js#L805-L807) · [Before (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/180.js#L2460)

```diff
-   10029: () => {}
+   65797: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L4-L69) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   39018: (VV, GV, FV) => {
+   10257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => li,
+       f: () => Gi
+     });
+     var ei = Ui(5259),
+       Ri = Ui(4054),
+       Wi = Ui(5516),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui
+       } = ii;
+       if ("giftVoucher" === ui.kind) {
+         const ii = (0, ei.c)(ui.pack);
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L71) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L6)

```diff
-       MetaInventoryTutorial: () => CV
+       default: () => yi
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L207` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L73-L96) · [Before (L8-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L8-L207)

```diff
-     FV(10029);
-     var kV = FV(76),
-       iV = FV(89),
-       lV = FV(2054),
-       fV = FV(21),
-       KV = FV(12823),
-       yV = FV(1565),
-       IV = FV(1979),
-       dV = FV(1878),
-       XV = FV(39026),
-       MV = FV(1472),
-       LV = FV(6681),
-       jV = FV(481),
-       RV = FV(1422),
-       eV = FV(1428),
-       gV = FV(1863),
- ... (184 more removed lines; see GitHub link above)
+     Ui(10240);
+     var ei = Ui(80),
+       Ri = Ui(778),
+       Wi = Ui(7820),
+       mi = Ui(1470),
+       li = Ui(2209),
+       Gi = Ui(1845),
+       Ii = Ui(1956),
+       vi = Ui(2013),
+       Si = Ui(1939),
+       Pi = Ui(10242),
+       Di = Ui(1397),
+       Zi = Ui(6956),
+       Xi = Ui(1545),
+       Qi = Ui(2199),
+       zi = Ui(1803),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L211-L249` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L100-L101) · [Before (L211-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L211-L249)

```diff
-         tutorial: GV,
-         step: FV,
-         enabled: kV = !0
-       } = VV;
-       const iV = jV(GV);
-       return kV && iV === FV
-     }
- 
-     function gV(VV, GV) {
-       const FV = (0, MV.u)(VV),
-         kV = FV.indexOf(GV);
-       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
-     }
- 
-     function YV(VV, GV, FV, kV) {
-       let {
- ... (23 more removed lines; see GitHub link above)
+         item: ui,
+         close: Ui
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L253-L254` → after: `L105-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L105-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L105-L440) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L253-L254)

```diff
-       } = (0, XV.D)(), KV = gV(GV, FV);
-       return (0, LV.jsxs)(LV.Fragment, {
+       } = (0, mi.H)(), {
+         userContext: Wi
+       } = (0, Di.d)(), {
+         friends: Ii
+       } = (0, Qi.j)(), vi = (0, ei.useMemo)((() => (0, Qi.e)(Ii).slice(0, 5)), [Ii]), [Pi, Zi] = (0, ei.useState)(""), [zi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), ni = (0, ei.useRef)(null), Vi = (0, ti.j)(), {
+         suggestions: Hi,
+         loaded: Ei
+       } = (0, ti.n)({
+         selfName: Wi.getPlayerName(),
+         max: Vi ? void 0 : 0
+       }), [fi, Ni] = (0, ei.useState)(null), {
+         showPicker: yi,
+         showChooseFriendLink: Ki,
+         typeNameInstead: ci,
+         chooseFriendInstead: oi
+       } = (0, ti.f)({
+ ... (320 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L256-L257` → after: `L442-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L442-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L442-L454) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L256-L257)

```diff
-           className: "TutorialStepText",
-           children: kV
+           className: "MetaInventoryPageBackground",
+           children: (0, gi.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Wi})`
+             }
+           })
+         }), (0, gi.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, gi.jsx)(Si.b, {
+             onClick: Oi,
+             children: ii("general:back")
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L259-L278` → after: `L456-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L456-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L456-L510) · [Before (L259-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L259-L278)

```diff
-           className: "TutorialStepButtons",
-           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
-             },
-             children: fV("tutorial:back")
-           }), !iV && (0, LV.jsx)(yV.d, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, MV.i)(FV)
-             },
-             padDefaultFocus: !0,
-             children: fV(KV ? "tutorial:done" : "tutorial:next")
-           }), !KV && (0, LV.jsx)(yV.e, {
-             className: "TutorialStepButton",
- ... (4 more removed lines; see GitHub link above)
+           className: "MetaInventoryPageBody",
+           children: [(0, gi.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, gi.jsx)(Zi.b, {}), ii("metaInventory:title")]
+           }), Ki && (0, gi.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, gi.jsx)(Ii.e, {})
+           }), null === Qi && !Ki && (0, gi.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, gi.jsx)(Gi.e, {
+               name: "face-dizzy"
+             }), (0, gi.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: ii("metaInventory:loadFailed")
+             }), (0, gi.jsx)(Si.e, {
+               onClick: () => {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L283-L372` → after: `L515-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L515-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L515-L560) · [Before (L283-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L283-L372)

```diff
-     const oV = 6;
- 
-     function OV(VV) {
-       let {
-         rect: GV,
-         margin: FV
-       } = VV;
-       const kV = Math.max(0, GV.top - FV),
-         iV = GV.bottom + FV,
-         lV = Math.max(0, GV.left - FV),
-         fV = GV.right + FV;
-       return (0, LV.jsxs)(LV.Fragment, {
-         children: [(0, LV.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
- ... (74 more removed lines; see GitHub link above)
+   },
+   10263: (ii, ui, Ui) => {
+     function ei(ii) {
+       switch (ii.kind) {
+         case "giftVoucher":
+           return `voucher:${ii.pack}`;
+         case "xpBoost":
+           return `boost:${ii.multiplier}:${ii.minutes}`;
+         case "gameGold":
+           return `gold:${ii.currency}:${ii.amount}`
+       }
+     }
+ 
+     function Ri(ii) {
+       const ui = new Map;
+       for (const Ri of ii) {
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L374-L446` → after: `L562-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L562-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L562-L565) · [Before (L374-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L374-L446)

```diff
-         null === YV || void 0 === YV || YV()
-       }), [wV, YV]), (0, lV.useEffect)((() => {
-         if (dV || !GV || !YV) return;
-         const VV = new ResizeObserver((() => {
-           YV()
-         }));
-         return VV.observe(GV), GV.parentElement && VV.observe(GV.parentElement), () => {
-           VV.disconnect()
-         }
-       }), [GV, dV, YV]), (0, lV.useEffect)((() => {
-         dV && (null === GV || void 0 === GV || GV.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [GV, dV]);
-       const tV = (0, lV.useCallback)((VV => {
- ... (57 more removed lines; see GitHub link above)
+         Wi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), mi.h.close({
+           gameState: "landingPage"
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L448` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L567) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L448)

```diff
-       }), (0, IV.n)()) : null
+       }), [ii.key])
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L451` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L570) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L451)

```diff
-   12823: (VV, GV, FV) => {
+   10242: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L453-L458` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L572) · [Before (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L453-L458)

```diff
-       e: () => LV,
-       h: () => MV,
-       i: () => iV.l,
-       k: () => iV.o,
-       n: () => iV.r,
-       r: () => iV.v
+       c: () => Gi
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L460-L521` → after: `L574-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L574-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L574-L594) · [Before (L460-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L460-L521)

```diff
-     var kV = FV(3180),
-       iV = FV(1664);
-     const lV = VV => {
-         const GV = [];
-         let FV = VV;
-         for (; FV && FV !== document.body;) {
-           const VV = getComputedStyle(FV).zIndex;
-           "auto" !== VV && GV.push(Number(VV) || 0), FV = FV.parentElement
-         }
-         return GV.reverse()
-       },
-       fV = (VV, GV) => {
-         const FV = ((VV, GV) => {
-           const FV = Math.max(VV.length, GV.length);
-           for (let lV = 0; lV < FV; lV++) {
-             var kV, iV;
- ... (46 more removed lines; see GitHub link above)
+     var ei = Ui(778),
+       Ri = Ui(2013),
+       Wi = Ui(7315),
+       mi = Ui(10248),
+       li = Ui(1397);
+ 
+     function Gi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const ui = (0, Ri.useNavigatePreserveSearch)(),
+         {
+           userContext: Ui
+         } = (0, li.d)();
+       (0, mi.b)();
+       const Gi = () => {
+         const Wi = (0, Ri.getPreviousLocation)();
+         null !== ii ? ui(Wi === ii ? -1 : ii) : null === Wi || Wi.startsWith("/play") ? ui((0, ei.k)({
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L523-L686` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/181.js#L596) · [Before (L523-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/181.js#L523-L686)

```diff
-   39031: (VV, GV, FV) => {
-     FV.d(GV, {
-       D: () => TV,
-       F: () => JV,
-       I: () => EV,
-       L: () => uV,
-       O: () => UV,
-       Q: () => rV,
-       e: () => yV,
-       i: () => aV,
-       m: () => KV,
-       n: () => CV,
-       r: () => cV,
-       u: () => tV,
-       w: () => DV,
-       z: () => mV
- ... (148 more removed lines; see GitHub link above)
+   10240: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L4-L98) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   10104: (VV, GV, FV) => {
+   10257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => li,
+       f: () => Gi
+     });
+     var ei = Ui(5259),
+       Ri = Ui(4054),
+       Wi = Ui(5516),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui
+       } = ii;
+       if ("giftVoucher" === ui.kind) {
+         const ii = (0, ei.c)(ui.pack);
+ ... (79 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L22` → after: `L107-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L107-L118) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L8-L22)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(2762),
-       KV = FV(167),
-       yV = FV(2076),
-       IV = FV(10066),
-       dV = FV(1565),
-       XV = FV(1863),
-       MV = FV(2043),
-       LV = FV(7988),
-       jV = FV(1979),
-       RV = FV(10106),
-       eV = FV(1444);
-     const gV = (0, lV.memo)((function(VV) {
+     var ei = Ui(80),
+       Ri = Ui(1545),
+       Wi = Ui(1470),
+       mi = Ui(121),
+       li = Ui(38974),
+       Gi = Ui(1397),
+       Ii = Ui(1939),
+       vi = Ui(2304),
+       Si = Ui(1845),
+       Pi = Ui(1366);
+ 
+     function Di(ii) {
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L25-L27` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L121-L123) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L25-L27)

```diff
-         delegation: FV,
-         endsAt: kV,
-         compact: gV = !1
+         onRenamed: Ui,
+         passEscape: Di = !1,
+         autoFocus: Zi = !1
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L30-L46` → after: `L126-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L126-L138) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L30-L46)

```diff
-         t: YV,
-         selectedLanguage: wV
-       } = (0, dV.D)(), [oV, OV] = (0, lV.useState)(!1), [tV, qV] = (0, lV.useState)(null), {
-         delegationId: AV,
-         game: TV,
-         membershipName: cV,
-         cores: pV,
-         lockedUntil: aV,
-         unlocked: BV
-       } = FV, mV = null !== (GV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== GV ? GV : YV("memberCores:unavailableGame"), DV = (0, fV.G)(pV), CV = BV || Date.now() >= aV, UV = VV => YV("memberCores:lockedUntil", {
-         date: (0, RV.d)(wV.code, "memberCores:lockedUntil", VV)
-       });
-       let JV = null;
-       null !== kV ? JV = YV("memberCores:endsOn", {
-         date: (0, RV.d)(wV.code, "memberCores:endsOn", kV)
-       }) : CV || (JV = UV(aV));
- ... (1 more removed lines; see GitHub link above)
+         t: Xi
+       } = (0, Wi.H)(), {
+         userContext: Qi
+       } = (0, Gi.d)(), [zi, Yi] = (0, ei.useState)(null !== (ui = Qi.getPlayerName()) && void 0 !== ui ? ui : ""), [di, si] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(!1), Ti = (0, ei.useRef)(null), qi = (0, ei.useRef)(Ui);
+       qi.current = Ui;
+       const gi = (0, ei.useRef)(!0);
+ 
+       function ri(ii) {
+         ii !== zi && ((0, Ri.q)(ii) ? (ii = (0, Ri.s)(ii), si(Xi("homePage:nameCharacters"))) : si(null), Ti.current && (Ti.current.value = ii), Yi(ii))
+       }
+       return (0, ei.useEffect)((() => (gi.current = !0, () => {
+         gi.current = !1
+       })), []), (0, ei.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L48-L62` → after: `L140-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L140-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L140-L156) · [Before (L48-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L48-L62)

```diff
-         if (await async function(VV, GV, FV) {
-             return !0 === await XV.NotificationProvider.showPromptPopup({
-               title: null === GV ? "memberCores:endTitle" : "memberCores:endTitleInGame",
-               subtitle: "memberCores:endSubtitle",
-               textOpts: {
-                 title: {
-                   membership: VV,
-                   game: GV
-                 },
-                 subtitle: {
-                   cores: FV
-                 },
-                 cancelText: {
-                   membership: VV
-                 }
+         Yi(null !== (ii = Qi.getPlayerName()) && void 0 !== ii ? ii : "")
+       }), [Qi]), (0, ei.useEffect)((() => {
+         const ii = Ti.current;
+         Zi && ii && (ii.focus(), ii.setSelectionRange(ii.value.length, ii.value.length))
+       }), []), (0, Pi.jsxs)(Pi.Fragment, {
+         children: [(0, Pi.jsxs)("div", {
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, Pi.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [mi.featureFlags.canChangeName && (0, Pi.jsx)(vi.c, {
+               className: "EnterName",
+               placeholderText: Xi("homePage:enterName"),
+               maxLength: Ri.k,
+               defaultValue: zi,
+               onValueChange: ii => {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L64-L82` → after: `L158-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L158-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L158-L276) · [Before (L64-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L64-L82)

```diff
-               confirmText: "memberCores:end",
-               confirmTooltip: "",
-               cancelText: "memberCores:keep",
-               cancelTooltip: "",
-               tone: "destructive",
-               unlockPointerKey: "memberCoreEnd"
-             }).getResult()
-           }(cV, null !== (VV = null === TV || void 0 === TV ? void 0 : TV.name) && void 0 !== VV ? VV : null, DV)) {
-           OV(!0), qV(null);
-           try {
-             const VV = await IV.b.end(AV);
-             "locked" === VV.outcome && qV(UV(VV.lockedUntil))
-           } catch (GV) {
-             console.error("MemberCores: ending a delegation failed:", GV), qV(YV("memberCores:endFailed"))
-           } finally {
-             OV(!1)
- ... (3 more removed lines; see GitHub link above)
+               forcedText: Oi || !mi.featureFlags.canChangeName ? zi : null,
+               blurOnEnter: !0,
+               passEscape: Di,
+               domRef: Ti
+             }), (0, Pi.jsx)(Ii.e, {
+               className: "ChooseRandomNameButton",
+               onClick: () => {
+                 ri((0, Ri.h)())
+               },
+               children: (0, Pi.jsx)(Si.e, {
+                 name: "dice",
+                 className: "ChooseRandomNameIcon"
+               })
+             }), !mi.featureFlags.canChangeName && (0, Pi.jsx)("div", {
+               className: "EnterName NoInput",
+               children: (0, Ri.e)(zi, !mi.featureFlags.canSeeRealPlayerNames)
+ ... (103 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L84-L97` → after: `L278-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L278-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L278-L367) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L84-L97)

```diff
-         className: iV()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: gV
-         }),
-         children: [!gV && null !== TV && (0, eV.jsx)(MV.LinkPreserveSearch, {
-           "aria-label": TV.name,
-           to: (0, yV.x)((0, KV.C)(TV.schematicId), null === TV.urlId ? null : {
-             urlId: TV.urlId,
-             name: TV.name
-           }),
-           children: (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, eV.jsx)(LV.d, {
-               game: TV
-             })
+         className: "PlayerProfileCentredMessage PlayerProfileError",
+         children: [(0, ri.jsx)(qi.e, {
+           name: "face-dizzy"
+         }), (0, ri.jsx)("div", {
+           className: "PlayerProfileErrorText",
+           children: "notFound" === ui ? Ri("socialBar:playerNotFound", {
+             playerName: Ui
+           }) : Ri("playerProfile:loadFailed")
+         }), "failed" === ui && (0, ri.jsx)(gi.e, {
+           onClick: ei,
+           children: Ri("general:tryAgain")
+         })]
+       })
+     }
+     var ji = Ui(10486),
+       ni = Ui(7304),
+ ... (74 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L99-L100` → after: `L369-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L369-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L369-L530) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L99-L100)

```diff
-         }), !gV && null === TV && (0, eV.jsx)("div", {
-           className: "MemberCoreDelegationImage"
+         })))
+       }), [mi]), (0, ri.jsxs)(gi.e, {
+         className: "PlayerProfileCustomise",
+         onClick: () => {
+           li.current = (0, Ai.h)(), (0, ai.d)("profile")
+         },
+         children: [(0, ri.jsx)(qi.e, {
+           name: "shirt"
+         }), Ri("general:customize")]
+       })
+     }
+     var Ji = Ui(2829),
+       wi = Ui(2975),
+       Bi = Ui(38992),
+       Li = Ui(1557);
+ 
+ ... (146 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L102` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L532) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L102)

```diff
-           className: "MemberCoreDelegationText",
+           className: "PlayerProfileStatText",
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L104-L107` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L534) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L104-L107)

```diff
-             className: "MemberCoreDelegationName",
-             children: cV
-           }), (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationGameName",
+             className: "PlayerProfileStatLabel SmallTextLight",
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L110-L113` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L537) · [Before (L110-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L110-L113)

```diff
-             className: "MemberCoreDelegationStatus",
-             children: null === JV ? DV : `${DV} \xb7 ${JV}`
-           }), null !== tV && (0, eV.jsx)("div", {
-             className: "MemberCoreDelegationError",
+             className: "PlayerProfileStatValue",
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L116-L123` → after: `L540-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L540-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L540-L615) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L116-L123)

```diff
-         }), (0, eV.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [CV && (0, eV.jsx)(jV.N, {
-             className: "MemberCoreDelegationButton",
-             loading: oV,
-             padDestructive: !0,
-             onClick: () => {
-               EV()
+         })]
+       })
+     }
+     var Du = Ui(5438);
+ 
+     function Zu(ii) {
+       var ui;
+       let {
+         profile: Ui
+       } = ii;
+       const {
+         t: ei,
+         selectedLanguage: Ri
+       } = (0, Ti.H)();
+       let Wi = ei("homePage:profileUnknown");
+       if (Ui.lastOnline) {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L125-L126` → after: `L617-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L617-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L617-L621) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L125-L126)

```diff
-             children: YV("memberCores:end")
-           }), !1]
+             gameWidth: "100%",
+             useLongRatio: !0,
+             hideFavourites: !0,
+             entrySource: "other"
+           }, ii.schematicId)))
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L150` → after: `L624-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L624-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L624-L630) · [Before (L129-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L129-L150)

```diff
-     }))
-   },
-   10115: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => YV,
-       h: () => oV,
-       l: () => gV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(2762),
-       KV = FV(5106),
-       yV = FV(10068),
-       IV = FV(1565),
-       dV = FV(5038),
- ... (6 more removed lines; see GitHub link above)
+     }
+     var zu = Ui(38995),
+       Yu = Ui(7233);
+     var du = Ui(5583),
+       su = Ui(1815),
+       Ou = Ui(7306),
+       tu = Ui(7312);
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L152-L155` → after: `L632-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L632-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L632-L974) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L152-L155)

```diff
-     function gV(VV, GV) {
-       var FV, kV, iV;
-       let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === VV ? null : null !== (FV = null !== (kV = null !== (iV = VV.find((VV => VV.cores === GV))) && void 0 !== iV ? iV : (0, yV.k)(VV, lV)) && void 0 !== kV ? kV : VV.at(-1)) && void 0 !== FV ? FV : null
+     function Tu(ii, ui, Ui) {
+       const ei = [];
+       for (let Ri = Ui - (0, Yu.t)(Ui); Ri + Yu.d > ui; Ri -= Yu.d) {
+         const Wi = [];
+         for (let ei = Ri; ei < Ri + Yu.d; ei++) Wi.push(ei < ui || ei > Ui ? null : {
+           day: ei,
+           played: ii.has(ei)
+         });
+         ei.push({
+           start: Ri,
+           days: Wi
+         })
+       }
+       return ei
+     }
+     const qu = {
+ ... (327 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L161-L172` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L980) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L161-L172)

```diff
-         plans: FV,
-         loadingLevels: kV = fV.v,
-         actionLabel: iV,
-         busy: yV,
-         paymentPending: MV = !1,
-         notice: YV,
-         closed: oV = !1,
-         analyticsClick: OV,
-         quiet: tV = !1,
-         startOnCores: qV = 0,
-         Rj: AV,
-         onChoose: TV
+         profileTags: Ui
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L176-L183` → after: `L984-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L984-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L984-L986) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L176-L183)

```diff
-       } = (0, IV.D)(), pV = tV ? jV.d : jV.h, [aV, BV] = (0, lV.useState)(null), mV = void 0 === AV ? aV : AV.cores, DV = gV(FV, mV, qV), CV = null === DV ? "\u2026" : (0, KV.d)(cV, DV.pkg, "short"), UV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.map((VV => ({
-         cores: VV.cores,
-         pkg: VV.pkg
-       })))) && void 0 !== GV ? GV : kV.map((VV => ({
-         cores: VV,
-         pkg: null
-       })));
-       return (0, eV.jsxs)(eV.Fragment, {
+       } = (0, Ti.H)(), Ri = yu(), Wi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.tags.filter(nu)) && void 0 !== ui ? ui : [];
+       return Ui && 0 !== Wi.length ? (0, ri.jsxs)("div", {
+         className: "PlayerProfileTags",
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L185` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L988-L991) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L185)

```diff
-           className: "MemberCorePlans",
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: ei("homePage:profileTagsTitle")
+         }), (0, ri.jsx)("div", {
+           className: "PlayerProfileTagsList",
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L187-L197` → after: `L993-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L993-L1008) · [Before (L187-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L187-L197)

```diff
-             let {
-               cores: GV,
-               pkg: kV
-             } = VV;
-             return (0, eV.jsx)(wV, {
-               cores: GV,
-               pkg: kV,
-               picked: !oV && GV === (null === DV || void 0 === DV ? void 0 : DV.cores),
-               off: oV,
-               disabled: null === FV || yV || MV || oV,
-               onPick: void 0 === AV ? BV : AV.set
+             const ui = Ri(ii);
+             return (0, ri.jsx)("button", {
+               type: "button",
+               className: ti()("PlayerProfileTag", Nu[Vu(ii).rarity]),
+               onClick: () => {
+                 var ui;
+                 Eu.NotificationProvider.showCustomPopup({
+                   body: (0, ri.jsx)(ou, {
+                     tag: ii,
+                     holders: Ui.holders[ii],
+                     detail: null === (ui = Ui.details) || void 0 === ui ? void 0 : ui[ii]
+                   }),
+                   middleScreenPopupClassName: "PlayerProfileTagPopup"
+                 })
+               },
+               children: ui
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L200-L224` → after: `L1011-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1011-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1011-L1070) · [Before (L200-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L200-L224)

```diff
-         }), (0, eV.jsx)(pV, {
-           className: "MemberCoresButton MemberCorePlanAction",
-           disabled: null === DV || MV || oV,
-           loading: yV,
-           onClick: () => {
-             const VV = DV;
-             BV(VV.cores), TV(VV)
-           },
-           analyticsClick: OV,
-           children: (0, eV.jsxs)("span", {
-             className: "MemberCorePlanActionLabel",
-             children: [(0, eV.jsx)("span", {
-               children: (0, eV.jsx)(RV.e, {
-                 label: iV(CV),
-                 price: null === DV ? CV : (0, dV.g)(DV.pkg)
-               })
- ... (9 more removed lines; see GitHub link above)
+         })]
+       }) : null
+     }
+     const cu = {
+       sun: {
+         team: "homePage:profileTagDetailTeamSun",
+         won: "homePage:profileTagDetailTeamSunWon",
+         lost: "homePage:profileTagDetailTeamSunLost"
+       },
+       moon: {
+         team: "homePage:profileTagDetailTeamMoon",
+         won: "homePage:profileTagDetailTeamMoonWon",
+         lost: "homePage:profileTagDetailTeamMoonLost"
+       }
+     };
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L227` → after: `L1073-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1073-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1073-L1076) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L227)

```diff
-     const wV = (0, lV.memo)((function(VV) {
+     var Fu = Ui(10382),
+       xu = Ui(10492);
+ 
+     function au(ii) {
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L229-L234` → after: `L1078-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1078-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1078-L1083) · [Before (L229-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L229-L234)

```diff
-         cores: GV,
-         pkg: FV,
-         picked: kV,
-         off: lV,
-         disabled: yV,
-         onPick: XV
+         name: ui,
+         isOwnProfile: Ui,
+         source: ei,
+         goTo: Ri,
+         openFullList: Wi,
+         openOverlay: mi = Fu.f
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L238-L240` → after: `L1087-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1087-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1087-L1137) · [Before (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L238-L240)

```diff
-       } = (0, IV.D)(), jV = null === FV ? null : {
-         price: (0, dV.g)(FV),
-         label: (0, KV.d)(LV, FV, "short")
+       } = (0, Ti.H)();
+       return (0, ri.jsx)(xu.d, {
+         className: "PlayerProfileMatchHistory",
+         title: li("matchHistory:title"),
+         texts: (0, Fu.d)(li, ui, Ui),
+         source: ei,
+         onOpen: ii => {
+           mi({
+             name: ui,
+             isOwnProfile: Ui,
+             source: ei,
+             start: {
+               kind: "match",
+               entry: ii
+             },
+             goTo: Ri
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L242` → after: `L1139-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1139-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1139-L1275) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L242)

```diff
-       return (0, eV.jsxs)("button", {
+ 
+     function WU(ii) {
+       let {
+         labelKey: ui,
+         noteKey: Ui,
+         values: ei,
+         valueLabelKeys: Ri,
+         value: Wi,
+         onChange: mi,
+         className: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ti.H)();
+       return (0, ri.jsxs)("div", {
+         className: void 0 === li ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${li}`,
+ ... (121 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L244-L250` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1277) · [Before (L244-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L244-L250)

```diff
-         className: iV()("MemberCorePlan", {
-           Selected: kV,
-           Off: lV
-         }),
-         "aria-pressed": kV,
-         "aria-label": null === jV ? (0, fV.G)(GV) : `${(0,fV.G)(GV)}, ${jV.label}`,
-         disabled: yV,
+         className: "PlayerProfilePrivacyRow",
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L252` → after: `L1279-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1279-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1279-L1290) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L252)

```diff
-           XV(GV)
+           var ii;
+           null === (ii = vi.current) || void 0 === ii || ii.tearDownNotification(), vi.current = Eu.NotificationProvider.showCustomPopup({
+             body: (0, ri.jsx)(lU, {
+               privacy: li,
+               setVisibility: (ii, ui) => {
+                 Gi.current(ii, ui)
+               },
+               setFeedPrivacy: (ii, ui) => {
+                 Ii.current(ii, ui)
+               }
+             })
+           })
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L254-L256` → after: `L1292-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1292-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1292-L1296) · [Before (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L254-L256)

```diff
-         children: [(0, eV.jsx)(MV.e, {
-           amount: GV,
-           className: "MemberCorePlanCount"
+         children: [(0, ri.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, ri.jsx)(qi.e, {
+             name: "lock"
+           })
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L258-L260` → after: `L1298-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1298-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1298-L1304) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L258-L260)

```diff
-           className: "MemberCorePlanPrice",
-           children: [null === jV && "\u2026", null !== jV && (0, eV.jsx)(RV.e, {
-             ...jV
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, ri.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: mi("homePage:profilePrivacy")
+           }), (0, ri.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: mi("homePage:profilePrivacyRowSubtitle")
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L264` → after: `L1311-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1311-L1312) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L264)

```diff
-     }));
+     }
+     const IU = (0, ei.lazy)(fi.e);
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L268` → after: `L1317-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1317-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1317-L1328) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L268)

```diff
-         retry: GV
+         profile: Ri,
+         isOwnProfile: Wi,
+         userContext: mi,
+         loginMode: li,
+         ownPrivacy: {
+           privacy: Gi,
+           setVisibility: Ii
+         },
+         friendsFeed: vi,
+         ownAchievementsPlayer: Si,
+         refetchProfile: Pi,
+         matchHistorySource: Di
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L270-L277` → after: `L1330-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1330-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1330-L1338) · [Before (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L270-L277)

```diff
-       return (0, eV.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, eV.jsx)(XV.c, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: GV,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
+       const Zi = (0, Ru.useNavigatePreserveSearch)(),
+         Xi = (0, ei.useCallback)((ii => {
+           Ii("playDays", ii)
+         }), [Ii]);
+       if (!Ri) return (0, ri.jsx)("div", {
+         className: "PlayerProfileRight",
+         children: (0, ri.jsx)("div", {
+           className: "PlayerProfileCentredMessage",
+           children: (0, ri.jsx)(Qi.e, {})
```

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L281-L292` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1422) · [Before (L281-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L281-L292)

```diff
-   },
-   10126: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => dV
-     });
-     var kV = FV(10068),
-       iV = FV(4886),
-       lV = FV(4964),
-       fV = FV(10076),
-       KV = FV(1565),
-       yV = FV(10115),
-       IV = FV(1444);
+     var SU = Ui(96);
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L294-L301` → after: `L1424-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1424-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1424-L1435) · [Before (L294-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L294-L301)

```diff
-     function dV(VV) {
-       let {
-         upgrading: GV,
-         quiet: FV = !1,
-         Rj: dV,
-         startOnCores: XV = 0,
-         saysWhyClosed: MV = !0
-       } = VV;
+     function PU() {
+       var ii, ui, Ui, Oi;
+       const Ti = (0, Ii.y)(),
+         {
+           playerName: qi,
+           playerUrlName: gi
+         } = (0, Ri.C)(),
+         Vi = (0, Ri.x)(),
+         oi = (0, Wi.g)(Vi.pathname),
+         xi = oi && ("urlId" in oi ? `urlId:${oi.urlId}` : `name:${oi.lowerCaseName}`),
+         ai = (0, ei.useRef)(xi);
+       ai.current = xi;
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L303-L346` → after: `L1437-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1437-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1437-L1691) · [Before (L303-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L303-L346)

```diff
-         t: LV
-       } = (0, KV.D)(), {
-         plans: jV,
-         loadFailed: RV,
-         retry: eV,
-         purchaseUnderWay: gV,
-         subscribeHeld: YV,
-         notice: wV,
-         changePlan: oV
-       } = (0, fV.e)(lV.c), OV = null === jV ? null : (0, kV.d)(jV, GV.levels), tV = GV.subscription.actions.planChangedToday;
-       return RV ? (0, IV.jsx)(yV.h, {
-         retry: eV
-       }) : 0 === (null === OV || void 0 === OV ? void 0 : OV.length) ? null : (0, IV.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, IV.jsx)("h2", {
-           className: "MemberCoresSectionTitle",
- ... (28 more removed lines; see GitHub link above)
+         userContext: Ai,
+         isUserContextUpdating: Mi
+       } = (0, Di.d)(), wi = (0, ei.useRef)(null), Bi = (0, ei.useRef)(null), Li = (0, ei.useRef)(null), Ci = (0, ei.useRef)(!1), eu = (0, ei.useRef)(null), [Wu, mu] = (0, ei.useState)((() => {
+         const ii = oi && Yi.d.peek(Ai, oi);
+         return ii ? {
+           status: "loaded",
+           profile: ii,
+           playerKey: xi
+         } : {
+           status: "loading"
+         }
+       })), [lu, Gu] = (0, ei.useState)(0);
+       (0, ei.useEffect)(zi.g, []), (0, Pi.b)();
+       const [Iu] = (0, ei.useState)(di.n), {
+         isOwnPath: vu,
+         ownNamePlayer: Su,
+ ... (239 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L352` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1745) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L352)

```diff
-   10108: (VV, GV, FV) => {
+   10515: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L354` → after: `L1747-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1747-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1747-L1749) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L354)

```diff
-       e: () => fV
+       b: () => Di,
+       e: () => Xi,
+       i: () => Zi
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L356-L358` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1751-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1751-L1761) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L356-L358)

```diff
-     var kV = FV(1565),
-       iV = FV(4260),
-       lV = FV(1444);
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(10495),
+       Wi = Ui(1470),
+       mi = Ui(1803),
+       li = Ui(1970),
+       Gi = Ui(1939),
+       Ii = Ui(1845),
+       vi = Ui(10486),
+       Si = Ui(10480),
+       Pi = Ui(1366);
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L362-L363` → after: `L1765-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1765-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1765-L1768) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L362-L363)

```diff
-         mine: GV,
-         amountClassName: FV
+         clips: ui,
+         saver: Ui,
+         goTo: mi,
+         openFullList: Gi
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L367-L373` → after: `L1772-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1772-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1772-L1793) · [Before (L367-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L367-L373)

```diff
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [(0, lV.jsx)(iV.e, {
-           amount: GV.freeCores,
-           className: FV
-         }), fV(1 === GV.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(GV.ownedCores)
+       } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)(!1), Di = Zi(ui);
+       if (0 === Di.length) return null;
+       const Qi = Di.length > Ri.g && !vi;
+       return (0, Pi.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Pi.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Ii("matchHistory:savedMatches")
+         }), (0, Pi.jsx)(Xi, {
+           clips: Qi ? Di.slice(0, Ri.g) : Di,
+           saver: Ui,
+           goTo: mi
+         }), Qi && (0, Pi.jsx)("button", {
+           type: "button",
+           className: "ProfileMatchListSeeMore SmallTextBold",
+           onClick: () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L377-L396` → after: `L1797-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1797-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1797-L1803) · [Before (L377-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L377-L396)

```diff
-   },
-   10083: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV
-     });
-     var kV = FV(1565),
-       iV = FV(5143),
-       lV = FV(1444);
-     const fV = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       KV = {
-         appStore: {
-           manage: "memberCores:changeOrCancelInStore"
-         },
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Zi(ii) {
+       const {
+         removed: ui
+       } = (0, vi.q)();
+       return ii.filter((ii => !ui.has(ii.key)))
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L400-L401` → after: `L1807-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1807-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1807-L1809) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L400-L401)

```diff
-         management: GV,
-         backsMemberships: FV
+         clips: ui,
+         saver: Ui,
+         goTo: Ri
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L404-L410` → after: `L1812-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1812-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1812-L1886) · [Before (L404-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L404-L410)

```diff
-         t: yV
-       } = (0, kV.D)();
-       return (0, lV.jsx)(iV.i, {
-         management: GV,
-         name: yV("memberCores:planName"),
-         cancelSubtitleKeys: FV ? fV : void 0,
-         storePageKeys: KV
+         t: Di,
+         selectedLanguage: Zi
+       } = (0, Wi.H)(), [Xi, Qi] = (0, ei.useState)(new Set), [zi] = (0, ei.useState)(Date.now), Yi = (0, Wi.s)(Zi.code, "homePage:profileTimeAgo");
+       return (0, Pi.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: ui.map((ii => {
+           const ui = (0, Si.v)(ii.game);
+           return (0, Pi.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, Pi.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Ri((0, Si.A)(ii.key, ii.game))
+               },
+               ...(0, li.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L414` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1890) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L414)

```diff
-   10106: (VV, GV, FV) => {
+   38995: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L418` → after: `L1894-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1894-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1894-L1931) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L418)

```diff
-     var kV = FV(1565);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(7393),
+       mi = Ui(1470),
+       li = Ui(1845),
+       Gi = Ui(1939),
+       Ii = Ui(1996),
+       vi = Ui(1803),
+       Si = Ui(4707),
+       Pi = Ui(1557),
+       Di = Ui(1366);
+     const Zi = {
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
+ ... (22 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L420-L425` → after: `L1933-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1933-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1933-L1947) · [Before (L420-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L420-L425)

```diff
-     function iV(VV, GV, FV) {
-       return (0, kV.i)(VV, GV, function(VV) {
-         return 6e4 * Math.ceil(VV / 6e4)
-       }(FV), {
-         month: "short",
-         day: "numeric"
+     function Xi(ii) {
+       let {
+         platform: ui
+       } = ii;
+       const Ui = "youtube" === ui;
+       return (0, Di.jsxs)("span", {
+         className: Ri()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Ui
+         }),
+         children: [Ui && (0, Di.jsx)(Si.c, {
+           variant: "white"
+         }), !Ui && (0, Di.jsx)(li.e, {
+           name: Zi[ui].icon,
+           kit: "brands"
+         })]
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L428-L442` → after: `L1950-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1950-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1950-L1951) · [Before (L428-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L428-L442)

```diff
-   },
-   10091: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => LV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(167),
-       KV = FV(2076),
-       yV = FV(1996),
-       IV = FV(2043),
-       dV = FV(7988),
-       XV = FV(1444);
-     const MV = (0, lV.memo)((function(VV) {
+ 
+     function Qi(ii) {
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L444-L449` → after: `L1953-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1953-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1953-L1957) · [Before (L444-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L444-L449)

```diff
-         entry: {
-           game: GV
-         },
-         lit: FV,
-         analyticsValue: kV,
-         onClick: lV
+         platform: ui,
+         link: Ui,
+         editable: ei,
+         userContext: Ri,
+         onLinksUpdated: Si
```

#### 48. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L452-L472` → after: `L1960-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1960-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1960-L2032) · [Before (L452-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L452-L472)

```diff
-         schematicId: MV,
-         name: LV
-       } = GV;
-       return (0, XV.jsx)("li", {
-         className: iV()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: FV
-         }),
-         children: (0, XV.jsxs)(IV.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, KV.x)((0, fV.C)(MV), GV),
-           showPress: !0,
-           title: LV,
-           ...(0, yV.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: kV
-           }),
- ... (5 more removed lines; see GitHub link above)
+         t: Qi
+       } = (0, mi.H)(), zi = Zi[ui];
+       if (!Ui && !ei) return null;
+ 
+       function Yi() {
+         var ii;
+         if (!Ri || !Si) return;
+         vi.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: zi.name
+             }
+           },
+           prefixText: Wi.v[ui],
+           placeholderText: "playBloxd",
+ ... (57 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L480` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2070) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L480)

```diff
-     }));
+     }
```

#### 50. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L484-L488` → after: `L2074-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2074-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2074-L2077) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L484-L488)

```diff
-         games: GV,
-         layout: FV,
-         joinable: kV,
-         analyticsValue: lV,
-         onClick: fV
+         socialLinks: ui,
+         editable: Ui = !1,
+         userContext: ei,
+         onLinksUpdated: Ri
```

#### 51. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L490-L503` → after: `L2079-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2079-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2079-L2093) · [Before (L490-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L490-L503)

```diff
-       return (0, XV.jsx)("ul", {
-         className: iV()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === FV,
-           MemberCoresGameTilesFew: "card" === FV && GV.length <= 3
-         }),
-         children: GV.map((VV => {
-           var GV;
-           return (0, XV.jsx)(MV, {
-             entry: VV,
-             lit: null !== (GV = null === kV || void 0 === kV ? void 0 : kV(VV)) && void 0 !== GV && GV,
-             analyticsValue: lV,
-             onClick: fV
-           }, VV.game.schematicId)
-         }))
+       if (!Ui && 0 === ui.length) return null;
+       const mi = new Map(ui.map((ii => [ii.platform, ii]))),
+         li = Ui ? Wi.r : ui.map((ii => ii.platform));
+       return (0, Di.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Di.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: li.map((ii => (0, Di.jsx)(Qi, {
+             platform: ii,
+             link: mi.get(ii),
+             editable: Ui,
+             userContext: ei,
+             onLinksUpdated: Ri
+           }, ii)))
+         })
```

#### 52. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L507` → after: `L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2097) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L507)

```diff
-   10102: (VV, GV, FV) => {
+   10364: (ii, ui, Ui) => {
```

#### 53. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L511` → after: `L2100-L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2100-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2100-L2101) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L511)

```diff
-       h: () => eV
+       h: () => li,
+       k: () => Ii
```

#### 54. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L513-L521` → after: `L2103-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2103-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2103-L2105) · [Before (L513-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L513-L521)

```diff
-     var kV = FV(76),
-       iV = FV(2762),
-       lV = FV(2727),
-       fV = FV(10066),
-       KV = FV(10068),
-       yV = FV(4801),
-       IV = FV(2019),
-       dV = FV(1475),
-       XV = FV(2760);
+     var ei = Ui(80),
+       Ri = Ui(1996),
+       Wi = Ui(10372);
```

#### 55. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L523-L535` → after: `L2107-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2107-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2107-L2108) · [Before (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L523-L535)

```diff
-     function MV(VV, GV) {
-       var FV;
-       const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
-       if (null === kV) return null;
-       if (!GV) return VV.gamesOnly ??= {
-         games: kV,
-         plans: []
-       }, VV.gamesOnly;
-       const iV = VV.settledPlans;
-       return void 0 === iV ? null : (VV.withPlans ??= {
-         games: kV,
-         plans: iV
-       }, VV.withPlans)
+     function mi() {
+       return Ui.e(187).then((() => Ui(43839)))
```

#### 56. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L537-L569` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2110) · [Before (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L537-L569)

```diff
-     const LV = new class {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.fetchGames = VV, this.fetchPlans = GV, this.now = FV, this.current = null
-       }
-       peek(VV) {
-         const GV = this.fresh();
-         return null === GV ? null : MV(GV, VV)
-       }
-       async load(VV) {
-         var GV;
-         const FV = null !== (GV = this.fresh()) && void 0 !== GV ? GV : this.start();
-         return VV && (FV.plans ??= this.fetchPlans().then((VV => (FV.settledPlans = VV, VV)))), await Promise.all([FV.games, VV ? FV.plans : null]), MV(FV, VV)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
- ... (17 more removed lines; see GitHub link above)
+     const li = "own";
```

#### 57. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L571-L578` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2112-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2112-L2113) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L571-L578)

```diff
-     function jV() {
-       if (!(0, lV.memberCorePlansSold)()) return;
-       LV.load(!0);
-       const {
-         data: VV,
-         failed: GV
-       } = fV.b.getState();
-       null !== VV || GV || fV.b.refreshUnlessFetching()
+     function Gi(ii, ui, Ui) {
+       return Ri.d.setFriendsFeedPrivacy(ii, ui, Ui)
```

#### 58. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L582-L591` → after: `L2117-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2117-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2117-L2174) · [Before (L582-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L582-L591)

```diff
-       const [FV, iV] = (0, kV.useState)((() => VV ? LV.peek(GV) : null));
-       return (0, kV.useEffect)((() => {
-         if (!VV) return;
-         let FV = !1;
-         return LV.load(GV).then((VV => {
-           FV || iV(VV)
-         })), () => {
-           FV = !0
-         }
-       }), [VV, GV]), VV ? FV : null
+       var Ui;
+       const [Ii, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Di = (0, ei.useRef)({
+         userContext: ii,
+         target: ui
+       });
+       Di.current = {
+         userContext: ii,
+         target: ui
+       };
+       const Zi = (0, ei.useRef)(0),
+         Xi = (0, ei.useCallback)(((ii, ui) => {
+           const Ui = () => Di.current.userContext === ii && Di.current.target === ui;
+           if (!Ui()) return Promise.resolve(!1);
+           const ei = ++Zi.current;
+           return Pi(null), Ri.d.getFriendsFeed(ii, ui === li ? null : ui).then((Ri => {
+             if (ei !== Zi.current || !Ui()) return !1;
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L594-L610` → after: `L2184-L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2184-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2184-L2253) · [Before (L594-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L594-L610)

```diff
-     function eV() {
-       let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const GV = (0, lV.useMemberCorePlansSold)(),
-         FV = RV(VV && GV, !0);
-       return (0, kV.useMemo)((() => null === FV ? null : function(VV, GV) {
-         const [FV] = GV;
-         return void 0 === FV ? null : {
-           games: VV,
-           levels: GV.map((VV => {
-             let {
-               cores: GV
-             } = VV;
-             return GV
-           })),
-           smallestPlan: FV.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Wi(ii, ui, Ui) {
+       const ei = {
+         ...ii
+       };
+       return ei[ui] = Ui, ei
+     }
+ 
+     function mi(ii, ui, Ui, mi, li) {
+       const [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(ui);
+       vi !== ui && (Si(ui), Ii(null));
+       const Pi = (0, ei.useRef)({}),
+         Di = (0, ei.useRef)(0),
+         Zi = (0, ei.useRef)(null),
+         Xi = (0, ei.useRef)({}),
+         Qi = (0, ei.useRef)(!0);
+       (0, ei.useEffect)((() => (Qi.current = !0, () => {
+ ... (54 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L614-L615` → after: `L2266-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2266-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2266-L2273) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L614-L615)

```diff
-       var VV, GV;
-       return null !== (VV = null === (GV = RV(!0, !1)) || void 0 === GV ? void 0 : GV.games) && void 0 !== VV ? VV : null
+       const ii = (0, Ri.x)();
+       (0, ei.useEffect)((() => {
+         Wi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), mi.h.close({
+           gameState: "landingPage"
+         })
+       }), [ii.key])
```

#### 61. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L618` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2276) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L618)

```diff
-   10066: (VV, GV, FV) => {
+   38983: (ii, ui, Ui) => {
```

#### 62. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L622` → after: `L2278-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2278-L2279) · [Before (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L620-L622)

```diff
-       b: () => dV,
-       f: () => MV,
-       j: () => XV
+       e: () => li,
+       h: () => mi
```

#### 63. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L624-L630` → after: `L2281-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2281-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2281-L2283) · [Before (L624-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L624-L630)

```diff
-     var kV = FV(76),
-       iV = FV(4722),
-       lV = FV(2019),
-       fV = FV(2223),
-       KV = FV(1472),
-       yV = FV(1475);
-     class IV extends iV.d {
+     var ei = Ui(2616),
+       Ri = Ui(1996);
+     const Wi = new class {
```

#### 64. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L632-L635` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2285) · [Before (L632-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L632-L635)

```diff
-         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
-           retries: GV ? 0 : 1,
-           minTimeout: 3e3
-         })))
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L637-L638` → after: `L2287-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2287-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2287-L2296) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L637-L638)

```diff
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
+       save(ii, ui) {
+         ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
+         for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
+         if (null !== this.timer) return;
+         const Ui = this.lastSentAt + 1100 - Date.now();
+         Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 66. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L640-L642` → after: `L2298-L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2298-L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2298-L2319) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L640-L642)

```diff
-       async end(VV) {
-         const GV = {
-             delegationId: VV
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(ii) {
+         const ui = Array.from(this.pending, (ii => {
+           let [ui, Ui] = ii;
+           return {
+             lU: ui,
+             GU: Ui
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Ui = ++this.sends;
+         for (const {
+             lU: Ri
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L644-L645` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2321-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2321-L2330) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L644-L645)

```diff
-           FV = await this.send("/social/membercores/end", GV);
-         return "ended" === FV.outcome && this.refresh(), FV
+           Wi = this.heldWaiters;
+         this.heldWaiters = [];
+         const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
+           li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
+           let [ui, Ui] = ii;
+           return this.sendsInFlight--, ui && Ui
+         })), this.inFlight.then((ii => {
+           for (const ui of Wi) ui(ii)
+         }))
```

#### 68. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L647-L651` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2332-L2333) · [Before (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L647-L651)

```diff
-       async endLockNow(VV) {
-         const GV = {
-           delegationId: VV
-         };
-         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
+       get sendCount() {
+         return this.sends
```

#### 69. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L653-L657` → after: `L2335-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2335-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2335-L2336) · [Before (L653-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L653-L657)

```diff
-       async send(VV, GV) {
-         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
-           retries: 0,
-           minTimeout: 3e3
-         })
+       failedSince(ii) {
+         return [...this.unsaved.values()].some((ui => ui > ii))
```

#### 70. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L659-L660` → after: `L2338-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2338-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2338-L2343) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L659-L660)

```diff
-     }
-     const dV = new IV;
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((ii => {
+           this.heldWaiters.push(ii)
+         }))
+       }
+     };
```

#### 71. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L663-L670` → after: `L2346-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2346-L2351) · [Before (L663-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L663-L670)

```diff
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
+       const ii = Wi.sendCount;
+       return {
+         whenSaved: async () => {
+           const ui = await Wi.whenSaved();
+           return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
+         }
```

#### 72. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L675` → after: `L2356-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2356-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2356-L2362) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L675)

```diff
-       return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
+       for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
+       if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
+       else
+         for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
+           lU: Ui,
+           GU: Ri
+         })
```

#### 73. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L678` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2365) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L678)

```diff
-   10068: (VV, GV, FV) => {
+   38974: (ii, ui, Ui) => {
```

#### 74. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L685` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2369-L2370) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L685)

```diff
-       k: () => lV
+       l: () => Xi,
+       n: () => Zi
```

#### 75. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L687-L703` → after: `L2372-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2372-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2372-L2376) · [Before (L687-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L687-L703)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(433),
+       Ri = Ui(1545),
+       Wi = Ui(1478),
+       mi = Ui(1399),
+       li = Ui(2363);
```

#### 76. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L705-L706` → after: `L2378-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2378-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2378-L2381) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L705-L706)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
```

#### 77. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L710-L713` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2385) · [Before (L710-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L710-L713)

```diff
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
-       }))
+       return Gi[ii]
```

#### 78. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L716-L717` → after: `L2388-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2388-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2388-L2389) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L716-L717)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
+     function vi(ii) {
+       return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
```

#### 79. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L721-L727` → after: `L2393-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2393-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2393-L2397) · [Before (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L721-L727)

```diff
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
+       return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+         retries: 3
+       }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
+         outcome: "failed",
+         failure: vi(ii)
```

#### 80. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L750` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2402) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L750)

```diff
-       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+       return "outcome" in ii && "failed" === ii.outcome
```

#### 81. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L754-L762` → after: `L2406-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2406-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2406-L2408) · [Before (L754-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L754-L762)

```diff
-       let {
-         subscription: GV,
-         reload: FV
-       } = VV;
-       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
-       return null === GV || 0 === kV.length ? null : {
-         subscription: GV,
-         levels: kV,
-         reload: FV
+       return console.error("Error when trying to get with new name from DB", ii), {
+         outcome: "refused",
+         message: ii
```

#### 82. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L765-L778` → after: `L2411-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2411-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2411-L2416) · [Before (L765-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L765-L778)

```diff
- 
-     function LV(VV) {
-       let {
-         subscription: GV
-       } = VV;
-       const FV = dV(GV),
-         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
-         lV = FV ? GV.info.pendingProductId : null,
-         fV = null === lV ? null : (0, iV.I)(lV);
-       return null === GV || 0 === kV.length && null === fV ? null : {
-         subscription: GV,
-         levels: kV,
-         movingTo: fV
-       }
+     async function Zi(ii) {
+       const ui = await Si(ii, "/index/name/random", {});
+       return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
+         outcome: "changed",
+         name: ui.name
+       })
```

#### 83. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L780-L825` → after: `L2418-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2418-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2418-L2427) · [Before (L780-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L780-L825)

```diff
-     const jV = {
-       placementId: iV.J,
-       plan: {
-         item: iV.J
-       },
-       loadPreview: null
-     };
- 
-     function RV(VV) {
-       let {
-         inPopup: GV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FV = (0, fV.useMemberCorePlansSold)(),
-         {
-           offer: dV,
-           purchaseUnderWay: XV,
- ... (30 more removed lines; see GitHub link above)
+     async function Xi(ii, ui) {
+       const Ui = await Si(ii, "/index/name/update", {
+         name: ui
+       });
+       return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
+         outcome: "taken"
+       } : (ii.setPlayerName(ui), {
+         outcome: "changed",
+         name: ui
+       })
```

#### 84. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L860` → after: `L2431-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2431-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2431-L2434) · [Before (L848-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L848-L860)

```diff
-       let {
-         customerInfo: FV
-       } = VV;
-       const kV = (0, fV.d)(FV.entitlements, GV);
-       if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
-         let [, GV] = VV;
-         return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
-       }))
-     }
- 
-     function gV(VV) {
-       var GV;
-       return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const ei = 1 === ui ? 1 : 10 ** (ui - 1),
+         Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
+       return `${ii.slice(0,Ri.k-ui)}${Wi}`
```

#### 85. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L862-L911` → after: `L2436-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2436-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2436-L2444) · [Before (L862-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L862-L911)

```diff
- 
-     function YV(VV, GV) {
-       var FV;
-       const {
-         userContext: iV
-       } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
-       OV.current = VV;
-       const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
-       (0, kV.useEffect)((() => {
-         if (!wV) return;
-         let VV = !1;
-         const GV = () => {
-           (async function(VV) {
-             var GV, FV;
-             const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV … [truncated]
-             return [kV, null === fV ? iV : await (0, jV.i)(fV)]
- ... (34 more removed lines; see GitHub link above)
+     const zi = [1, 2, 3, 4];
+     async function Yi(ii, ui) {
+       const Ui = await Xi(ii, ui);
+       if ("taken" !== Ui.outcome) return Ui;
+       for (const ei of zi) {
+         const Ui = Qi(ui, ei),
+           Ri = await Xi(ii, Ui);
+         if ("taken" !== Ri.outcome) return Ri
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L913-L961` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2446) · [Before (L913-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L913-L961)

```diff
-         subscription: UV,
-         loaded: CV,
-         loading: wV && null !== VV && !CV && !JV,
-         loadFailed: JV,
-         busy: cV,
-         errorKey: aV,
-         change: async function(VV, GV) {
-           if (null === UV || cV || (0, MV.e)(iV)) return !1;
-           if (void 0 !== GV && !await GV()) return !1;
-           pV(!0), BV(null);
-           try {
-             const GV = await
-             function(VV, GV) {
-               const FV = (0, RV.getBillingClient)();
-               switch (GV) {
-                 case "cancel":
- ... (33 more removed lines; see GitHub link above)
+         outcome: "taken"
```

#### 87. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L965-L982` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2450) · [Before (L965-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L965-L982)

```diff
-   10071: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       let FV = function(VV) {
-         let GV = 0;
-         for (const {
-             cores: FV
-           }
-           of VV) GV += FV;
-         return GV
-       }(VV);
-       const kV = [],
-         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
-       for (const lV of iV) {
-         if (FV <= GV) break;
-         kV.push(lV), FV -= lV.cores
-       }
- ... (2 more removed lines; see GitHub link above)
+   10358: (ii, ui, Ui) => {
```

#### 88. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L984-L986` → after: `L2452-L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2452-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2452-L2460) · [Before (L984-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/182.js#L984-L986)

```diff
-       d: () => kV
-     })
-   }
+       b: () => ei,
+       c: () => Ri,
+       f: () => Wi
+     });
+     const ei = 50,
+       Ri = ["gameAndTime", "gameOnly", "hidden"],
+       Wi = ["shown", "hidden"]
+   },
+   10240: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   38892: (VV, GV, FV) => {
+   39052: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L6)

```diff
-       prefetchStoreOffers: () => KV
+       MetaInventoryTutorial: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L18` → after: `L8-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L8-L176) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L8-L18)

```diff
-     var kV = FV(21),
-       iV = FV(4801),
-       lV = FV(2444),
-       fV = FV(10102);
- 
-     function KV(VV) {
-       let GV = !1;
-       (0, lV.d)((() => {
-         (0, iV.l)();
-         (GV || void 0 === VV ? "landingPage" === kV.e.get("gameState") : VV) && (0, fV.d)()
-       })), GV = !0
+     Ui(10240);
+     var ei = Ui(80),
+       Ri = Ui(96),
+       Wi = Ui(2020),
+       mi = Ui(22),
+       li = Ui(13188),
+       Gi = Ui(1470),
+       Ii = Ui(1939),
+       vi = Ui(1815),
+       Si = Ui(39059),
+       Pi = Ui(1397),
+       Di = Ui(6956),
+       Zi = Ui(476),
+       Xi = Ui(1329),
+       Qi = Ui(1347),
+       zi = Ui(1803),
+ ... (153 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L179) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L21)

```diff
-   10102: (VV, GV, FV) => {
+   39059: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L25-L135` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L183) · [Before (L25-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L25-L135)

```diff
-       h: () => eV
-     });
-     var kV = FV(76),
-       iV = FV(2762),
-       lV = FV(2727),
-       fV = FV(10066),
-       KV = FV(10068),
-       yV = FV(4801),
-       IV = FV(2019),
-       dV = FV(1475),
-       XV = FV(2760);
- 
-     function MV(VV, GV) {
-       var FV;
-       const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
-       if (null === kV) return null;
- ... (95 more removed lines; see GitHub link above)
+       h: () => Ti,
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L138-L170` → after: `L186-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L186-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L186-L446) · [Before (L138-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L138-L170)

```diff
-     var kV = FV(76),
-       iV = FV(4722),
-       lV = FV(2019),
-       fV = FV(2223),
-       KV = FV(1472),
-       yV = FV(1475);
-     class IV extends iV.d {
-       constructor() {
-         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
-           retries: GV ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
-       }
- ... (17 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(96),
+       li = Ui(1818),
+       Gi = Ui(1939),
+       Ii = Ui(1815),
+       vi = Ui(1569),
+       Si = Ui(1470),
+       Pi = Ui(39066),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
+       return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
+         Ui((0, Pi.l)(ii))
+ ... (245 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L172-L189` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L448) · [Before (L172-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L172-L189)

```diff
-       }
-     }
-     const dV = new IV;
- 
-     function XV() {
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
-       }
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+       }), (0, Ii.k)()) : null
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L192` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L451) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L192)

```diff
-   10068: (VV, GV, FV) => {
+   13188: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L199` → after: `L533-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L533-L538) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L199)

```diff
-       k: () => lV
+       l: () => ri,
+       o: () => ti,
+       s: () => Hi,
+       u: () => Vi,
+       w: () => gi,
+       z: () => Ni
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L201-L217` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L540) · [Before (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L201-L217)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(45);
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L219-L226` → after: `L542-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L542-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L542-L569) · [Before (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L219-L226)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
-     };
- 
-     function yV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       Wi = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       mi = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       li = Wi.filter((ii => "docsButton" !== ii)),
+       Gi = mi.filter((ii => "aiHelperButton" !== ii)),
+       Ii = "codeEditorTutorials",
+       vi = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       Si = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L230-L259` → after: `L573-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L573-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L573-L583) · [Before (L230-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L230-L259)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
-     }
- 
-     function dV(VV, GV, FV) {
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
-       })))
-     }
-   },
-   10071: (VV, GV, FV) => {
- ... (14 more removed lines; see GitHub link above)
+     function si() {
+       if (!Pi) {
+         const ii = ei.i.getItem(Ii);
+         Pi = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof ii && null !== ii ? ii : {}
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L263-L266` → after: `L587-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L587-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L587-L686) · [Before (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/183.js#L263-L266)

```diff
-     FV.d(GV, {
-       d: () => kV
-     })
-   }
+ 
+     function Oi(ii) {
+       const ui = si();
+       ui[ii] || (Pi = {
+         ...ui,
+         [ii]: !0
+       }, ei.i.setItem(Ii, Pi))
+     }
+ 
+     function ti(ii) {
+       return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
+     }
+ 
+     function Ti(ii) {
+       return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
+     }
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10131: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => BV
+   10324: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => zi
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L8) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L8-L21)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(797),
-       fV = FV(2645),
-       KV = FV(1422),
-       yV = FV(7623),
-       IV = FV(1565),
-       dV = FV(1897),
-       XV = FV(1988),
-       MV = FV(2043),
-       LV = FV(1979),
-       jV = FV(7053),
-       RV = FV(1472),
-       eV = FV(1414),
+     var ei = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L23-L35` → after: `L10-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L10-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L10-L156) · [Before (L23-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L23-L35)

```diff
-       YV = FV(1664),
-       wV = FV(1649),
-       oV = FV(2941),
-       OV = FV(10137),
-       tV = FV(1444);
-     const qV = {
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       AV = Object.keys(qV);
+       Wi = Ui(80),
+       mi = Ui(2735),
+       li = Ui(162),
+       Gi = Ui(2046),
+       Ii = Ui(10270),
+       vi = Ui(1470),
+       Si = Ui(1803),
+       Pi = Ui(2013),
+       Di = Ui(8251),
+       Zi = Ui(1939),
+       Xi = Ui(10332),
+       Qi = Ui(1366);
+     const zi = (0, Wi.memo)((function(ii) {
+       var ui;
+       let {
+         delegation: Ui,
+ ... (131 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L39-L40` → after: `L161-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L161-L172) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L39-L40)

```diff
-         hidden: GV,
-         setHidden: FV
+         plans: Ui,
+         loadingLevels: ei = mi.v,
+         actionLabel: Ri,
+         busy: Gi,
+         paymentPending: Pi = !1,
+         notice: Yi,
+         closed: si = !1,
+         analyticsClick: Oi,
+         quiet: ti = !1,
+         startOnCores: Ti = 0,
+         wD: qi,
+         onChoose: gi
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L44-L64` → after: `L176-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L176-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L176-L203) · [Before (L44-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L44-L64)

```diff
-       } = (0, IV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), XV = (0, kV.useCallback)((() => {
-         fV(!1)
-       }), []);
-       (0, oV.e)(KV, XV), (0, YV.v)("popup", yV, XV, lV), (0, kV.useEffect)((() => {
-         if (!lV) return;
-         const VV = VV => {
-           "Escape" === VV.key && (VV.stopPropagation(), XV())
-         };
-         return window.addEventListener("keydown", VV, !0), () => {
-           window.removeEventListener("keydown", VV, !0)
-         }
-       }), [lV, XV]);
-       return (0, tV.jsxs)("div", {
-         ref: KV,
-         className: "FriendsFeedFilter",
-         onClick: VV => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), ki = ti ? Zi.e : Zi.j, [ji, ni] = (0, Wi.useState)(null), Vi = void 0 === qi ? ji : qi.cores, Hi = zi(Ui, Vi, Ti), Ei = null === Hi ? "\u2026" : (0, li.d)(ri, Hi.pkg, "short"), fi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.map((ii => ({
+         cores: ii.cores,
+         pkg: ii.pkg
+       })))) && void 0 !== ui ? ui : ei.map((ii => ({
+         cores: ii,
+         pkg: null
+       })));
+       return (0, Qi.jsxs)(Qi.Fragment, {
+         children: [(0, Qi.jsx)("div", {
+           className: "MemberCorePlans",
+           children: fi.map((ii => {
+             let {
+               cores: ui,
+               pkg: ei
+             } = ii;
+             return (0, Qi.jsx)(di, {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L66` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L205-L206) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L66)

```diff
-             fV(!lV)
+             const ii = Hi;
+             ni(ii.cores), gi(ii)
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L68-L98` → after: `L208-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L208-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L208-L214) · [Before (L68-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L68-L98)

```diff
-           children: [iV("friendsFeed:filter"), (0, tV.jsx)(dV.e, {
-             name: lV ? "caret-up" : "caret-down",
-             className: "FriendsFeedFilterCaret"
-           })]
-         }), lV && (0, tV.jsx)(wV.e, {
-           level: 3,
-           surface: "raised",
-           ref: yV,
-           className: "FriendsFeedFilterMenu",
-           children: AV.map((VV => (0, tV.jsxs)("label", {
-             className: "FriendsFeedFilterEntry",
-             "data-pad-focusable": !0,
-             children: [(0, tV.jsxs)("span", {
-               className: gV()("FriendsFeedFilterTick", !GV.has(VV) && "FriendsFeedFilterTickChecked"),
-               children: [(0, tV.jsx)("input", {
-                 type: "checkbox",
- ... (15 more removed lines; see GitHub link above)
+           analyticsClick: Oi,
+           children: (0, Qi.jsxs)("span", {
+             className: "MemberCorePlanActionLabel",
+             children: [(0, Qi.jsx)("span", {
+               children: (0, Qi.jsx)(Xi.c, {
+                 label: Ri(Ei),
+                 price: null === Hi ? Ei : (0, vi.e)(Hi.pkg)
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L101-L102` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L217-L218) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L101-L102)

```diff
-               className: "FriendsFeedFilterName",
-               children: iV(qV[VV])
+               className: "MemberCorePlanRecurring",
+               children: ri("payments:recurring")
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L104-L105` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L220-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L220-L224) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L104-L105)

```diff
-           }, VV)))
-         })]
+           })
+         }), (0, Qi.jsx)(Si.e, {
+           notice: Yi,
+           className: "SmallTextBold MemberCorePlansNotice"
+         }), (null === Yi || void 0 === Yi ? void 0 : Yi.offersRestore) && (0, Qi.jsx)(Di.d, {})]
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L108-L114` → after: `L227-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L227-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L227-L235) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L108-L114)

```diff
-     var cV = FV(10151);
-     const pV = new Set,
-       aV = (0, kV.lazy)((() => (0, cV.c)().then((VV => ({
-         default: VV.FriendsFeedList
-       })))));
- 
-     function BV() {
+     const di = (0, Wi.memo)((function(ii) {
+       let {
+         cores: ui,
+         pkg: Ui,
+         picked: ei,
+         off: Wi,
+         disabled: Gi,
+         onPick: Si
+       } = ii;
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L117-L133` → after: `L238-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L238-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L238-L246) · [Before (L117-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L117-L133)

```diff
-       } = (0, IV.D)(), GV = (0, MV.useNavigatePreserveSearch)(), FV = (0, iV.o)(), {
-         userContext: eV,
-         isUserContextUpdating: gV
-       } = (0, RV.e)(), {
-         feed: YV,
-         answer: wV,
-         refetch: oV
-       } = (0, cV.e)(eV, gV ? null : cV.d), [OV, qV] = (0, kV.useState)(pV);
-       (0, kV.useEffect)((() => {
-         fV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KV.f.close({
-           gameState: "landingPage"
-         })
-       }), [FV.key]);
-       const AV = (0, lV.h)({
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), Zi = null === Ui ? null : {
+         price: (0, vi.e)(Ui),
+         label: (0, li.d)(Di, Ui, "short")
+       };
+       return (0, Qi.jsxs)("button", {
+         type: "button",
+         className: Ri()("MemberCorePlan", {
+           Selected: ei,
+           Off: Wi
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L135-L189` → after: `L248-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L248-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L248-L260) · [Before (L135-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L135-L189)

```diff
-         aV = () => {
-           const VV = (0, MV.getPreviousLocation)();
-           gV ? (0, MV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? GV(AV) : GV(-1)
-         };
-       (0, jV.e)(aV);
-       const BV = "answered" === wV && (null === YV || 0 === YV.entries.length);
-       return (0, kV.useEffect)((() => {
-         BV && GV(AV, {
-           replace: !0
-         })
-       }), [BV, GV, AV]), (0, tV.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, tV.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, tV.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
- ... (39 more removed lines; see GitHub link above)
+         "aria-pressed": ei,
+         "aria-label": null === Zi ? (0, mi.C)(ui) : `${(0,mi.C)(ui)}, ${Zi.label}`,
+         disabled: Gi,
+         onClick: () => {
+           Si(ui)
+         },
+         children: [(0, Qi.jsx)(Pi.b, {
+           amount: ui,
+           className: "MemberCorePlanCount"
+         }), (0, Qi.jsxs)("span", {
+           className: "MemberCorePlanPrice",
+           children: [null === Zi && "\u2026", null !== Zi && (0, Qi.jsx)(Xi.c, {
+             ...Zi
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L197-L198` → after: `L297-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L297-L301) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L197-L198)

```diff
-         feed: GV,
-         hiddenKinds: FV
+         upgrading: ui,
+         quiet: Ui = !1,
+         wD: Si,
+         startOnCores: Pi = 0,
+         saysWhyClosed: Di = !0
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L202-L212` → after: `L305-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L305-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L305-L376) · [Before (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L202-L212)

```diff
-       } = (0, IV.D)(), lV = (0, kV.useMemo)((() => (0, OV.u)(GV.entries)), [GV]), fV = (0, kV.useMemo)((() => lV.filter((VV => !FV.has(VV.ffKind)))), [lV, FV]);
-       return 0 === fV.length ? (0, tV.jsx)("div", {
-         className: "FriendsFeedPageFilteredEmpty",
-         children: iV("friendsFeed:filteredEmpty")
-       }) : (0, tV.jsx)(kV.Suspense, {
-         fallback: (0, tV.jsx)(XV.c, {}),
-         children: (0, tV.jsx)(aV, {
-           feed: GV,
-           entries: fV,
-           expanded: !0
-         })
+       } = (0, Gi.H)(), {
+         plans: Xi,
+         loadFailed: Qi,
+         retry: zi,
+         purchaseUnderWay: Yi,
+         subscribeHeld: di,
+         notice: si,
+         changePlan: Oi
+       } = (0, li.d)(mi.d), ti = null === Xi ? null : (0, Ri.i)(Xi, ui.levels), Ti = ui.subscription.actions.planChangedToday;
+       return Qi ? (0, vi.jsx)(Ii.h, {
+         retry: zi
+       }) : 0 === (null === ti || void 0 === ti ? void 0 : ti.length) ? null : (0, vi.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [(0, vi.jsx)("h2", {
+           className: "MemberCoresSectionTitle",
+           children: Zi("memberCores:biggerPlans")
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L216` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L380) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L216)

```diff
-   10137: (VV, GV, FV) => {
+   10304: (ii, ui, Ui) => {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L218-L225` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L382) · [Before (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L218-L225)

```diff
-       b: () => fV,
-       f: () => lV,
-       j: () => oV,
-       n: () => yV,
-       p: () => KV,
-       r: () => wV,
-       u: () => YV,
-       y: () => MV
+       b: () => Si
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L227-L228` → after: `L384-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L384-L388) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L227-L228)

```diff
-     var kV = FV(10145),
-       iV = FV(169);
+     var ei = Ui(2735),
+       Ri = Ui(2696),
+       Wi = Ui(1470),
+       mi = Ui(5401),
+       li = Ui(1366);
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L230-L234` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L390-L391) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L230-L234)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
+         keepsUntil: "memberCores:cancelKeepsUntil",
+         endsNow: "memberCores:cancelEndsNow"
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L236` → after: `L393-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L393-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L393-L400) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L236)

```diff
-       fV = 3;
+       Ii = {
+         appStore: {
+           manage: "memberCores:changeOrCancelInStore"
+         },
+         googlePlay: {
+           renewingNote: "memberCores:newPlanAfterCancel"
+         }
+       };
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L238-L239` → after: `L402-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L402-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L402-L407) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L238-L239)

```diff
-     function KV(VV, GV, FV, kV) {
-       const iV = FV ? VV : VV.slice(0, kV);
+     function vi(ii) {
+       let {
+         subscription: ui
+       } = ii;
+       if ("googlePlay" !== (0, Ri.getBillingStore)() || null === ui || 0 === ui.actions.changeTo.length || !(0, Ri.storeChangesPlansHere)()) return Ii;
+       const Ui = (0, ei.E)(ui.info.productId) === ei.v[0];
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L241-L243` → after: `L409-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L409-L412) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L241-L243)

```diff
-         listed: iV,
-         more: Math.max(0, GV - iV.length),
-         canOpen: iV.length < VV.length
+         ...Ii,
+         googlePlay: Ui ? {} : {
+           renewingNote: "memberCores:smallerPlanAfterCancel"
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L247-L359` → after: `L416-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L416-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L416-L429) · [Before (L247-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L247-L359)

```diff
-     function yV(VV, GV, FV, kV) {
-       switch (GV.ffKind) {
-         case "published": {
-           const VV = kV.customGamePath({
-             schematicId: GV.ffSchematicId,
-             urlId: GV.ffGameUrlId,
-             name: GV.ffGameName
-           });
-           return {
-             key: "friendsFeed:published",
-             values: {},
-             game: {
-               name: GV.ffGameName,
-               path: VV
-             }
-           }
- ... (97 more removed lines; see GitHub link above)
+     function Si(ii) {
+       let {
+         management: ui,
+         backsMemberships: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return (0, li.jsx)(mi.f, {
+         management: ui,
+         name: ei("memberCores:planName"),
+         cancelSubtitleKeys: Ui ? Gi : void 0,
+         storePageKeys: vi(ui)
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L363-L378` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L439-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L439-L444) · [Before (L363-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L363-L378)

```diff
-       const kV = GV.ffPlayed;
-       var iV;
-       return "ffGame" in kV ? null !== (iV = FV.bloxdGame(kV.ffGame)) && void 0 !== iV ? iV : {
-         name: VV("friendsFeed:aGame"),
-         path: null
-       } : null === kV.ffGameName || null === kV.ffSchematicId ? {
-         name: VV("friendsFeed:aWorld"),
-         path: null
-       } : {
-         name: kV.ffGameName,
-         path: FV.customGamePath({
-           schematicId: kV.ffSchematicId,
-           urlId: kV.ffGameUrlId,
-           name: kV.ffGameName
-         })
-       }
+       return (0, ei.g)(ii, ui, function(ii) {
+         return 6e4 * Math.ceil(ii / 6e4)
+       }(Ui), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L380` → after: `L446-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L446-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L446-L498) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L380)

```diff
-     const dV = "\0";
+   },
+   10313: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Di
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(162),
+       li = Ui(2046),
+       Gi = Ui(1970),
+       Ii = Ui(2013),
+       vi = Ui(8251),
+       Si = Ui(1366);
+     const Pi = (0, Wi.memo)((function(ii) {
+       let {
+ ... (37 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L383-L387` → after: `L501-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L501-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L501-L522) · [Before (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L383-L387)

```diff
-       return VV.split(dV).map(((VV, GV) => GV % 2 === 1 ? {
-         ffSlotName: VV
-       } : {
-         ffText: VV
-       }))
+       let {
+         games: ui,
+         layout: Ui,
+         joinable: ei,
+         analyticsValue: Wi,
+         onClick: mi
+       } = ii;
+       return (0, Si.jsx)("ul", {
+         className: Ri()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === Ui,
+           MemberCoresGameTilesFew: "card" === Ui && ui.length <= 3
+         }),
+         children: ui.map((ii => {
+           var ui;
+           return (0, Si.jsx)(Pi, {
+             entry: ii,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L391-L418` → after: `L542-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L542-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L542-L553) · [Before (L391-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L391-L418)

```diff
-       return XV(VV(GV.key, {
-         ...GV.values,
-         player: `${dV}player${dV}`,
-         game: `${dV}game${dV}`,
-         games: `${dV}games${dV}`,
-         more: `${dV}more${dV}`
-       })).flatMap((FV => {
-         return "ffText" in FV ? [FV] : "games" === FV.ffSlotName ? function(VV, GV) {
-           return GV.flatMap(((GV, FV) => {
-             const kV = 0 === FV ? [] : [{
-               ffText: VV("friendsFeed:listSeparator")
-             }];
-             if (null === GV.time) return [...kV, {
-               ffGame: GV.game
-             }];
-             const iV = XV(VV("friendsFeed:gameFor", {
- ... (12 more removed lines; see GitHub link above)
+       var Ui;
+       const ei = null !== (Ui = ii.settledGames) && void 0 !== Ui ? Ui : null;
+       if (null === ei) return null;
+       if (!ui) return ii.gamesOnly ??= {
+         games: ei,
+         plans: []
+       }, ii.gamesOnly;
+       const Ri = ii.settledPlans;
+       return void 0 === Ri ? null : (ii.withPlans ??= {
+         games: ei,
+         plans: Ri
+       }, ii.withPlans)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L423` → after: `L589-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L589-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L589-L596) · [Before (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L421-L423)

```diff
-     function LV(VV) {
-       const GV = new Date(VV);
-       return GV.setHours(0, 0, 0, 0), GV.getTime()
+     function Zi() {
+       if (!(0, Wi.memberCorePlansSold)()) return;
+       Di.load(!0);
+       const {
+         data: ii,
+         failed: ui
+       } = mi.b.getState();
+       null !== ii || ui || mi.b.refreshUnlessFetching()
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L426-L428` → after: `L599-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L599-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L599-L609) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L426-L428)

```diff
-     function jV(VV) {
-       const GV = VV.ffPlayed;
-       return "ffGame" in GV || null !== GV.ffSchematicId ? "ffGame" in GV ? `g${GV.ffGame}` : `c${GV.ffSchematicId}` : null
+     function Xi(ii, ui) {
+       const [Ui, Ri] = (0, ei.useState)((() => ii ? Di.peek(ui) : null));
+       return (0, ei.useEffect)((() => {
+         if (!ii) return;
+         let Ui = !1;
+         return Di.load(ui).then((ii => {
+           Ui || Ri(ii)
+         })), () => {
+           Ui = !0
+         }
+       }), [ii, ui]), ii ? Ui : null
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L431-L439` → after: `L612-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L612-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L612-L628) · [Before (L431-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L431-L439)

```diff
-     function RV(VV) {
-       switch (VV.ffKind) {
-         case "played":
-           return `${VV.ffPlayer}|played|${LV(VV.ffAt)}`;
-         case "achievements":
-           return `${VV.ffPlayer}|achievements|${LV(VV.ffAt)}`;
-         default:
-           return null
-       }
+     function Qi() {
+       let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const ui = (0, Wi.useMemberCorePlansSold)(),
+         Ui = Xi(ii && ui, !0);
+       return (0, ei.useMemo)((() => null === Ui ? null : function(ii, ui) {
+         const [Ui] = ui;
+         return void 0 === Ui ? null : {
+           games: ii,
+           levels: ui.map((ii => {
+             let {
+               cores: ui
+             } = ii;
+             return ui
+           })),
+           smallestPlan: Ui.pkg
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L442` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L631) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L442)

```diff
-     function eV(VV, GV) {
+     function zi() {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L444` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L633) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L444)

```diff
-       return (null !== (FV = GV.ffMinutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.ffMinutes) && void 0 !== kV ? kV : -1) || GV.ffAt - VV.ffAt
+       return null !== (ii = null === (ui = Xi(!0, !1)) || void 0 === ui ? void 0 : ui.games) && void 0 !== ii ? ii : null
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L446-L466` → after: `L635-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L635-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L635-L667) · [Before (L446-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L446-L466)

```diff
- 
-     function gV(VV, GV) {
-       if ("played" === VV.ffKind && "played" === GV.ffKind) {
-         const {
-           ffPlays: FV,
-           ...kV
-         } = VV, iV = function(VV, GV) {
-           const FV = jV(GV),
-             kV = null === FV ? -1 : VV.findIndex((VV => jV(VV) === FV));
-           if (-1 === kV) return [...VV, GV];
-           const iV = VV[kV],
-             lV = null === iV.ffMinutes || null === GV.ffMinutes ? null : iV.ffMinutes + GV.ffMinutes;
-           return VV.map(((VV, FV) => FV === kV ? {
-             ...iV,
-             ffAt: Math.max(iV.ffAt, GV.ffAt),
-             ffMinutes: lV
- ... (5 more removed lines; see GitHub link above)
+   },
+   10270: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => vi,
+       e: () => Pi,
+       g: () => Si
+     });
+     var ei = Ui(80),
+       Ri = Ui(4943),
+       Wi = Ui(1996),
+       mi = Ui(2199),
+       li = Ui(1397),
+       Gi = Ui(1399);
+     class Ii extends Ri.e {
+       constructor() {
+         super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L468-L473` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L669) · [Before (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L468-L473)

```diff
-         const fV = [...iV].sort(eV);
-         return {
-           ...fV[0],
-           ffAt: lV,
-           ffPlays: fV
-         }
+         await this.send("/social/membercores/end-lock-now", ui), this.refresh()
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L475-L482` → after: `L671-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L671-L675) · [Before (L475-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L475-L482)

```diff
-       if ("achievements" === VV.ffKind && "achievements" === GV.ffKind) {
-         const FV = Array.from(new Set([...VV.ffKeys, ...GV.ffKeys])).slice(0, kV.e);
-         return {
-           ...VV,
-           ffAt: Math.max(VV.ffAt, GV.ffAt),
-           ffKeys: FV,
-           ffCount: VV.ffCount + GV.ffCount
-         }
+       async send(ii, ui) {
+         return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L487-L503` → after: `L680-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L680-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L680-L688) · [Before (L487-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L487-L503)

```diff
-     function YV(VV) {
-       const GV = [],
-         FV = new Map;
-       for (const kV of function(VV) {
-           return VV.map((VV => {
-             if ("streakMilestone" !== VV.ffKind && "streakLost" !== VV.ffKind || VV.ffAt % iV.f !== iV.f - 1) return VV;
-             const GV = new Date(VV.ffAt),
-               FV = new Date(GV.getUTCFullYear(), GV.getUTCMonth(), GV.getUTCDate(), 12).getTime();
-             return {
-               ...VV,
-               ffAt: Math.min(VV.ffAt, FV)
-             }
-           })).sort(((VV, GV) => GV.ffAt - VV.ffAt))
-         }(VV)) {
-         const VV = RV(kV),
-           iV = null === VV ? void 0 : FV.get(VV);
- ... (1 more removed lines; see GitHub link above)
+     function Si() {
+       const {
+         userContext: ii
+       } = (0, li.d)();
+       (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
+       const ui = (0, Ri.i)(vi, !0);
+       return ui.accountId === ii.whamm ? ui : {
+         ...ui,
+         data: null
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L505` → after: `L690-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L690-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L690-L710) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L505)

```diff
-       return GV
+     }
+ 
+     function Pi(ii, ui) {
+       return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
+     }
+   },
+   10278: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Gi,
+       i: () => Ii,
+       m: () => mi,
+       q: () => vi,
+       u: () => li,
+       v: () => Wi
+     });
+     var ei = Ui(2735),
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L509-L518` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L714-L720) · [Before (L509-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L509-L518)

```diff
-       const GV = [];
-       for (const FV of VV) {
-         const VV = LV(FV.ffAt),
-           kV = GV[GV.length - 1];
-         (null === kV || void 0 === kV ? void 0 : kV.dayStart) === VV ? kV.entries.push(FV) : GV.push({
-           dayStart: VV,
-           entries: [FV]
-         })
-       }
-       return GV
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii.productId);
+         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
+           cores: ui,
+           pkg: ii
+         }]
+       })).sort(((ii, ui) => ii.cores - ui.cores))
```
