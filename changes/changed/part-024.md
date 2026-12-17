# Changed — Bundle Modifications Report (Part 024 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `24 / 102` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L174-L185` → after: `L386-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L386-L391) · [Before (L174-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L174-L185)

```diff
-     var Fw = Uw(2640);
-     let Dw = null,
-       uw = 0;
-     const jw = new Set;
- 
-     function pw() {
-       return Dw
-     }
- 
-     function ow() {
-       return uw
-     }
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(1489),
+       IO = MO(9810),
+       uO = MO(9796),
+       kO = MO(1386);
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L188-L189` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L394-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L394-L407) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L188-L189)

```diff
-       Dw = ww, uw++, (0, Fw.c)();
-       for (const Pw of jw) Pw()
+       let {
+         product: DO,
+         inReviewQueue: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, HO.E)();
+       return (0, kO.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, IO.g)(DO, MO).map((OO => (0, kO.jsx)("span", {
+           className: SO()("CreatorProductBadge", `CreatorProductBadge_${OO}`),
+           children: TO(`creatorMonetise:badge_${OO}`)
+         }, OO)))
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L193` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L411) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L193)

```diff
-       jw.add(ww)
+       return "approved" === OO.status ? null === OO.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === OO.status ? OO.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabl … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L205-L208` → after: `L414-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L414-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L414-L426) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L205-L208)

```diff
-     function jw() {
-       return Dw ??= Uw.e(89).then((() => Uw(45728))).catch((ww => {
-         throw Dw = null, ww
-       })), Dw
+     function LO(OO) {
+       let {
+         product: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, HO.E)();
+       return null === DO.rejectionReason ? null : (0, kO.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === DO.rejectionReason ? MO("creatorMonetise:rejectedNoReason") : MO("creatorMonetise:rejectedBecause", {
+           reason: DO.rejectionReason
+         })
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L211-L217` → after: `L429-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L429-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L429-L455) · [Before (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L211-L217)

```diff
-     function pw() {
-       return uw ??= Promise.all([jw(), (0, Fw.g)()]).then((ww => {
-         let [Pw] = ww;
-         return Pw
-       }), (ww => {
-         throw uw = null, ww
-       })), uw
+     function gO(OO) {
+       let {
+         product: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, HO.E)();
+       return (0, kO.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, kO.jsx)(aO, {
+           product: DO,
+           inReviewQueue: !1
+         }), (0, kO.jsx)("span", {
+           className: "CreatorProductStatusLineText",
+           children: MO(QO(DO))
+         }), null !== DO.draft && null !== DO.live && (0, kO.jsxs)("span", {
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L220` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L458) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L220)

```diff
-   41199: (ww, Pw, Uw) => {
+   9782: (OO, DO, MO) => {
```

#### 26. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L222` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L460-L465) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L222)

```diff
-       d: () => Hw
+       e: () => gO,
+       g: () => aO,
+       k: () => LO,
+       n: () => QO,
+       r: () => kO,
+       u: () => uO
```

#### 27. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L224-L251` → after: `L467-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L467-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L467-L485) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L224-L251)

```diff
-     var Fw = Uw(7818),
-       Dw = Uw(1591),
-       uw = Uw(769),
-       jw = Uw(2826),
-       pw = Uw(2820);
-     const ow = "#22283b",
-       Lw = "#1a1e2d",
-       Kw = 10,
-       tw = 3,
-       ew = 3;
-     var Qw = Uw(2695),
-       hw = Uw(41202),
-       Ew = Uw(41181);
-     const Zw = [{
-         healthFraction: .25,
-         colour: "#ff0000"
- ... (12 more removed lines; see GitHub link above)
+     var TO = MO(1804),
+       SO = MO(9545),
+       HO = MO(9533);
+     async function IO(OO, DO) {
+       try {
+         const OO = await DO();
+         return "saved" === OO.outcome ? {
+           product: OO.product,
+           problemKey: null
+         } : {
+           product: "conflict" === OO.outcome ? OO.product : null,
+           problemKey: (0, SO.k)(OO)
+         }
+       } catch (MO) {
+         return console.error(`Failed to ${OO} a creator product`, MO), {
+           product: null,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L253-L256` → after: `L487-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L487-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L487-L493) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L253-L256)

```diff
-     const sw = new Set(Fw.e);
- 
-     function aw(ww, Pw) {
-       return "string" === typeof ww ? (0, Ew.r)(ww, Pw) : Pw
+     async function uO(OO, DO, MO) {
+       return await IO("turn on or off", (() => (0, HO.j)(OO, {
+         schematicId: DO.schematicId,
+         sku: DO.sku,
+         enabled: MO,
+         expectedVersion: DO.version
+       })))
```

#### 29. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L258-L260` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L495-L502) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L258-L260)

```diff
- 
-     function Aw(ww) {
-       return aw(ww.width, tw)
+     async function kO(OO, DO, MO, TO) {
+       return await IO(MO, (() => (0, HO.g)(OO, {
+         schematicId: DO.schematicId,
+         sku: DO.sku,
+         decision: MO,
+         reason: TO,
+         expectedVersion: DO.version
+       })))
```

#### 30. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L262-L266` → after: `L504-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L504-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L504-L521) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L262-L266)

```diff
- 
-     function lw(ww, Pw) {
-       var Uw;
-       const Fw = null !== (Uw = ww.applyTo) && void 0 !== Uw ? Uw : "both";
-       return "both" === Fw || Fw === Pw
+     async function aO(OO) {
+       var DO, MO;
+       const SO = await TO.NotificationProvider.showInputPopup({
+         title: "creatorMonetise:rejectTitle",
+         subtitle: "creatorMonetise:rejectLine",
+         textOpts: {
+           title: {
+             name: null !== (DO = null === (MO = OO.draft) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
+           }
+         },
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L345-L379` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L527-L531) · [Before (L345-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L345-L379)

```diff
-         width: wP,
-         height: PP,
-         draw: ww => {
-           const Pw = [],
-             Fw = {
-               x: uP,
-               y: jP,
-               width: DP,
-               height: Ow.height
-             };
-           if ((0, pw.w)(ww, Hw.backgroundColor, Fw, ow), (0, Ew.n)(Sw, (wP - UP) / 2 + Ew.e.HORIZONTAL_PADDING / 2, jP, Ow.height, ww, Uw, Pw), Gw) {
-             const Fw = jP + Ow.height,
-               Dw = {
-                 x: uP,
-                 y: Fw,
-                 width: DP,
- ... (19 more removed lines; see GitHub link above)
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:stopLine_${OO.kind}`,
+         textOpts: {
+           title: {
+             name: null !== (DO = null === (MO = OO.live) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
```

#### 32. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L381-L427` → after: `L533-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L533-L536) · [Before (L381-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L381-L427)

```diff
-           if (Cw) {
-             const Pw = [];
-             lw(Cw, "nametag") && Pw.push({
-               x: uP,
-               y: jP,
-               width: DP,
-               height: Ow.height + (Gw ? Tw.height : 0)
-             }), Dw && lw(Cw, "healthbar") && Pw.push(Dw), Pw.length > 0 && function(ww, Pw, Uw) {
-               const Fw = Aw(Pw),
-                 Dw = Fw / 2,
-                 uw = ww => ww.width > 0 && ww.height > 0,
-                 ow = Uw.map((ww => ({
-                   x: ww.x + Dw,
-                   y: ww.y + Dw,
-                   width: ww.width - Fw,
-                   height: ww.height - Fw
- ... (31 more removed lines; see GitHub link above)
+         },
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 33. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L431` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L549) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L431)

```diff
-   41181: (ww, Pw, Uw) => {
+   9545: (OO, DO, MO) => {
```

#### 34. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L436-L440` → after: `L555-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L555-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L555-L559) · [Before (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L436-L440)

```diff
-       i: () => dw,
-       j: () => lw,
-       n: () => Aw,
-       r: () => ew,
-       t: () => hw
+       k: () => PO,
+       o: () => QO,
+       s: () => xO,
+       w: () => EO,
+       z: () => uO
```

#### 35. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L442-L446` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L561-L562) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L442-L446)

```diff
-     var Fw = Uw(769),
-       Dw = Uw(459),
-       uw = Uw(2820),
-       jw = Uw(2814),
-       pw = Uw(41185);
+     var TO = MO(9543),
+       SO = MO(9552);
```

#### 36. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L448-L454` → after: `L564-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L564-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L564-L571) · [Before (L448-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L448-L454)

```diff
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
+         nameMax: TO.k,
+         descriptionMax: TO.d,
+         productMin: TO.n.product.min.toLocaleString(),
+         productMax: TO.n.product.max.toLocaleString(),
+         membershipMin: TO.n.membership.min,
+         membershipMax: TO.n.membership.max,
+         skusMax: TO.j,
+         pendingMax: TO.g
```

#### 37. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L456` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L573-L576) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L456)

```diff
-       Lw = 41;
+       IO = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 38. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L459` → after: `L579-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L579-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L579-L585) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L459)

```diff
-       return (0, uw.p)(ww.size, ww.face)
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: IO[OO],
+         price: String(TO.n[OO].min)
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L463-L468` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L589-L590) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L463-L468)

```diff
-       return "object" === typeof ww && null !== ww
-     }
- 
-     function ew(ww, Pw) {
-       const Uw = "number" === typeof ww ? ww : "string" === typeof ww ? Number(ww.replace("px", "")) : NaN;
-       return Number.isFinite(Uw) && Uw > 0 ? Uw : Pw
+       var DO;
+       return null !== (DO = OO.draft) && void 0 !== DO ? DO : OO.live
```

#### 40. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L472` → after: `L594-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L594-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L594-L604) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L472)

```diff
-       return tw(ww) ? ww : void 0
+       const DO = kO(OO);
+       return null === DO ? {
+         ...uO(OO.kind),
+         sku: OO.sku
+       } : {
+         sku: OO.sku,
+         name: DO.name,
+         description: DO.description,
+         icon: DO.icon,
+         price: String(DO.price)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L476-L477` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L608) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L476-L477)

```diff
-       const Pw = "number" === typeof ww ? Fw.y[ww] : ww;
-       return "string" === typeof Pw && Object.hasOwn(Fw.h, Pw) ? Fw.h[Pw] : void 0
+       return OO.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, TO.o).replace(/_+$/, "")
```

#### 42. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L480-L481` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L611-L613) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L480-L481)

```diff
-     function Ew(ww, Pw) {
-       return "string" === typeof ww ? ww : tw(ww) ? "string" === typeof ww.translationKey ? Pw.translate(ww.translationKey, ww.params).map((ww => "string" === typeof ww ? ww : ww.icon)).join("") : "string" === typeof ww.entityName ? Pw.shownPlayerName(ww.entityName) : "" : void 0 … [truncated]
+     function LO(OO) {
+       const DO = OO.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(DO) ? Number(DO.replace(/[,.']/g, "")) : NaN
```

#### 43. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L484-L553` → after: `L616-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L616-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L616-L621) · [Before (L484-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L484-L553)

```diff
-     function Zw(ww, Pw, Uw, Fw) {
-       if (!Array.isArray(ww)) return [];
-       const jw = [];
-       for (const gw of ww) {
-         var pw, Lw, Kw, hw, Zw;
-         if (tw(gw) && "chatTag" in gw) {
-           jw.push({
-             kind: "rank",
-             rank: gw
-           });
-           continue
-         }
-         if (tw(gw) && "icon" in gw && !("mainRGB" in gw)) {
-           const ww = Qw(gw.style);
-           jw.push({
-             kind: "icon",
- ... (54 more removed lines; see GitHub link above)
+     function gO(OO) {
+       return {
+         name: OO.name.trim(),
+         description: OO.description.trim(),
+         icon: OO.icon,
+         price: LO(OO.price)
```

#### 44. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L558-L559` → after: `L625-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L625-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L625-L634) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L558-L559)

```diff
-     function gw(ww) {
-       return void 0 !== ww && "rank" !== ww.kind
+     function zO(OO, DO, MO) {
+       const HO = {};
+       null !== MO && ((0, TO.r)(DO.sku) ? MO.some((OO => OO.sku === DO.sku)) && (HO.sku = "creatorMonetise:skuTaken") : HO.sku = "" === DO.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const IO = DO.name.trim();
+       "" === IO ? HO.name = "creatorMonetise:nameMissing" : IO.length > TO.k && (HO.name = "creatorMonetise:nameTooLong"), DO.description.trim().length > TO.d && (HO.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: uO,
+         max: kO
+       } = TO.n[OO], aO = LO(DO.price);
+       return aO >= uO && aO <= kO || (HO.price = `creatorMonetise:priceRange_${OO}`), (0, SO.j)(DO.icon) || (HO.icon = "creatorMonetise:iconMissing"), HO
```

#### 45. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L563-L565` → after: `L638-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L638-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L638-L641) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L563-L565)

```diff
-       const Uw = gw(ww),
-         Fw = gw(Pw);
-       return void 0 === ww && !Fw || !Uw && void 0 === Pw ? 0 : Uw !== Fw ? .5 * ow.HORIZONTAL_PADDING : 0
+       const MO = OO && kO(OO);
+       if (!MO) return !1;
+       const TO = gO(DO);
+       return TO.name === MO.name && TO.description === MO.description && TO.icon === MO.icon && TO.price === MO.price
```

#### 46. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L569-L576` → after: `L645-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L645-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L645-L655) · [Before (L569-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L569-L576)

```diff
-       return "bar" === ww.kind ? ww.height : "rank" === ww.kind ? ow.DEFAULT_FONT_SIZE : ww.size
-     }
- 
-     function sw(ww, Pw, Uw) {
-       return "icon" === ww.kind ? ww.size : "bar" === ww.kind ? ww.width : "rank" === ww.kind ? ww.rank.icon === Fw.l ? jw.b + ow.HORIZONTAL_PADDING : function(ww, Pw) {
-         const Uw = Pw.rankIcon(ww.rank.icon);
-         return Uw ? Lw * (Uw.width / Uw.height) : Lw
-       }(ww, Uw) + ow.HORIZONTAL_PADDING : (Uw.glyphsShown(ww.text), Pw.font = Kw(ww), Pw.measureText(ww.text).width)
+       switch (OO.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${OO.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", OO), "creatorMonetise:saveFailed"
```

#### 47. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L579-L594` → after: `L658-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L658-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L658-L675) · [Before (L579-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L579-L594)

```diff
-     function aw(ww, Pw, Uw) {
-       if (0 === ww.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let Fw = 0;
-       for (const jw of ww) Fw = Math.max(Fw, nw(jw));
-       const Dw = [];
-       let uw = Ww(void 0, ww[0]);
-       for (let jw = 0; jw < ww.length; jw++) {
-         const Fw = uw;
-         uw += sw(ww[jw], Pw, Uw), uw += Ww(ww[jw], ww[jw + 1]), Dw.push({
-           x: Fw,
-           width: uw - Fw
-         })
+     function xO(OO, DO) {
+       if ("invalid" === OO.outcome) switch (OO.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: OO.problem, key: `creatorMonetise:invalid_${OO.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L596-L599` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L677-L682) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L596-L599)

```diff
-       return {
-         width: uw,
-         height: Fw + ow.VERTICAL_PADDING,
-         sizes: Dw
+       return "conflict" === OO.outcome && DO ? {
+         field: "sku",
+         key: "creatorMonetise:skuTaken"
+       } : {
+         field: null,
+         key: PO(OO)
```

#### 49. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L603-L608` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L693-L694) · [Before (L603-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L603-L608)

```diff
-     function Aw(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       Pw += Ww(void 0, ww[0]);
-       for (let pw = 0; pw < ww.length; pw++) {
-         const ow = lw(ww[pw], Pw, Uw, Fw, Dw, uw, jw);
-         Pw += 0 === ow ? 0 : ow + Ww(ww[pw], ww[pw + 1])
-       }
+     function SO(OO, DO) {
+       return OO.some((OO => OO.sku === DO.sku)) ? OO.map((OO => OO.sku === DO.sku ? DO : OO)) : [...OO, DO]
```

#### 50. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L611-L673` → after: `L697-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L697-L698) · [Before (L611-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L611-L673)

```diff
-     function lw(ww, Pw, Uw, Dw, tw, ew, Qw, hw) {
-       var Ew;
-       if ("icon" === ww.kind) {
-         var Zw;
-         const Fw = Uw + ow.VERTICAL_PADDING / 2,
-           Dw = null !== (Zw = ww.opacity) && void 0 !== Zw ? Zw : 1,
-           uw = (0, pw.c)(ww.icon);
-         var gw;
-         if (uw) return Hw(uw, Pw, Fw, ww.size, null !== (gw = ww.colour) && void 0 !== gw ? gw : "white", Dw, tw), ww.size;
-         if ((0, pw.g)(ww.icon, ew.isItemName)) {
-           const Uw = ew.rankIcon(ww.icon);
-           var Ww;
-           if (Uw) Hw(Uw, Pw, Fw, ww.size, null !== (Ww = ww.colour) && void 0 !== Ww ? Ww : "white", Dw, tw);
-           return ww.size
-         }
-         const jw = ew.iconImage(ww.icon);
- ... (47 more removed lines; see GitHub link above)
+     function HO(OO) {
+       return OO.reduce(((OO, DO) => OO + DO.products.filter(TO.c).length), 0)
```

#### 51. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L677-L686` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L711-L712) · [Before (L677-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L677-L686)

```diff
-       for (const {
-           image: Uw,
-           x: Fw,
-           y: Dw,
-           size: jw,
-           opacity: pw
-         }
-         of ww) Pw.imageSmoothingEnabled = !1, (0, uw.F)(Pw, pw, (() => {
-         Pw.drawImage(Uw, Fw, Dw, jw, jw)
-       }))
+       const MO = [];
+       return "disabled" === OO.status ? MO.push(OO.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === OO.status || "pendingReview" === OO.status && !DO) && MO.push(OO.status), null === OO.draft || null === OO.live || DO || MO.push("editPending"), MO
```

#### 52. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L689-L693` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L715-L716) · [Before (L689-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L689-L693)

```diff
-     function Hw(ww, Pw, Uw, Fw, Dw, jw, pw) {
-       const ow = Fw / Math.max(ww.width, ww.height);
-       (0, uw.F)(pw, jw, (() => {
-         qw(pw, new Path2D(ww.path), Pw + (Fw - ww.width * ow) / 2, Uw + (Fw - ww.height * ow) / 2, ow, Dw, "black")
-       }))
+     function HO(OO) {
+       return "approved" === OO.status || "disabled" === OO.status
```

#### 53. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L696-L700` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L719-L720) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L696-L700)

```diff
-     function qw(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       const pw = ow.TEXT_SHADOW_WIDTH;
-       for (const ow of [-1, 1])
-         for (const uw of [-1, 1]) Mw(ww, Pw, Uw + pw * ow, Fw + pw * uw, Dw, jw);
-       Mw(ww, Pw, Uw, Fw, Dw, uw)
+     function IO(OO, DO) {
+       return (0, TO.c)(OO) || DO && HO(OO)
```

#### 54. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L703-L704` → after: `L729-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L729-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L729-L734) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L703-L704)

```diff
-     function Mw(ww, Pw, Uw, Fw, Dw, uw) {
-       ww.save(), ww.translate(Uw, Fw), ww.scale(Dw, Dw), ww.fillStyle = uw, ww.fill(Pw), ww.restore()
+     function kO(OO) {
+       return [...OO].sort(((OO, DO) => {
+         const MO = (0, TO.c)(OO) ? 0 : 1,
+           SO = (0, TO.c)(DO) ? 0 : 1;
+         return uO[OO.status] - uO[DO.status] || MO - SO
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L707` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L737) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L707)

```diff
-   41250: (ww, Pw, Uw) => {
+   9533: (OO, DO, MO) => {
```

#### 56. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L709-L711` → after: `L739-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L739-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L739-L742) · [Before (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L709-L711)

```diff
-       b: () => UP,
-       f: () => oP,
-       i: () => Xw,
+       c: () => LO,
+       d: () => gO,
+       g: () => QO,
+       j: () => aO,
```

#### 57. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L713-L717` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L744-L745) · [Before (L713-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L713-L717)

```diff
-       o: () => wP,
-       q: () => PP,
-       s: () => tP,
-       v: () => Nw,
-       y: () => rw
+       n: () => zO,
+       q: () => EO
```

#### 58. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L719-L740` → after: `L747-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L747-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L747-L753) · [Before (L719-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L719-L740)

```diff
-     var Fw = Uw(7818),
-       Dw = Uw(41286),
-       uw = Uw(38707),
-       jw = Uw(6183),
-       pw = Uw(6179),
-       ow = Uw(1866),
-       Lw = Uw(41179),
-       Kw = Uw(127),
-       tw = Uw(1587),
-       ew = Uw(41202),
-       Qw = Uw(41258),
-       hw = Uw(472),
-       Ew = Uw(41261);
-     const Zw = "Jetbrains Mono",
-       gw = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       Ww = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (6 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1989),
+       HO = MO(1410),
+       IO = MO(9398),
+       uO = MO(9539);
+     async function kO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/upsert", OO, DO)
```

#### 59. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L742-L751` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L755-L756) · [Before (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L742-L751)

```diff
-     const sw = {
-         latin: nw(gw),
-         rest: nw(Ww)
-       },
-       aw = new RegExp(`[${sw.rest.map((ww=>{let[Pw,Uw]=ww;return`\\u{${Pw.toString(16)}}-\\u{${Uw.toString(16)}}`})).join("")}]`, "u");
- 
-     function Aw(ww) {
-       return Pw => {
-         console.warn(`[bloxd-wasm-client] the text font's ${ww} file did not load`, Pw)
-       }
+     async function aO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/set-enabled", OO, DO)
```

#### 60. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L753-L796` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L758-L759) · [Before (L753-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L753-L796)

```diff
-     const lw = ["latin", "rest"];
-     const dw = new Set,
-       Hw = new Set;
-     let qw = !1;
-     var Mw = Uw(41278),
-       mw = Uw(11502),
-       fw = Uw(10850),
-       Bw = Uw(11040),
-       zw = Uw(11192),
-       Yw = Uw(11317),
-       Sw = Uw(11337),
-       iw = Uw(11357),
-       kw = Uw(41185);
-     const xw = {
-         youtube: mw.g,
-         "person-military-pointing": fw.d,
- ... (28 more removed lines; see GitHub link above)
+     async function QO(OO, DO) {
+       return await SO.d.makeSocialApiRequest("/social/creator-products/review", OO, DO)
```

#### 61. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L798-L802` → after: `L761-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L761-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L761-L770) · [Before (L798-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L798-L802)

```diff
-     const Iw = new Set;
- 
-     function Xw(ww) {
-       return Iw.add(ww), () => {
-         Iw.delete(ww)
+     async function LO(OO, DO) {
+       const MO = await SO.d.makeSocialApiRequest("/social/creator-products/review-queue", OO, {
+         cursor: DO
+       }, {
+         retries: 2
+       });
+       if ("ok" !== MO.outcome) throw new Error(`Creator product review queue answered ${MO.outcome}`);
+       return {
+         items: MO.items,
+         cursor: MO.cursor
```

#### 62. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L806-L834` → after: `L781-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L781-L795) · [Before (L806-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L806-L834)

```diff
-     function Nw() {
-       Jw++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (dw.clear(), Hw.clear(), qw = !1, Vw = "all") : "none" === Vw && (Vw = "notBoards");
-       for (const ww of Iw) ww()
-     }(0, ew.n)((() => {
-       Nw(!1)
-     })), (0, ow.s)((() => {
-       (function() {
-         const ww = vw;
-         return vw = !1, ww
-       })() && Nw(!1)
-     }));
-     const bw = new class {
-       constructor(ww) {
-         this.loaded = ww, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
- ... (13 more removed lines; see GitHub link above)
+     function zO(OO) {
+       const {
+         userContext: DO,
+         isUserContextUpdating: MO
+       } = (0, HO.d)(), [kO, aO] = (0, IO.h)((async () => await async function(OO, DO) {
+         const MO = await SO.d.makeSocialApiRequest("/social/creator-products/list", OO, {
+           schematicId: DO
+         }, {
+           retries: 2
+         });
+         if ("ok" !== MO.outcome) throw new Error(`Creator products answered ${MO.outcome}`);
+         return {
+           schematicId: DO,
+           ownerDbId: MO.ownerDbId,
+           products: MO.products
```

#### 63. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L836-L854` → after: `L797-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L797-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L797-L807) · [Before (L836-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L836-L854)

```diff
-         return this.latin
-       }
-       land(ww) {
-         this.landed.add(ww), this.loaded(ww)
-       }
-       drawsWithout(ww, Pw) {
-         return !this.landed.has(ww) && ("latin" === ww || aw.test(Pw) || Pw.includes("\\u"))
-       }
-       loadRest() {
-         var ww;
-         this.restWanted || (this.restWanted = !0, null === (ww = this.rest) || void 0 === ww || ww.load())
-       }
-       async untilLoadedFor(ww) {
-         await this.load(), this.loadFor(ww), await document.fonts.load(`16px '${Zw}'`, ww).catch((Pw => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", ww, Pw)
-         }))
- ... (3 more removed lines; see GitHub link above)
+       }(DO, OO)), [DO, OO], !MO, "Failed to load creator products", {
+         keepOnReload: DO => DO.schematicId === OO
+       });
+       return {
+         state: kO,
+         onProduct: (0, TO.useCallback)((OO => {
+           aO((DO => ({
+             ...DO,
+             products: (0, uO.g)(DO.products, OO)
+           })))
+         }), [aO])
```

#### 64. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L866-L877` → after: `L811-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L811-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L811-L832) · [Before (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L866-L877)

```diff
-     function PP(ww) {
-       if (ww === Tw) return;
-       const Pw = Tw;
-       Tw = ww,
-         function(ww) {
-           if (qw) return !0;
-           const Pw = ww.flatMap((ww => null === ww ? [] : [(0, hw.tc)(ww)]));
-           for (const Uw of Hw)
-             for (const ww of Pw)
-               if (Uw.includes(ww)) return !0;
-           return !1
-         }([Pw, ww]) && Nw()
+     function EO(OO, DO) {
+       const {
+         userContext: MO,
+         isUserContextUpdating: kO
+       } = (0, HO.d)(), [aO, QO] = (0, IO.h)((async () => await async function(OO, DO) {
+         const MO = await SO.d.makeSocialApiRequest("/social/creator-products/games", OO, void 0 === DO ? {} : {
+           ownerDbId: DO
+         }, {
+           retries: 2
+         });
+         if ("ok" !== MO.outcome) throw new Error(`Creator product games answered ${MO.outcome}`);
+         return MO.games
+       }(MO, OO)), [MO, OO], DO && !kO, "Failed to load creator products");
+       return {
+         state: aO,
+         onProduct: (0, TO.useCallback)((OO => {
+ ... (6 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L881-L929` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L845) · [Before (L881-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L881-L929)

```diff
-       if ("none" === Vw || null === ww) return;
-       ww(yw, "all" === Vw ? 0 : Rw, new Uint8Array(0)) && (Vw = "none")
-     }
-     const FP = new Map,
-       DP = new Map;
- 
-     function uP(ww, Pw, Uw) {
-       var Fw;
-       const Dw = Uw ? `${ww}#${Uw.join(",")}` : ww,
-         uw = FP.get(Dw);
-       if (uw) return uw.image;
-       const jw = {
-         image: null !== (Fw = DP.get(Dw)) && void 0 !== Fw ? Fw : null
-       };
-       return FP.set(Dw, jw), Pw().then((async ww => {
-         if (null === ww) return null;
- ... (33 more removed lines; see GitHub link above)
+       return (0, SO.r)((0, TO.e)(OO), "monetise")
```

#### 66. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L933-L994` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L849) · [Before (L933-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L933-L994)

```diff
-       return jP.has(ww) ? uP(`icon:${ww}`, (async () => {
-         var Pw, Uw;
-         return null !== (Pw = null === (Uw = (0, Qw.d)()) || void 0 === Uw ? void 0 : Uw.textureUrl(ww)) && void 0 !== Pw ? Pw : (await (0, Mw.b)()).ingameIconUrl(ww)
-       })) : null
-     }
-     let KP = "unasked";
-     const tP = {
-       get canSeeRealPlayerNames() {
-         return Kw.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Kw.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return Tw
-       },
- ... (46 more removed lines; see GitHub link above)
+       return `${SO.v.monetise}/${encodeURIComponent(OO)}`
```

#### 67. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L997-L1000` → after: `L853-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L853-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L853-L858) · [Before (L997-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L997-L1000)

```diff
-   41261: (ww, Pw, Uw) => {
-     function Fw() {
-       return Uw(41270)
-     }
+   7753: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(63);
+     let SO = null;
```

#### 68. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1003-L1007` → after: `L861-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L861-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L861-L871) · [Before (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1003-L1007)

```diff
-       return Uw(41274)
-     }
- 
-     function uw(ww) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
+       const [OO, DO] = (0, TO.useState)(null);
+       return (0, TO.useEffect)((() => {
+         let OO = !1;
+         return SO ??= Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(178), MO.e(40), MO.e(181)]).then((() => MO(42724))), SO.then((MO => {
+           OO || DO(MO)
+         }), (OO => {
+           console.error("Could not load the default textures", OO), SO = null
+         })), () => {
+           OO = !0
+         }
+       }), []), OO
```

#### 69. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1015` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L874) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1015)

```diff
-   41286: (ww, Pw, Uw) => {
+   9569: (OO, DO, MO) => {
```

#### 70. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1027-L1028` → after: `L886-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L886-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L886-L887) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1027-L1028)

```diff
-       e: () => uw,
-       i: () => Fw
+       d: () => HO,
+       f: () => TO
```

#### 71. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1056` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L915) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1056)

```diff
-   41190: (ww, Pw, Uw) => {
+   9758: (OO, DO, MO) => {
```

#### 72. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1058-L1059` → after: `L917-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L917-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L917-L1081) · [Before (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1058-L1059)

```diff
-       d: () => Dw,
-       e: () => Ew,
+       e: () => TO
+     });
+     const TO = {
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
+ ... (149 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1061` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1083-L1084) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1061)

```diff
-       h: () => tw
+       h: () => LO,
+       j: () => gO
```

#### 74. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1063-L1074` → after: `L1086-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1086-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1086-L1092) · [Before (L1063-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1063-L1074)

```diff
-     var Fw = Uw(38945);
-     const Dw = !1,
-       uw = 12e3,
-       jw = 101,
-       pw = Fw.b,
-       ow = (() => {
-         const ww = (uw / 1e3) ** (1 / (jw - 2)),
-           Pw = 1e3 / pw,
-           Uw = [0, 0];
-         for (let Fw = 2; Fw <= jw; Fw++) Uw.push(Uw[Fw - 1] + Math.round(Pw * ww ** (Fw - 2)) * pw);
-         return Uw
-       })();
+     var TO = MO(9561),
+       SO = MO(9572),
+       HO = MO(9569),
+       IO = MO(115);
+     const uO = new Set(["Air", "Unloaded", "temp"]),
+       kO = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       aO = new Set(TO.c);
```

#### 75. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1077` → after: `L1095-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1095-L1096) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1077)

```diff
-       return ww < jw ? ow[ww + 1] - ow[ww] : uw
+       var DO;
+       return !uO.has(OO) && !kO.test(OO) && (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.name) === OO
```

#### 76. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1081` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1100) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1081)

```diff
-       return ww <= jw ? ow[Math.max(ww, 1)] : ow[jw] + (ww - jw) * uw
+       return aO.has(OO)
```

#### 77. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1085-L1093` → after: `L1104-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1104-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1104-L1109) · [Before (L1085-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1085-L1093)

```diff
-       let Pw;
-       if (ww >= ow[jw]) Pw = jw + Math.floor((ww - ow[jw]) / uw);
-       else
-         for (Pw = 1; ow[Pw + 1] <= ww;) Pw++;
-       return {
-         level: Pw,
-         xpIntoLevel: ww - Kw(Pw),
-         xpForNextLevel: Lw(Pw)
-       }
+       return QO(OO) || LO(OO)
+     }
+     let zO = null;
+ 
+     function EO() {
+       return zO ??= Object.keys(SO.l).filter(QO).sort(((OO, DO) => Number(void 0 === SO.l[OO].type) - Number(void 0 === SO.l[DO].type))), zO
```

#### 78. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1117-L1123` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1113-L1114) · [Before (L1117-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1117-L1123)

```diff
-       return Qw[function(ww) {
-         var Pw;
-         return (null !== (Pw = ew.findLast((Pw => {
-           let [, Uw] = Pw;
-           return ww >= Uw
-         }))) && void 0 !== Pw ? Pw : ew[0])[0]
-       }(ww)]
+       var DO, MO;
+       return ("GrayscaleArmour" === (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.type) || Object.hasOwn(HO.d, OO)) && null !== (MO = (0, HO.f)(OO)) && void 0 !== MO ? MO : null
```

#### 79. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1127` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1117) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1127)

```diff
-   38945: (ww, Pw, Uw) => {
+   9543: (OO, DO, MO) => {
```

#### 80. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1129` → after: `L1119-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1119-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1119-L1127) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1129)

```diff
-       b: () => Fw
+       c: () => gO,
+       d: () => uO,
+       g: () => LO,
+       h: () => aO,
+       j: () => QO,
+       k: () => IO,
+       n: () => kO,
+       o: () => TO,
+       r: () => HO
```

#### 81. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1131` → after: `L1129-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1129-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1129-L1156) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1131)

```diff
-     const Fw = 10
+     const TO = 32,
+       SO = new RegExp(`^[a-z0-9_]{1,${TO}}$`);
+ 
+     function HO(OO) {
+       return "string" === typeof OO && SO.test(OO)
+     }
+     const IO = 40,
+       uO = 200,
+       kO = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+ ... (12 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1133` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1158) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1133)

```diff
-   7818: (ww, Pw, Uw) => {
+   9561: (OO, DO, MO) => {
```

#### 83. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1135` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1160-L1161) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1135)

```diff
-       e: () => Fw
+       b: () => TO,
+       c: () => SO
```

#### 84. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1137` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1163-L1164) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1137)

```diff
-     const Fw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+     const TO = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       SO = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1139-L1140` → after: `L1166-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1166-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1166-L1173) · [Before (L1139-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1139-L1140)

```diff
-   41270: (ww, Pw, Uw) => {
-     ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   9713: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO,
+       h: () => HO
+     });
+     var TO = MO(9620);
+     const SO = "Air",
+       HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 86. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1142-L1144` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/130.js#L1175) · [Before (L1142-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/130.js#L1142-L1144)

```diff
-   41274: (ww, Pw, Uw) => {
-     ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   9531: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 725];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   7836: (ww, Pw, Uw) => {
+   55821: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L6-L7)

```diff
-       b: () => Sw,
-       f: () => Yw
+       d: () => zO,
+       g: () => gO,
+       i: () => LO,
+       m: () => aO,
+       p: () => IO,
+       q: () => QO,
+       t: () => uO
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L28` → after: `L14-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L14-L46) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L9-L28)

```diff
-     var Fw = Uw(7845),
-       Dw = Uw(459);
-     const uw = 120,
-       jw = 260,
-       pw = 1.15,
-       ow = 1.2,
-       Lw = 2,
-       Kw = 1.08,
-       tw = .8,
-       ew = .95,
-       Qw = 8,
-       hw = "[\"')\\]\u300d\u300f\uff09]*",
-       Ew = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${hw}$`),
-       Zw = new RegExp(`[?\uff1f]${hw}$`),
-       gw = new RegExp(`[!\uff01]${hw}$`),
-       Ww = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(55785),
+       HO = MO(55798);
+     const IO = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new SO.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (OO => {
+           this.setStatus(OO)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = OO => (this.listeners.add(OO), () => {
+           this.listeners.delete(OO)
+         })
+       }
+       setStatus(OO) {
+         this.status = OO;
+         for (const DO of this.listeners) DO()
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L31-L33` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L49-L61) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L31-L33)

```diff
-       let Pw = 2166136261;
-       for (let Uw = 0; Uw < ww.length; Uw++) Pw ^= ww.charCodeAt(Uw), Pw = Math.imul(Pw, 16777619);
-       return (Pw >>> 0) / 4294967295 * 2 - 1
+       var DO;
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (OO.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,HO.c)((null!==(DO=OO.availableFrom)&&void 0!==DO?DO:MO)-MO)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${kO(OO,MO)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L38-L46` → after: `L66-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L66-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L66-L76) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L38-L46)

```diff
-       if (sw.test(ww)) return 1;
-       const Uw = ww.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Fw = Uw.replace(/[^0-9]/g, "");
-       if (Fw.length > 0 && !/\p{L}/u.test(Uw)) return Math.min(Fw.length, 4);
-       const Dw = null !== (Pw = Uw.match(Aw)) && void 0 !== Pw ? Pw : [];
-       if (0 === Dw.length) {
-         var uw, jw;
-         const ww = null !== (uw = null === (jw = Uw.match(/\p{L}/gu)) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0;
-         return 0 === ww ? 0 : Math.min(Math.max(1, Math.round(ww / 2.5)), Qw)
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (OO.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (DO = OO.availableFrom) && void 0 !== DO ? DO : 0) > MO;
+         case "noUsageLeft":
+           return OO.resetsAt > MO;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L54` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L81) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L54)

```diff
-       return ww.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${kO(OO,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L58-L59` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L85) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L58-L59)

```diff
-       const Pw = ww.replace(/[^\p{L}]/gu, "");
-       return Pw.length >= 2 && Pw === Pw.toUpperCase() && Pw !== Pw.toLowerCase()
+       return "guest" === (null === OO || void 0 === OO ? void 0 : OO.availability) ? "Log in to use Bot.xd." : null
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L62-L142` → after: `L88-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L88-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L88-L113) · [Before (L62-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L62-L142)

```diff
-     function Mw(ww, Pw) {
-       var Uw;
-       const Qw = Pw && (0, Fw.i)(Pw),
-         hw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.syllableMs) && void 0 !== Uw ? Uw : Fw.b,
-         nw = function(ww) {
-           const Pw = [];
-           for (const Fw of (0, Dw.xc)(ww))
-             if ("string" === typeof Fw)
-               for (const ww of Fw.split(/(\s+)/)) {
-                 if ("" === ww) continue;
-                 if (/^\s+$/.test(ww)) {
-                   Pw.push({
-                     kind: "space",
-                     text: ww
-                   });
-                   continue
- ... (65 more removed lines; see GitHub link above)
+     function zO(OO) {
+       var DO, MO;
+       const TO = null === OO ? "" : null !== (DO = aO(OO)) && void 0 !== DO ? DO : "ok" === OO.availability ? (0, HO.v)(OO) : "";
+       return null !== (MO = gO(OO)) && void 0 !== MO ? MO : `Bloxd's own AI. ${TO}`.trim()
+     }
+   },
+   55771: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => PO,
+       c: () => XO,
+       e: () => sO,
+       i: () => ZO,
+       m: () => pO,
+       o: () => wO,
+       r: () => KO,
+       t: () => xO,
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L144-L154` → after: `L115-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L115-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L115-L141) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L144-L154)

```diff
-       return {
-         pieces: nw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
-           kind: "icon",
-           icon: ww.text,
-           delayMs: ww.delayMs
-         } : {
-           kind: "word",
-           text: ww.text,
-           delayMs: ww.delayMs
-         })),
-         blips: mw
+       record(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(OO, [...this.recent(OO, DO), DO])
+       }
+       markFull(OO) {
+         var DO;
+         let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.fullUntil.set(OO, Math.max(null !== (DO = this.fullUntil.get(OO)) && void 0 !== DO ? DO : 0, MO + Math.max(TO, SO)))
+       }
+       callsInLastMinute(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         return this.recent(OO, DO).length
+       }
+       freeAt(OO) {
+         var DO;
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L162-L164` → after: `L160-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L160-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L160-L166) · [Before (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L162-L164)

```diff
-       if ("string" === typeof ww) return ww;
-       const Pw = fw.i.get().getCurrentLanguageCode();
-       return (0, mw.v)(Pw, ww.translationKey, (0, mw.u)(ww.params, Bw.b.shown))
+       var DO;
+       const MO = null !== (DO = IO(OO, "retry-after")) && void 0 !== DO ? DO : IO(OO, "ratelimit-reset");
+       return null === MO ? null : 1e3 * MO
+     }
+ 
+     function kO(OO, DO) {
+       return `${function(OO){var DO;if("string"===typeof OO)return OO;if(429!==OO.status)return`http-${OO.status}`;if(HO(null!==(DO=uO(OO))&&void 0!==DO?DO:0))return"yearly-limit";const MO=IO(OO,"retry-after");return null===MO?"busy":`busy-ra${MO}`}(DO)}__${OO.replace(/[^A-Za-z0- … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L168-L169` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L191) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L168-L169)

```diff
-       const Pw = void 0 === ww.voice ? null : (0, Fw.m)(ww.voice),
-         Uw = Pw && (0, Fw.i)(Pw);
+       var DO;
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L171-L172` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L193-L199) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L171-L172)

```diff
-         plan: Mw(zw(ww.line), Uw),
-         synth: Uw
+         format: null !== (DO = OO.callFormat) && void 0 !== DO ? DO : "simple",
+         nativeTools: !0 === OO.nativeTools
+       }
+     }
+     class PO extends Error {
+       constructor(OO, DO) {
+         super(`World Code AI ${OO}`), this.reason = OO, this.why = DO
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L177-L181` → after: `L204-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L204-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L204-L217) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L177-L181)

```diff
-       const Pw = [];
-       let Uw = [];
-       for (const [Dw, uw] of ww.entries()) {
-         var Fw;
-         "space" === uw.kind && (" " !== uw.text || "icon" !== (null === (Fw = ww[Dw + 1]) || void 0 === Fw ? void 0 : Fw.kind)) ? (Uw.length > 0 && Pw.push(Uw), Pw.push([uw]), Uw = []) : Uw.push(uw)
+       switch (OO) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L185-L264` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L220-L225) · [Before (L185-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L185-L264)

```diff
-   },
-   66221: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => KP
-     });
-     var Fw = Uw(997),
-       Dw = Uw(127),
-       uw = Uw(4014),
-       jw = Uw(45347),
-       pw = Uw(66214),
-       ow = Uw(46418);
-     class Lw {
-       constructor() {
-         this.bounds = new Int32Array(6 * ow.h), this.next = new Float64Array(4 * ow.h), this.sent = new Float64Array(4 * ow.h), this.Uy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       zt(ww, Pw, Uw, Fw, Dw) {
- ... (64 more removed lines; see GitHub link above)
+ 
+     function XO(OO, DO) {
+       var MO, TO, SO, HO, IO;
+       const uO = OO[null !== (MO = DO.index) && void 0 !== MO ? MO : 0] ??= {
+         name: "",
+         args: ""
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L268` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L231) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L268)

```diff
-       return Math.sqrt(2 * (ww / 4 - hw) / 24)
+       return "mcp" === OO ? "simple" : OO
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L271-L273` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L234-L236) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L271-L273)

```diff
-     function Ww(ww) {
-       const Pw = Kw.h[ww];
-       return 0 !== ww && !Pw.model && !Pw.pe && !Pw.transTex
+     function wO(OO, DO, MO, TO) {
+       let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return CO(OO, DO, MO, pO(TO), SO).answer
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L290-L295` → after: `L239-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L239-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L239-L247) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L290-L295)

```diff
-     function Aw() {
-       return {
-         xs: new Int32Array(ew),
-         ys: new Int32Array(ew),
-         zs: new Int32Array(ew),
-         ceilings: new Uint16Array(ew)
+     function CO(OO, DO, MO, SO, HO) {
+       const IO = MO.flatMap((OO => {
+         const DO = (0, gO.f)(OO.name, OO.args);
+         return null === DO ? [] : [(0, zO.m)((0, TO.d)(SO), DO.name, DO.args)]
+       }));
+       let uO = !1;
+       return 0 !== IO.length || 0 !== (0, gO.j)(OO, SO).length || OO.includes("```") || (IO.push(...HO ? [] : (0, gO.b)(DO, SO, aO.q)), uO = IO.length > 0), {
+         answer: [OO, ...IO].join("\n\n").trim(),
+         hasCallsFromReasoning: uO
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L298-L390` → after: `L250-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L250-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L250-L272) · [Before (L298-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L298-L390)

```diff
-     class lw {
-       constructor(ww, Pw) {
-         this.lava = ww, this.fluidColumn = Pw, this.hang = new pw.c(Ew, 4, sw), this.land = new pw.c(nw, 4, sw), this.falls = Array.from({
-           length: 33
-         }, ((ww, Pw) => new pw.c(function(ww) {
-           if (0 === ww) return Zw;
-           const Pw = gw(ww) + .05;
-           return {
-             ...Zw,
-             life: [Pw, Pw],
-             hold: .9
-           }
-         }(Pw), 4, sw))), this.live = Aw(), this.count = 0, this.next = Aw(), this.seen = 0, this.budget = 0, this.drips = Array.from({
-           length: 4
-         }, (() => ({
-           phase: aw.Free,
- ... (77 more removed lines; see GitHub link above)
+     async function ZO(OO, DO) {
+       const MO = OO.getReader(),
+         TO = new TextDecoder;
+       let SO = "";
+       for (;;) {
+         const {
+           done: OO,
+           value: HO
+         } = await MO.read();
+         if (OO) break;
+         SO += TO.decode(HO, {
+           stream: !0
+         });
+         let IO = SO.indexOf("\n");
+         for (; - 1 !== IO;) {
+           const OO = SO.slice(0, IO).trim();
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L393-L394` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L275) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L393-L394)

```diff
-           const Dw = this.at;
-           Dw[0] = Fw.at[0], Dw[1] = Fw.at[1] + hw - Fw.drop / 4 + .03, Dw[2] = Fw.at[2], Fw.speck && !this.land.emit(ww, Dw, Uw) || (Fw.phase = aw.Free, this.active--)
+           DO(TO)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L398-L410` → after: `L279-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L279-L286) · [Before (L398-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L398-L410)

```diff
-     class dw {
-       constructor() {
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.marginMs = ww, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
-       }
-       get isIn() {
-         return this.in
-       }
-       update(ww, Pw, Uw) {
-         if (ww === this.in) return !1;
-         if (this.in = ww, ww) {
-           const ww = Uw - this.outSinceMs;
-           return this.fresh = Number.isNaN(ww) || ww >= 1e3 - this.marginMs, this.inSinceMs = Uw, !1
+ 
+     function KO(OO) {
+       return OO.map((OO => ({
+         type: "function",
+         function: {
+           name: OO.name,
+           description: OO.description,
+           parameters: OO.inputSchema
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L412-L418` → after: `L288-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L288-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L288-L311) · [Before (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L412-L418)

```diff
-         const Fw = Uw - this.inSinceMs;
-         this.outSinceMs = Uw;
-         const Dw = this.marginMs;
-         return Pw && Fw >= 250 - Dw && (this.fresh || Fw >= 1500 - Dw)
-       }
-       reset() {
-         this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       })))
+     }
+ 
+     function UO(OO, DO, MO, TO, SO) {
+       var HO;
+       let IO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         uO = DO;
+       var kO;
+       OO.nativeTools && IO && (uO = null !== (kO = function(OO) {
+         const DO = OO.trimStart(),
+           MO = QO.exec(DO),
+           TO = LO.exec(DO);
+         if (null === MO || null !== TO && TO.index < MO.index) return null;
+         const SO = DO.slice(MO.index + MO[0].length);
+         return "" === SO.trim() ? null : SO
+       }(uO)) && void 0 !== kO ? kO : uO);
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L422-L423` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L378-L385) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L422-L423)

```diff
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       constructor(OO, DO, MO, SO) {
+         let HO;
+         this.path = OO, this.botName = DO, this.onStatus = MO, this.pending = null, TO.k.subscribe("userContextUpdated", (OO => {
+           let {
+             whamm: DO
+           } = OO;
+           void 0 !== HO && DO !== HO && SO(), HO = DO
+         }))
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L425-L426` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L387-L395) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L425-L426)

```diff
-       get isIn() {
-         return this.held
+       run() {
+         let {
+           fresh: OO
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return OO && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= SO(this.path, {}).then((OO => (this.onStatus(OO), OO))).catch((OO => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, OO), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L428-L429` → after: `L397-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L397-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L397-L459) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L428-L429)

```diff
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
+     }
+   },
+   55798: (OO, DO, MO) => {
+     MO.d(DO, {
+       A: () => kO,
+       C: () => jO,
+       E: () => dO,
+       I: () => AO,
+       M: () => WO,
+       Q: () => ZO,
+       R: () => iO,
+       U: () => xO,
+       W: () => XO,
+       b: () => EO,
+       c: () => fO,
+       g: () => zO,
+ ... (47 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L431-L432` → after: `L461-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L461-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L461-L473) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L431-L432)

```diff
-       update(ww, Pw, Uw) {
-         return ww ? (this.outSinceMs = -1 / 0, this.redip && Uw - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Uw), Uw - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
+     }
+ 
+     function EO() {
+       try {
+         window.localStorage.setItem(gO, "1")
+       } catch {}
+     }
+ 
+     function PO() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(LO)
+       } catch {
+         return !1
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L434-L435` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L475-L495) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L434-L435)

```diff
-       lift(ww) {
-         this.reset(), this.redip = !0, this.dryFromMs = ww
+     }
+     const xO = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new uO.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", kO, (OO => {
+           this.setStatus(OO)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = OO => (this.listeners.add(OO), () => {
+           this.listeners.delete(OO)
+         }), this.state = {
+           picked: PO(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L437-L438` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L497-L499) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L437-L438)

```diff
-       reset() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       isAnswering() {
+         var OO;
+         return this.state.picked && "ok" === (null === (OO = this.state.status) || void 0 === OO ? void 0 : OO.availability)
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L440-L495` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L501-L504) · [Before (L440-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L440-L495)

```diff
-     }
-     class qw {
-       constructor(ww, Pw) {
-         this.localPlayerId = ww, this.lava = Pw, this.hold = new Hw, this.surface = new dw(100)
-       }
-       get isInside() {
-         return this.hold.isIn
-       }
-       get busy() {
-         return this.hold.busy
-       }
-       update(ww, Pw) {
-         const Uw = this.inLava(ww);
-         if (this.surface.update(Uw, !0, Pw) && this.hold.isIn) return this.hold.lift(Pw), ww.setLavaMuffle(!1), !0;
-         const Fw = !Uw && this.hold.isIn && ww.isAlive(this.localPlayerId) && this.bodyInLava(ww);
-         return !!this.hold.update(Uw, Fw, Pw) && (ww.setLavaMuffle(this.hold.isIn), !0)
- ... (40 more removed lines; see GitHub link above)
+       bg() {
+         HO.p.select(null), this.update({
+           picked: !0
+         })
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L498` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L506-L509) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L497-L498)

```diff
-       beginSweep(ww, Pw, Uw) {
-         vw(this.ear, ww[0], ww[1] + Yw, ww[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Pw, .001)), this.upStretch = Math.max(1, 9 / Math.max(Uw + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L500-L503` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L511-L516) · [Before (L500-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L500-L503)

```diff
-       offer(ww, Pw, Uw, Fw) {
-         if (!this.loopsOn) return;
-         const Dw = this.earSq(ww + .5, Pw + 1, Uw + .5);
-         Dw < this.nearestSq && (this.nearestSq = Dw, vw(this.nearest, ww + .5, Pw + 1, Uw + .5), vw(this.nearestCell, ww, Pw, Uw), this.nearestId = Fw)
+       setStatus(OO) {
+         const DO = this.state.picked && UO(OO, this.state) && zO(OO.provider);
+         this.update({
+           status: OO,
+           picked: DO
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L505-L507` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L518-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L518-L521) · [Before (L505-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L505-L507)

```diff
-       endSweep(ww, Pw, Uw, Fw) {
-         const Dw = this.nearestSq < 81;
-         this.loopsOn && (Dw || Fw) ? (Dw || (vw(this.nearest, this.ear[0], this.ear[1] - Yw, this.ear[2]), this.nearestId = -1), this.loops[1] && xw(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xw(this.nearest[0], this.nearest[1], this.nearest[2], this.pla … [truncated]
+       setCanBuySuperRank(OO) {
+         this.updateBuying({
+           canBuySuperRank: OO
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L509-L513` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L523-L526) · [Before (L509-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L509-L513)

```diff
-       pop(ww, Pw) {
-         var Uw;
-         if (xw(Pw[0], Pw[1], Pw[2], this.ear) > 36) return;
-         const Fw = (0, mw.e)("lavaPop");
-         Fw && (Gw(this.popAt, Pw), null === (Uw = ww.playSound(this.localPlayerId, Fw, Cw(Bw), Cw(zw), this.popSettings)) || void 0 === Uw || Uw.setPannerAttr(iw))
+       setHoldsSuperGems(OO) {
+         this.updateBuying({
+           holdsSuperGems: OO
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L515-L516` → after: `L528-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L528-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L528-L538) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L515-L516)

```diff
-       loopAt(ww) {
-         return this.loops[ww] ? this.placed[ww] : null
+       updateBuying(OO) {
+         const {
+           status: DO
+         } = this.state, MO = {
+           ...this.state,
+           ...OO
+         };
+         this.update({
+           ...OO,
+           picked: this.state.picked && (null === DO || UO(DO, MO))
+         })
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L518-L519` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L540-L541) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L518-L519)

```diff
-       stop() {
-         this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (fw.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (fw.l.unsubscribe(this.adWatch), this.adWatch = null)
+       refresh(OO) {
+         return this.statusRequest.run(OO)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L521-L555` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L543-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L543-L551) · [Before (L521-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L521-L555)

```diff
-       pickSecond(ww, Pw, Uw) {
-         let {
-           xs: Fw,
-           ys: Dw,
-           zs: uw,
-           blockIds: jw
-         } = Pw, pw = -1, ow = 81;
-         for (let Ew = 0; Ew < Uw; Ew++) {
-           const ww = Fw[Ew] + .5,
-             Pw = Dw[Ew] + 1,
-             Uw = uw[Ew] + .5;
-           if (xw(ww, Pw, Uw, this.nearest) < 25) continue;
-           const jw = this.earSq(ww, Pw, Uw);
-           jw < ow && (ow = jw, pw = Ew)
-         }
-         const [Lw, Kw, tw] = this.secondCell, [ew, Qw, hw] = this.second;
- ... (19 more removed lines; see GitHub link above)
+       update(OO) {
+         this.state = {
+           ...this.state,
+           ...OO
+         };
+         try {
+           window.sessionStorage.setItem(LO, this.state.picked ? "1" : "0")
+         } catch {}
+         for (const DO of this.listeners) DO()
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L564` → after: `L556-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L556-L559) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L564)

```diff
-       return !0
+       const [OO, DO] = (0, TO.useState)(xO.getState);
+       return (0, TO.useEffect)((() => (DO(xO.getState()), xO.subscribe((() => {
+         DO(xO.getState())
+       })))), []), OO
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L567-L568` → after: `L563-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L563-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L563-L580) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L567-L568)

```diff
-     function xw(ww, Pw, Uw, Fw) {
-       return (ww - Fw[0]) ** 2 + (Pw - Fw[1]) ** 2 + (Uw - Fw[2]) ** 2
+     function wO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === OO) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (OO.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return pO;
+         case "noUsageLeft":
+           return OO.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(OO,DO){const MO=Math.ceil((OO-DO)/36e5);if(MO<=24)return MO<=1?"within the hour":`in ${MO} hours`;return`in ${fO(OO-DO)}`}(OO.resetsAt,DO)}.` : pO;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L572` → after: `L584-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L584-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L584-L589) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L572)

```diff
-       ww[0] = Pw[0], ww[1] = Pw[1], ww[2] = Pw[2]
+       var MO;
+       let {
+         canBuySuperRank: TO,
+         holdsSuperGems: SO
+       } = DO;
+       return (!1 !== TO || !0 === SO) && (null !== (MO = null === OO || void 0 === OO ? void 0 : OO.usagePointsPerGem) && void 0 !== MO ? MO : 0) > 0
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L575-L576` → after: `L592-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L592-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L592-L600) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L575-L576)

```diff
-     function vw(ww, Pw, Uw, Fw) {
-       ww[0] = Pw, ww[1] = Uw, ww[2] = Fw
+     function KO(OO, DO) {
+       return ZO(OO, DO) && ("noUsageLeft" === OO.availability || "guest" === OO.availability || "tooNew" === OO.availability)
+     }
+ 
+     function UO(OO, DO) {
+       return "ok" === OO.availability || KO(OO, {
+         ...DO,
+         holdsSuperGems: !1 !== DO.holdsSuperGems
+       }) || !1 !== DO.canBuySuperRank && CO(OO)
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L580-L581` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L604) · [Before (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L580-L581)

```diff
-       let [Pw, Uw] = ww;
-       return Pw + Math.random() * (Uw - Pw)
+       return KO(OO.status, OO) || !0 === OO.canBuySuperRank && CO(OO.status)
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L646-L647` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L607-L608) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L646-L647)

```diff
-     function PP(ww, Pw) {
-       return Math.ceil((Pw * ww.life[1] + 1) * ww.count)
+     function AO(OO) {
+       return sO(OO) ? null : wO(OO.status)
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L654-L655` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L611-L613) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L654-L655)

```diff
-     function jP(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       ww.xs[Pw] = Uw, ww.ys[Pw] = Fw, ww.zs[Pw] = Dw, ww.blockIds[Pw] = uw, ww.surfaceYs[Pw] = jw
+     function RO(OO) {
+       const DO = KO(OO.status, OO) ? null : wO(OO.status);
+       return null !== DO && void 0 !== DO ? DO : `Bloxd's better AI. ${OO.status?YO(OO.status):""}`.trim()
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L658-L665` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L616-L617) · [Before (L658-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L658-L665)

```diff
-     function pP() {
-       return {
-         xs: new Int32Array(Ow),
-         ys: new Int32Array(Ow),
-         zs: new Int32Array(Ow),
-         blockIds: new Uint16Array(Ow),
-         surfaceYs: new Float32Array(Ow)
-       }
+     function jO(OO) {
+       return null === OO.status || null === AO(OO) ? OO.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : OO.status.isSuper || "unavailable" === OO.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L667-L761` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L619-L621) · [Before (L667-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L667-L761)

```diff
-     class oP {
-       constructor(ww) {
-         let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ww, this.sounds = Pw, this.lava = new Uint8Array(65536), this.fluidColumn = (0, jw.r)(), this.embers = new pw.c(Jw, UP, Xw), this.pops = new pw.c(Vw, FP, Nw), this.popSmoke = new pw.c(rw, DP, bw), this.smoke = new pw.c(Iw, uP, wP), this.drips = new lw … [truncated]
-         for (const Uw of (0, jw.i)("lava")) this.lava[Uw] = 1;
-         this.eye = Pw ? new qw(ww, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(ww, Pw) {
-         this.frame++;
-         const Uw = ww.particlesEnabled();
- ... (79 more removed lines; see GitHub link above)
+ 
+     function eO(OO) {
+       return OO.picked && null === AO(OO)
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L764-L765` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L624-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L624-L634) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L764-L765)

```diff
-     function LP(ww, Pw, Uw, Fw, Dw) {
-       return Math.min(ww + Math.min(Pw / Uw, Fw) * Dw, 2)
+     function yO(OO) {
+       return OO.picked && sO(OO)
+     }
+ 
+     function iO(OO) {
+       const DO = OO.weeklyLeft < OO.minQuestionPoints ? 0 : OO.weeklyLeft;
+       return Math.round(DO + OO.bonusUsage)
+     }
+ 
+     function YO(OO) {
+       return `Usage left: ${iO(OO)}`
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L769-L784` → after: `L638-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L638-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L638-L658) · [Before (L769-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L769-L784)

```diff
-       let Uw;
-       const uw = new oP(ww, new Sw(ww, Pw));
-       return {
-         onCreate(ww) {
-           Uw = ww,
-             function() {
-               return "undefined" !== typeof window && (ww = (0, Dw.isMobile)(), Pw = (0, Fw.b)(), ww && null !== Pw && tP.has(Pw));
-               var ww, Pw
-             }() && uw.drawNoParticles()
-         },
-         onAfterRender(ww) {
-           uw.onAfterRender(Uw, ww)
-         },
-         onClose() {
-           uw.dispose(Uw)
-         }
+       return OO <= DO ? null : `Limit resets in ${(0,IO.c)(Math.ceil((OO-DO)/6e4))}`
+     }
+ 
+     function fO(OO) {
+       const DO = Math.max(1, Math.ceil(OO / SO.l));
+       return 1 === DO ? "1 day" : `${DO} days`
+     }
+     const NO = ["busy", "tooLong", "tooLarge"];
+ 
+     function lO(OO) {
+       return NO.includes(OO)
+     }
+ 
+     function dO(OO) {
+       switch (OO) {
+         case "busy":
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L787` → after: `L661-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L661-L665) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L787)

```diff
-     const tP = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
+ 
+     function qO(OO, DO) {
+       const MO = "unavailable" === OO ? wO(DO) : null;
+       return MO ? `${MO} Bot.xd is answering instead.` : "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L789` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L667) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L789)

```diff
-   66214: (ww, Pw, Uw) => {
+   55701: (OO, DO, MO) => {
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L791-L792` → after: `L669-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L669-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L669-L680) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L791-L792)

```diff
-       b: () => Fw,
-       c: () => uw
+       A: () => PO,
+       C: () => aO,
+       G: () => kO,
+       c: () => gO,
+       d: () => zO,
+       f: () => uO,
+       h: () => LO,
+       l: () => pO,
+       o: () => xO,
+       p: () => XO,
+       t: () => QO,
+       x: () => wO
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L794-L800` → after: `L682-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L682-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L682-L719) · [Before (L794-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L794-L800)

```diff
-     const Fw = 1 / .6,
-       Dw = {
-         kind: "smokePuff"
-       };
-     class uw {
-       constructor(ww, Pw, Uw) {
-         this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+     var TO = MO(55583),
+       SO = MO.n(TO);
+     const HO = 10,
+       IO = 7;
+ 
+     function uO(OO, DO) {
+       return SO().isCallExpression(OO) && SO().isPropertyAccessExpression(OO.expression) && "api" === OO.expression.expression.getText(DO)
+     }
+ 
+     function kO(OO) {
+       return (null !== OO && void 0 !== OO && OO.isUnion() ? OO.types : OO ? [OO] : []).filter((OO => OO.isStringLiteral())).map((OO => OO.value))
+     }
+ 
+     function aO(OO, DO) {
+       var MO;
+       const TO = OO.getPropertiesOfType(OO.getNonNullableType(DO)),
+ ... (22 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L802-L852` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L721-L727) · [Before (L802-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L802-L852)

```diff
-       emit(ww, Pw, Uw) {
-         var Fw;
-         let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (Uw === this.lastFrame) return !1;
-         if (this.lastFrame = Uw, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
-         return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
-       }
-       make(ww, Pw, Uw) {
-         if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
-         const uw = ww.createParticles(function(ww, Pw) {
-           var Uw;
-           const [
-             [uw, jw, pw],
-             [ow, Lw, Kw]
- ... (35 more removed lines; see GitHub link above)
+       if (TO.isStringLiteral()) return `"${TO.value}"`;
+       if (TO.isNumberLiteral()) return `${TO.value}`;
+       if (TO.flags & SO().TypeFlags.StringLike) return "text";
+       if (TO.flags & SO().TypeFlags.NumberLike) return "a number";
+       if (TO.flags & SO().TypeFlags.BooleanLike) return "true or false";
+       if (OO.isTupleType(TO)) {
+         return `[${OO.getTypeArguments(TO).map((DO=>gO(OO,DO,MO+1))).join(", ")}]`
```

#### 53. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L854-L855` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L729-L732) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L854-L855)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       if (OO.isArrayType(TO)) {
+         if (MO > 1) return "a list";
+         const DO = gO(OO, OO.getTypeArguments(TO)[0], MO + 1);
+         return `a list of ${DO.includes(" or ")?`(${DO})`:DO}`
```

#### 54. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L857` → after: `L734-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L734-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L734-L746) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L857)

```diff
-       dispose() {
+       if (TO.getCallSignatures().length > 0) return "a function";
+       const uO = OO.getPropertiesOfType(TO);
+       if (0 === uO.length || MO > 1) return "{ ... }";
+       return `{ ${uO.slice(0,HO).map((OO=>`${OO.name}${OO.flags&SO().SymbolFlags.Optional?"?":""}`)).join(", ")}${uO.length>HO?", ...":""} }`
+     }
+ 
+     function zO(OO, DO, MO) {
+       const TO = (DO, MO) => OO.isTypeAssignableTo(DO, MO) || zO(OO, DO, MO),
+         HO = DO => OO.getTypeArguments(DO)[0];
+       if ("string | number" === OO.typeToString(DO)) return !0;
+       if (DO.isUnion() && !(DO.flags & SO().TypeFlags.Boolean)) return DO.types.every((OO => TO(OO, MO)));
+       const IO = OO.getNonNullableType(MO);
+       return (IO.isUnion() ? IO.types : [IO]).some((MO => OO.isTupleType(MO) ? OO.isArrayType(DO) && OO.getTypeArguments(MO).every((OO => TO(HO(DO), OO))) : OO.isArrayType(MO) ? OO.isArrayType(DO) && TO(HO(DO), HO(MO)) : MO.flags & (SO().TypeFlags.Object | SO().TypeFlags.Intersec … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L859-L860` → after: `L748-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L748-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L748-L821) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L859-L860)

```diff
-         null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
-       }
+         if (OO.getTypeOfSymbol(DO).flags & SO().TypeFlags.Undefined) return !0;
+         const IO = MO.getProperty(DO.name),
+           uO = IO ? OO.getTypeOfSymbol(IO) : null === (HO = OO.getIndexInfoOfType(MO, SO().IndexKind.String)) || void 0 === HO ? void 0 : HO.type;
+         return void 0 !== uO && TO(OO.getTypeOfSymbol(DO), uO)
+       })) : MO.isNumberLiteral() && DO.flags === SO().TypeFlags.Number || MO.isStringLiteral() && DO.flags === SO().TypeFlags.String))
+     }
+ 
+     function EO(OO, DO) {
+       return SO().isTypeReferenceNode(OO) && SO().isIdentifier(OO.typeName) && DO.has(OO.typeName.text) || !!SO().forEachChild(OO, (OO => EO(OO, DO) || void 0))
+     }
+ 
+     function PO(OO, DO) {
+       const MO = new Set,
+         TO = HO => {
+           if (uO(HO, OO)) {
+             var IO, kO, aO;
+ ... (58 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L863` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L824) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L863)

```diff
-   7845: (ww, Pw, Uw) => {
+   55678: (OO, DO, MO) => {
```

#### 57. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L867` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L827) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L867)

```diff
-       h: () => uw,
+       e: () => QO,
```

#### 58. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L869` → after: `L829-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L829-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L829-L835) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L869)

```diff
-       m: () => jw
+       k: () => UO,
+       m: () => RO,
+       n: () => aO,
+       o: () => AO,
+       s: () => jO,
+       v: () => pO,
+       x: () => PO
```

#### 59. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L871-L889` → after: `L837-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L837-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L837-L859) · [Before (L871-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L871-L889)

```diff
-     const Fw = ["sine", "triangle", "square", "sawtooth"],
-       Dw = 55,
-       uw = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(55583),
+       SO = MO.n(TO),
+       HO = MO(55684),
+       IO = MO(55694),
+       uO = MO(55701);
+ 
+     function kO(OO, DO) {
+       const MO = [],
+         TO = HO => {
+           SO().isCallExpression(HO) && HO.expression.getText(OO) === DO && MO.push(HO), SO().forEachChild(HO, TO)
+         };
+       return TO(OO), MO
+     }
+ 
+     function aO(OO, DO, MO, TO) {
+       const HO = (0, IO.i)(OO).file,
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L891-L906` → after: `L861-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L861-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L861-L878) · [Before (L891-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L891-L906)

```diff
-         regular: {
-           waveform: "triangle",
-           pitchHz: 195,
-           glideSemitones: -.6,
-           durationMs: 70,
-           attackMs: 2,
-           releaseMs: 12,
-           lowpassHz: null,
-           volume: 1,
-           intonation: {
-             variationSemitones: 1.5,
-             declineSemitones: 2,
-             questionRiseSemitones: 4,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 52
+         aO = [],
+         QO = (OO, DO) => {
+           if (SO().isPropertyAssignment(OO) || SO().isShorthandPropertyAssignment(OO)) {
+             const {
+               name: HO
+             } = OO;
+             if ((SO().isIdentifier(HO) || SO().isStringLiteral(HO)) && HO.text === MO) {
+               const kO = OO.parent.properties.some((OO => (0, IO.l)(OO) === TO));
+               aO.push({
+                 edit: uO(HO, SO().isShorthandPropertyAssignment(OO) ? `${TO}: ${MO}` : TO),
+                 depth: DO,
+                 LL: kO
+               })
+             }
+           }
+           SO().isFunctionLike(OO) || SO().isCallExpression(OO) || SO().isNewExpression(OO) || SO().isTaggedTemplateExpression(OO) || SO().isPropertyAccessExpression(OO) || SO().isElementAccessExpression(OO) || SO().forEachChild(OO, (MO => {
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L908-L923` → after: `L880-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L880-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L880-L1188) · [Before (L908-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L908-L923)

```diff
-         dark: {
-           waveform: "sawtooth",
-           pitchHz: 80,
-           glideSemitones: -.6,
-           durationMs: 85,
-           attackMs: 6,
-           releaseMs: 16,
-           lowpassHz: 420,
-           volume: 1.05,
-           intonation: {
-             variationSemitones: 1,
-             declineSemitones: 3.5,
-             questionRiseSemitones: 2.5,
-             exclaimLiftSemitones: 1
-           },
-           syllableMs: 64
+         LO = kO(HO, DO);
+       for (const SO of LO)
+         for (const OO of SO.arguments) QO(OO, 0);
+       if (aO.length > 0) {
+         const DO = Math.min(...aO.map((OO => OO.depth)));
+         return (0, IO.b)(OO, aO.flatMap((OO => OO.depth !== DO || OO.LL ? [] : [OO.edit])))
+       }
+       const gO = LO.flatMap((OO => {
+         const DO = OO.arguments.find((OO => SO().isStringLiteral(OO) && OO.text === MO));
+         return DO ? [uO(DO, TO)] : []
+       }));
+       return (0, IO.b)(OO, gO)
+     }
+ 
+     function QO(OO, DO, MO) {
+       const TO = (0, IO.i)(OO).file,
+ ... (293 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L925-L938` → after: `L1190-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1190-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1190-L1198) · [Before (L925-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L925-L938)

```diff
-         "high-pitched": {
-           waveform: "triangle",
-           pitchHz: 300,
-           glideSemitones: -.8,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: null,
-           volume: .8,
-           intonation: {
-             variationSemitones: 2.2,
-             declineSemitones: 2,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3
+         children: [(0, EO.jsx)("input", {
+           className: "WorldCodeAiAddKeyInput",
+           "aria-label": "Name for this key",
+           value: HO,
+           maxLength: zO.e,
+           placeholder: MO,
+           autoFocus: !0,
+           onChange: OO => {
+             IO(OO.target.value)
```

#### 63. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L940-L955` → after: `L1200-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1200-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1200-L1211) · [Before (L940-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L940-L955)

```diff
-           syllableMs: 44
-         },
-         gruff: {
-           waveform: "sawtooth",
-           pitchHz: 105,
-           glideSemitones: -.8,
-           durationMs: 75,
-           attackMs: 4,
-           releaseMs: 14,
-           lowpassHz: 900,
-           volume: .85,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 3,
-             questionRiseSemitones: 3,
-             exclaimLiftSemitones: 2
+           onKeyDown: OO => {
+             OO.stopPropagation(), "Escape" === OO.key && (OO.preventDefault(), SO(null))
+           }
+         }), (0, EO.jsx)("button", {
+           type: "submit",
+           className: "WorldCodeAiLinkButton",
+           children: "Save"
+         }), (0, EO.jsx)("button", {
+           type: "button",
+           className: "WorldCodeAiKeyLearnMore",
+           onClick: () => {
+             SO(null)
```

#### 64. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L957` → after: `L1213-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1213-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1213-L1283) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L957)

```diff
-           syllableMs: 58
+           children: "Cancel"
+         })]
+       })
+     }
+ 
+     function ZO(OO) {
+       let {
+         savedKey: DO,
+         isInUse: MO,
+         onRename: TO,
+         onEdit: SO
+       } = OO;
+       const HO = (0, zO.h)(DO),
+         IO = (0, gO.h)(DO.provider, DO.baseUrl, !0),
+         uO = (0, gO.l)(DO.key, DO.provider);
+       return (0, EO.jsxs)("span", {
+ ... (55 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L959-L972` → after: `L1285-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1285-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1285-L1294) · [Before (L959-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L959-L972)

```diff
-         lively: {
-           waveform: "square",
-           pitchHz: 230,
-           glideSemitones: .6,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: 2400,
-           volume: .5,
-           intonation: {
-             variationSemitones: 2.6,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3.5
+         children: [(0, EO.jsx)("input", {
+           type: "radio",
+           name: gO,
+           "aria-label": uO,
+           "aria-describedby": kO ? pO : void 0,
+           checked: LO,
+           disabled: wO,
+           onChange: zO,
+           onClick: () => {
+             XO.current && (null === PO || void 0 === PO || PO()), XO.current = !1
```

#### 66. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L974` → after: `L1296-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1296-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1296-L1360) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L974)

```diff
-           syllableMs: 44
+           onKeyDown: OO => {
+             "Enter" === OO.key && (null === PO || void 0 === PO || PO())
+           }
+         }), (0, EO.jsx)("span", {
+           className: "WorldCodeAiModelName",
+           children: uO
+         }), kO && (0, EO.jsxs)("span", {
+           id: pO,
+           className: "WorldCodeAiModelHint",
+           children: [kO, aO]
+         })]
+       })
+     }
+ 
+     function UO(OO) {
+       let {
+ ... (49 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L976-L989` → after: `L1362-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1362-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1362-L1394) · [Before (L976-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L976-L989)

```diff
-         posh: {
-           waveform: "triangle",
-           pitchHz: 175,
-           glideSemitones: 1.2,
-           durationMs: 90,
-           attackMs: 6,
-           releaseMs: 20,
-           lowpassHz: 2e3,
-           volume: 1,
-           intonation: {
-             variationSemitones: 2,
-             declineSemitones: 4,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 2.5
+         FO = `${DO}-model`,
+         tO = function(OO, DO, TO) {
+           var SO;
+           let HO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+           return (0, EO.jsx)(KO, {
+             name: OO,
+             hint: DO,
+             choice: TO,
+             selected: jO(TO) && !(null === TO && iO.picked && null === WO),
+             radioName: FO,
+             onSelect: () => {
+               eO(TO), IO.U.unpick()
+             },
+             onChosen: MO,
+             disabledWhy: HO
+           }, null !== (SO = null === TO || void 0 === TO ? void 0 : TO.modelId) && void 0 !== SO ? SO : "botxd")
+ ... (17 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L991-L1006` → after: `L1396-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1396-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1396-L1559) · [Before (L991-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L991-L1006)

```diff
-           syllableMs: 60
-         },
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
+           onChosen: () => {
+             RO(iO.status).then((OO => {
+               OO && (null === MO || void 0 === MO || MO())
+             }))
+           },
+           disabledWhy: WO
+         }), AO.map((OO => {
+           var DO, MO, TO, IO, uO;
+           const kO = (0, zO.h)(OO),
+             QO = AO.length >= XO && !BO(OO) && !rO.has(OO.id) && !cO.has(OO.id),
+             PO = QO ? null !== (DO = OO.models.find((DO => DO.id === OO.usedModelId))) && void 0 !== DO ? DO : (0, LO.d)(OO.models) : void 0,
+             pO = null !== (MO = null === (TO = qO[OO.id]) || void 0 === TO ? void 0 : TO.trim().toLowerCase()) && void 0 !== MO ? MO : "",
+             KO = PO ? [PO] : "" === pO ? OO.models : OO.models.filter((DO => DO.name.toLowerCase().includes(pO) || jO({
+               keyId: OO.id,
+               modelId: DO.id
+             })));
+ ... (148 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1008` → after: `L1561-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1561-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1561-L1657) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L1008)

```diff
-           syllableMs: 62
+           children: [(0, IO.jsx)("span", {
+             className: "WorldCodeAiLogChevron",
+             "aria-hidden": "true",
+             children: PO ? "\u25be" : "\u25b8"
+           }), !xO && DO, xO && (0, IO.jsx)("span", {
+             className: "WorldCodeAiLogSummary",
+             children: `${DO}: ${MO}`
+           })]
+         }), PO && (0, IO.jsx)("div", {
+           className: "WorldCodeAiLogBody",
+           children: SO
+         })]
+       })
+     }
+     var kO = MO(55793),
+       aO = MO(42244),
+ ... (81 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1010` → after: `L1659-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1659-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1659-L1712) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L1010)

```diff
-       };
+         case "view_chunk":
+           return SO(await DO.viewChunk((0, UO.h)(OO.args.position)));
+         case "view_game_state":
+           return SO(await DO.viewGameState());
+         case "get_docs":
+           return SO(function(OO, DO, MO) {
+             if (void 0 === OO) {
+               const OO = (0, CO.e)(KO.n, jO(null !== DO && void 0 !== DO ? DO : RO));
+               return void 0 === OO ? `There is no list called ${DO}: ask for ${KO.m}.` : MO.index(OO)
+             }
+             const TO = MO.section(OO);
+             if (TO) return TO.text;
+             const SO = MO.find(OO, "", 3).map((OO => OO.name)).join(", ");
+             return `Nothing is called ${OO}.${""===SO?"":` The closest names are: ${SO}.`}`
+           }(OO.args.name, OO.args.list, DO.docs));
+         case "fetch_url":
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1013` → after: `L1715-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1715-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1715-L1720) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L1013)

```diff
-       return "string" !== typeof ww ? ww : Object.hasOwn(uw, ww) ? uw[ww] : null
+       var DO;
+       return "system" === (null === (DO = OO[0]) || void 0 === DO ? void 0 : DO.role) ? function(OO) {
+         let DO = 2166136261;
+         for (let MO = 0; MO < OO.length; MO++) DO ^= OO.charCodeAt(MO), DO = Math.imul(DO, 16777619);
+         return (DO >>> 0).toString(16).padStart(8, "0")
+       }(OO[0].content.split("\n\n## ")[0]) : ""
```

#### 72. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1016-L1017` → after: `L1723-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1723-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1723-L1740) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L1016-L1017)

```diff
-     function pw(ww, Pw, Uw) {
-       return Math.min(Uw, Math.max(Pw, ww))
+     function FO(OO, DO, MO, TO) {
+       var SO;
+       const HO = (IO = DO.input, JSON.stringify({
+         ...IO,
+         prefabs: void 0
+       }));
+       var IO;
+       return HO.length > dO ? null : {
+         sentAt: Date.now(),
+         chatId: OO,
+         responder: DO.responder,
+         promptVersion: DO.promptVersion,
+         clientVersion: String(JO.b),
+         request: HO,
+         responses: MO.map(tO),
+         safetyCheck: TO,
+ ... (2 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L1027-L1041` → after: `L1745-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1745-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/131.js#L1745-L1855) · [Before (L1027-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/131.js#L1027-L1041)

```diff
-         waveform: Fw.includes(ww.waveform) ? ww.waveform : "sine",
-         pitchHz: pw(ww.pitchHz, 20, 4e3),
-         glideSemitones: pw(ww.glideSemitones, -24, 24),
-         durationMs: Pw,
-         attackMs: Uw,
-         releaseMs: pw(ww.releaseMs, 0, Pw - Uw),
-         lowpassHz: null === ww.lowpassHz ? null : pw(ww.lowpassHz, 20, 2e4),
-         volume: pw(ww.volume, 0, 2),
-         intonation: {
-           variationSemitones: pw(Dw.variationSemitones, 0, 6),
-           declineSemitones: pw(Dw.declineSemitones, 0, 12),
-           questionRiseSemitones: pw(Dw.questionRiseSemitones, 0, 12),
-           exclaimLiftSemitones: pw(Dw.exclaimLiftSemitones, 0, 12)
-         },
-         syllableMs: pw(ww.syllableMs, 25, 200)
+         model: OO.model,
+         text: cO(OO.text, qO)
+       }
+     }
+     class oO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
+         this.xL = OO, this.chatId = (0, BO.c)(12), this.open = new Map
+       }
+       requestStarted(OO, DO) {
+         const MO = this.open.get(OO);
+         MO && (clearTimeout(MO.timer), DO || (this.open.delete(OO), this.send(MO.xL)))
+       }
+       answered(OO, DO, MO) {
+         if ("" === MO.text.trim()) return;
+         const TO = this.open.get(OO);
+ ... (95 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132];
+ export const ids = [132, 302, 321];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L4-L13)

```diff
-   7858: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       Howl: () => Dw.Howl,
-       Howler: () => Dw.Howler,
-       howlerOutput: () => ow,
-       howlerResumed: () => lw,
-       musicOutput: () => sw,
-       readyAudioContext: () => Hw,
-       resumeHowler: () => Aw,
-       whenAudioOutput: () => Zw
+   41360: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO,
+       f: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L15-L19` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L9-L11) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L15-L19)

```diff
-     var Fw, Dw = Uw(7863),
-       uw = Uw(6345),
-       jw = Uw(7206);
-     const pw = Dw.Howler,
-       ow = pw;
+     var TO = MO(6207);
+     let SO = null,
+       HO = null;
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L23-L32` → after: `L36-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L36-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L36-L142) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L23-L32)

```diff
-       if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
-       const Uw = navigator.audioSession;
-       let Fw;
-       "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
-       try {
-         Fw = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+       return null !== (DO = null === (MO = SO) || void 0 === MO ? void 0 : MO.has(OO)) && void 0 !== DO && DO
+     }
+   },
+   41268: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => KO,
+       h: () => jO,
+       l: () => eO,
+       m: () => yO
+     });
+     var TO = MO(41275),
+       SO = MO(10445),
+       HO = MO(10535),
+       IO = MO(41281),
+       uO = MO(41289),
+       kO = MO(41298),
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L37-L50` → after: `L145-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L145-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L145-L161) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L37-L50)

```diff
-     pw._mobileUnloaded = !0;
-     const Kw = pw.volume.bind(Dw.Howler);
-     pw.volume = function() {
-       return Lw(), Kw(...arguments)
-     };
-     const tw = pw.mute.bind(Dw.Howler);
-     pw.mute = ww => (Lw(), tw(ww));
-     const ew = Dw.Howl.prototype,
-       Qw = ew.init;
-     ew.init = function(ww) {
-       return Lw(), Qw.call(this, ww)
-     };
-     let hw = [];
-     const Ew = pw._setup;
+     const kO = new Map([
+       ["trophy", uO(TO.f)]
+     ]);
+ 
+     function aO(OO) {
+       var DO;
+       return null !== (DO = kO.get(OO)) && void 0 !== DO ? DO : null
+     }
+     const QO = new Set(SO.b.filter((OO => OO !== HO.f)));
+ 
+     function LO(OO, DO) {
+       return QO.has(OO) && !DO(OO)
+     }
+ 
+     function gO() {
+       return void 0 !== (0, IO.i)("brands") && void 0 !== (0, IO.i)("solid")
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L53` → after: `L164-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L164-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L164-L209) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L53)

```diff
-       pw.ctx && pw.masterGain ? ww() : hw.push(ww)
+       const DO = (0, IO.g)(OO, (0, IO.m)(OO));
+       return DO ? uO(DO) : null
+     }
+   },
+   41321: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => QO,
+       i: () => kO,
+       k: () => uO,
+       o: () => aO
+     });
+     var TO = MO(2612);
+     let SO = null,
+       HO = 0;
+     const IO = new Set;
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L57-L66` → after: `L213-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L213-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L213-L364) · [Before (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L57-L66)

```diff
-       for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
-         const ww = new Audio;
-         ww._unlocked = !0, pw._releaseHtml5Audio(ww)
-       }
-       for (const Pw of pw._howls)
-         if (!Pw._webAudio)
-           for (const Uw of Pw._getSoundIds()) {
-             var ww;
-             const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
-             Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
+       return HO ??= Promise.all([IO(), (0, TO.f)()]).then((OO => {
+         let [DO] = OO;
+         return DO
+       }), (OO => {
+         throw HO = null, OO
+       })), HO
+     }
+   },
+   41266: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => AO
+     });
+     var TO = MO(7769),
+       SO = MO(1552),
+       HO = MO(654),
+       IO = MO(2783),
+ ... (136 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L69-L76` → after: `L431-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L431-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L431-L495) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L69-L76)

```diff
-     pw._setup = function() {
-       if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
-         const Pw = hw;
-         hw = [];
-         for (const Uw of Pw) try {
-           Uw()
-         } catch (ww) {
-           console.error("Audio output waiter failed", ww)
+   },
+   41241: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => kO,
+       h: () => ZO,
+       k: () => xO,
+       l: () => sO,
+       n: () => UO,
+       q: () => KO,
+       s: () => gO,
+       u: () => EO
+     });
+     var TO = MO(654),
+       SO = MO(383),
+       HO = MO(2777),
+       IO = MO(2771),
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L79-L87` → after: `L556-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L556-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L556-L622) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L79-L87)

```diff
-     }, (0, jw.k)() && (pw._unlockAudio = () => {
-       const ww = pw.ctx;
-       if (pw._audioUnlocked || !ww) return;
-       pw.autoUnlock = !1;
-       const Pw = ww.createBuffer(1, 1, 22050);
-       pw._scratchBuffer = Pw;
-       const Uw = new AbortController;
-       let Fw = "afterPaint";
-       const Dw = () => {
+       return IO
+     }
+ 
+     function XO(OO) {
+       return void 0 !== OO && "rank" !== OO.kind
+     }
+ 
+     function pO(OO, DO) {
+       const MO = XO(OO),
+         TO = XO(DO);
+       return void 0 === OO && !TO || !MO && void 0 === DO ? 0 : MO !== TO ? .5 * kO.HORIZONTAL_PADDING : 0
+     }
+ 
+     function wO(OO) {
+       return "bar" === OO.kind ? OO.height : "rank" === OO.kind ? kO.DEFAULT_FONT_SIZE : OO.size
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L89-L115` → after: `L624-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L624-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L624-L718) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L89-L115)

```diff
-           if (pw._audioUnlocked) return;
-           null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
-           const Dw = ww.createBufferSource();
-           Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
-             Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
-             for (const ww of pw._howls) ww._emit("unlock")
-           }
-         },
-         ow = () => {
-           gw(), Dw()
-         },
-         Lw = Pw => {
-           if (gw(), "inTap" === Fw) {
-             if ("running" === ww.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Dw()
-           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
- ... (11 more removed lines; see GitHub link above)
+           if (MO) AO(MO, DO, TO, OO.size, null !== (pO = OO.colour) && void 0 !== pO ? pO : "white", SO, LO);
+           return OO.size
+         }
+         const IO = gO.iconImage(OO.icon);
+         return IO && zO.push({
+           image: IO,
+           x: DO,
+           y: TO,
+           size: OO.size,
+           opacity: SO
+         }), OO.size
+       }
+       if ("bar" === OO.kind) return (0, HO.o)(LO, OO.bar, {
+         x: DO,
+         y: MO + (SO - OO.height) / 2,
+         width: OO.width,
+ ... (79 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L117-L118` → after: `L720-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L720-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L720-L735) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L117-L118)

```diff
-     let Ww = 0;
-     const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);
+     var TO = MO(7769),
+       SO = MO(9569),
+       HO = MO(38979),
+       IO = MO(6199),
+       uO = MO(6191),
+       kO = MO(1853),
+       aO = MO(41232),
+       QO = MO(96),
+       LO = MO(1548),
+       gO = MO(41268),
+       zO = MO(41321),
+       EO = MO(390),
+       PO = MO(41329);
+     const xO = "Jetbrains Mono",
+       XO = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
+       pO = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L120-L147` → after: `L737-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L737-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L737-L741) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L120-L147)

```diff
-     function sw() {
-       Hw();
-       const {
-         ctx: ww,
-         masterGain: Pw
-       } = pw;
-       return ww && Pw ? {
-         ctx: ww,
-         destination: Pw,
-         holdAwake: ww => {
-           var Pw, Uw;
-           (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
-         },
-         sleep: () => {
-           var Pw;
-           if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function wO(OO) {
+       return OO.split(",").map((OO => {
+         const [DO, MO = DO] = OO.slice(2).split("-");
+         return [parseInt(DO, 16), parseInt(MO, 16)]
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L151` → after: `L797-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L797-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L797-L804) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L151)

```diff
-       pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
+       return FO
+     }
+     const vO = new Set;
+ 
+     function VO(OO) {
+       return vO.add(OO), () => {
+         vO.delete(OO)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L155-L158` → after: `L808-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L808-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L808-L847) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L155-L158)

```diff
-       const ww = pw.ctx;
-       if (ww && "running" !== ww.state) {
-         if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
-         aw(), ww.resume().then(dw, (() => {}))
+       FO++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (sO.clear(), AO.clear(), RO = !1, tO = "all") : "none" === tO && (tO = "notBoards");
+       for (const OO of vO) OO()
+     }(0, gO.m)((() => {
+       bO(!1)
+     })), (0, kO.u)((() => {
+       (function() {
+         const OO = hO;
+         return hO = !1, OO
+       })() && bO(!1)
+     }));
+     const GO = new class {
+       constructor(OO) {
+         this.loaded = OO, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+       }
+       load() {
+         if (null === this.latin) {
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L163` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L930) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L163)

```diff
-       "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
+       (0, jO.f)().catch((() => {}))
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L167-L170` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L1000) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L167-L170)

```diff
-       var ww;
-       pw.state = "running";
-       for (const Pw of pw._howls) Pw._emit("resume");
-       null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
+       return MO(41336)
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L174-L175` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L1004) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L174-L175)

```diff
-       var ww;
-       (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
+       return MO(41342)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L177-L179` → after: `L1006-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1006-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/132.js#L1006-L1152) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/132.js#L177-L179)

```diff
-     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
-       console.error("Button click sound failed to load", ww)
-     }))
+ 
+     function HO(OO) {
+       return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
+     }
+     MO.d(DO, {
+       b: () => HO,
+       c: () => TO,
+       d: () => SO
+     })
+   },
+   9569: (OO, DO, MO) => {
+     function TO(OO) {
+       let DO = HO[OO];
+       const MO = OO.split(" ");
+       if (MO.splice(MO.length - 2, 2), MO.length > 0) {
+         const OO = MO.join(" "),
+ ... (131 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [132, 133, 252];
+ export const ids = [133];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L4-L13)

```diff
-   7858: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       Howl: () => Dw.Howl,
-       Howler: () => Dw.Howler,
-       howlerOutput: () => ow,
-       howlerResumed: () => lw,
-       musicOutput: () => sw,
-       readyAudioContext: () => Hw,
-       resumeHowler: () => Aw,
-       whenAudioOutput: () => Zw
+   7782: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => fO,
+       f: () => WO
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var Fw, Dw = Uw(7863),
-       uw = Uw(6345),
-       jw = Uw(7206);
-     const pw = Dw.Howler,
-       ow = pw;
+     var TO = MO(7786),
+       SO = MO(383);
+     const HO = 120,
+       IO = 260,
+       uO = 1.15,
+       kO = 1.2,
+       aO = 2,
+       QO = 1.08,
+       LO = .8,
+       gO = .95,
+       zO = 8,
+       EO = "[\"')\\]\u300d\u300f\uff09]*",
+       PO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${EO}$`),
+       xO = new RegExp(`[?\uff1f]${EO}$`),
+       XO = new RegExp(`[!\uff01]${EO}$`),
+       pO = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L50` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L30-L34) · [Before (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L21-L50)

```diff
-     function Lw() {
-       var ww, Pw;
-       if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
-       const Uw = navigator.audioSession;
-       let Fw;
-       "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
-       try {
-         Fw = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Dw = Fw.createGain();
-       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
-     }
- ... (14 more removed lines; see GitHub link above)
+     function UO(OO) {
+       let DO = 2166136261;
+       for (let MO = 0; MO < OO.length; MO++) DO ^= OO.charCodeAt(MO), DO = Math.imul(DO, 16777619);
+       return (DO >>> 0) / 4294967295 * 2 - 1
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L37-L50) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L53)

```diff
-       pw.ctx && pw.masterGain ? ww() : hw.push(ww)
+       var DO;
+       if (CO.test(OO)) return 1;
+       const MO = OO.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         TO = MO.replace(/[^0-9]/g, "");
+       if (TO.length > 0 && !/\p{L}/u.test(MO)) return Math.min(TO.length, 4);
+       const SO = null !== (DO = MO.match(KO)) && void 0 !== DO ? DO : [];
+       if (0 === SO.length) {
+         var HO, IO;
+         const OO = null !== (HO = null === (IO = MO.match(/\p{L}/gu)) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0;
+         return 0 === OO ? 0 : Math.min(Math.max(1, Math.round(OO / 2.5)), zO)
+       }
+       const uO = MO.replace(/[^\p{L}]/gu, ""),
+         kO = SO.length > 1 && "e" === SO.at(-1) && uO.endsWith("e") && !uO.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(OO.replace(/[^\p{L}]/gu, ""));
+       return Math.min(SO.length - (kO ? 1 : 0), zO)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L56-L67` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L53-L54) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L56-L67)

```diff
-     function gw() {
-       for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
-         const ww = new Audio;
-         ww._unlocked = !0, pw._releaseHtml5Audio(ww)
-       }
-       for (const Pw of pw._howls)
-         if (!Pw._webAudio)
-           for (const Uw of Pw._getSoundIds()) {
-             var ww;
-             const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
-             Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
-           }
+     function AO(OO) {
+       return OO.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L69-L71` → after: `L56-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L56-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L56-L106) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L69-L71)

```diff
-     pw._setup = function() {
-       if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
-         const Pw = hw;
+ 
+     function RO(OO) {
+       const DO = OO.replace(/[^\p{L}]/gu, "");
+       return DO.length >= 2 && DO === DO.toUpperCase() && DO !== DO.toLowerCase()
+     }
+ 
+     function jO(OO, DO) {
+       var MO;
+       const zO = DO && (0, TO.i)(DO),
+         EO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.syllableMs) && void 0 !== MO ? MO : TO.d,
+         wO = function(OO) {
+           const DO = [];
+           for (const TO of (0, SO.zc)(OO))
+             if ("string" === typeof TO)
+               for (const OO of TO.split(/(\s+)/)) {
+                 if ("" === OO) continue;
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L73-L76` → after: `L108-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L108-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L108-L141) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L73-L76)

```diff
-         for (const Uw of Pw) try {
-           Uw()
-         } catch (ww) {
-           console.error("Audio output waiter failed", ww)
+       let jO = [];
+       for (const TO of wO) "space" !== TO.kind && (jO.push(TO), PO.test(TO.text) && (KO.push(jO), jO = []));
+       KO.push(jO);
+       const eO = [];
+       let yO = 0;
+       for (const TO of KO) {
+         var iO, YO;
+         const OO = null !== (iO = null === (YO = TO.at(-1)) || void 0 === YO ? void 0 : YO.text) && void 0 !== iO ? iO : "",
+           DO = xO.test(OO),
+           MO = XO.test(OO),
+           SO = TO.map((OO => "word" === OO.kind ? sO(OO.text) : 1)),
+           wO = SO.findLastIndex((OO => OO > 0));
+         for (const [xO, XO] of TO.entries()) {
+           const OO = "word" === XO.kind,
+             TO = SO[xO];
+           XO.delayMs = yO;
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L79-L115` → after: `L144-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L144-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L144-L188) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L79-L115)

```diff
-     }, (0, jw.k)() && (pw._unlockAudio = () => {
-       const ww = pw.ctx;
-       if (pw._audioUnlocked || !ww) return;
-       pw.autoUnlock = !1;
-       const Pw = ww.createBuffer(1, 1, 22050);
-       pw._scratchBuffer = Pw;
-       const Uw = new AbortController;
-       let Fw = "afterPaint";
-       const Dw = () => {
-           var Fw;
-           if (pw._audioUnlocked) return;
-           null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
-           const Dw = ww.createBufferSource();
-           Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
-             Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
-             for (const ww of pw._howls) ww._emit("unlock")
- ... (21 more removed lines; see GitHub link above)
+       return {
+         pieces: wO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
+           kind: "icon",
+           icon: OO.text,
+           delayMs: OO.delayMs
+         } : {
+           kind: "word",
+           text: OO.text,
+           delayMs: OO.delayMs
+         })),
+         blips: eO
+       }
+     }
+     var eO = MO(1489),
+       yO = MO(1540),
+       iO = MO(2605);
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L190-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L190-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L190-L265) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let Ww = 0;
-     const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);
+     var TO = MO(901),
+       SO = MO(96),
+       HO = MO(3911),
+       IO = MO(45415),
+       uO = MO(66430),
+       kO = MO(46434);
+     class aO {
+       constructor() {
+         this.bounds = new Int32Array(6 * kO.j), this.next = new Float64Array(4 * kO.j), this.sent = new Float64Array(4 * kO.j), this.uB = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       AL(OO, DO, MO, TO, SO) {
+         this.midX = OO + TO / 2, this.midY = DO + SO / 2, this.midZ = MO + TO / 2;
+         const HO = this.bounds;
+         for (let IO = 0; IO < HO.length; IO += 6) HO[IO] = HO[IO + 1] = HO[IO + 2] = 2147483647, HO[IO + 3] = HO[IO + 4] = HO[IO + 5] = -2147483648
+       }
+       add(OO, DO, MO, TO) {
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L147` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L267-L268) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L120-L147)

```diff
-     function sw() {
-       Hw();
-       const {
-         ctx: ww,
-         masterGain: Pw
-       } = pw;
-       return ww && Pw ? {
-         ctx: ww,
-         destination: Pw,
-         holdAwake: ww => {
-           var Pw, Uw;
-           (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
-         },
-         sleep: () => {
-           var Pw;
-           if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function XO(OO) {
+       return Math.sqrt(2 * (OO / 4 - EO) / 24)
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L150-L151` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L271-L273) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L150-L151)

```diff
-     function aw() {
-       pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
+     function pO(OO) {
+       const DO = QO.j[OO];
+       return 0 !== OO && !DO.model && !DO.bL && !DO.transTex
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L155-L158` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L291-L295) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L155-L158)

```diff
-       const ww = pw.ctx;
-       if (ww && "running" !== ww.state) {
-         if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
-         aw(), ww.resume().then(dw, (() => {}))
+       return {
+         xs: new Int32Array(gO),
+         ys: new Int32Array(gO),
+         zs: new Int32Array(gO),
+         ceilings: new Uint16Array(gO)
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L163` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L564) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L163)

```diff
-       "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
+       return !0
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L567-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L567-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L567-L655) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function dw() {
-       var ww;
-       pw.state = "running";
-       for (const Pw of pw._howls) Pw._emit("resume");
-       null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
+     function dO(OO, DO, MO, TO) {
+       return (OO - TO[0]) ** 2 + (DO - TO[1]) ** 2 + (MO - TO[2]) ** 2
+     }
+ 
+     function qO(OO, DO) {
+       OO[0] = DO[0], OO[1] = DO[1], OO[2] = DO[2]
+     }
+ 
+     function hO(OO, DO, MO, TO) {
+       OO[0] = DO, OO[1] = MO, OO[2] = TO
+     }
+ 
+     function rO(OO) {
+       let [DO, MO] = OO;
+       return DO + Math.random() * (MO - DO)
+     }
+ ... (73 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L174-L175` → after: `L659-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L659-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L659-L785) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L174-L175)

```diff
-       var ww;
-       (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
+       return {
+         xs: new Int32Array(BO),
+         ys: new Int32Array(BO),
+         zs: new Int32Array(BO),
+         blockIds: new Uint16Array(BO),
+         surfaceYs: new Float32Array(BO)
+       }
+     }
+     class uD {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = OO, this.sounds = DO, this.lava = new Uint8Array(65536), this.fluidColumn = (0, IO.o)(), this.embers = new uO.d(FO, DD, VO), this.pops = new uO.d(tO, MD, bO), this.popSmoke = new uO.d(oO, TD, GO), this.smoke = new uO.d(vO, SD, nO), this.drips = new UO … [truncated]
+         for (const MO of (0, IO.h)("lava")) this.lava[MO] = 1;
+         this.eye = DO ? new RO(OO, this.lava) : null
+       }
+       get sourceCount() {
+ ... (111 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L177-L179` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L787) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L177-L179)

```diff
-     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
-       console.error("Button click sound failed to load", ww)
-     }))
+     const QD = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L181-L194` → after: `L789-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L789-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/133.js#L789-L1043) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/133.js#L181-L194)

```diff
-   12765: (ww, Pw, Uw) => {
-     Uw.r(Pw);
-     var Fw = Uw(7858),
-       Dw = Uw(12773),
-       uw = Uw(12782),
-       jw = Uw(2285);
-     let pw = null;
-     (0, jw.b)((ww => {
-       pw ??= new Fw.Howl({
-         src: [...(0, uw.r)("uiClick").src]
-       });
-       const Pw = pw.play(Dw.c);
-       (0, Dw.g)(pw, .5 * ww, Pw)
-     }))
+   66430: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO,
+       d: () => HO
+     });
+     const TO = 1 / .6,
+       SO = {
+         kind: "smokePuff"
+       };
+     class HO {
+       constructor(OO, DO, MO) {
+         this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(OO, DO, MO) {
+         var TO;
+         let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+ ... (239 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [132, 134];
+ export const ids = [134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L4-L77)

```diff
-   38075: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       countDecodesAs: () => tw,
-       decodedAudio: () => ew
-     });
-     var Fw = Uw(5956),
-       Dw = Uw(7858);
-     const uw = Dw.Howler,
-       jw = new Map;
-     let pw = 0;
-     const ow = {
-         song: 0,
-         sound: 0
-       },
-       Lw = new WeakMap,
-       Kw = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7799: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L88-L90)

```diff
-     var Fw, Dw = Uw(7863),
-       uw = Uw(6345),
-       jw = Uw(7206);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L96)

```diff
-       if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L108)

```diff
-       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L152)

```diff
-     }, (0, jw.k)() && (pw._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L177)

```diff
-           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L185)

```diff
-       for (const uw of jw.b) document.addEventListener(uw, Lw, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/134.js#L177) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/134.js#L250)

```diff
-     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [132, 134, 135];
+ export const ids = [134, 135, 261];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L4-L90)

```diff
-   38075: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       countDecodesAs: () => tw,
-       decodedAudio: () => ew
-     });
-     var Fw = Uw(5956),
-       Dw = Uw(7858);
-     const uw = Dw.Howler,
-       jw = new Map;
-     let pw = 0;
-     const ow = {
-         song: 0,
-         sound: 0
-       },
-       Lw = new WeakMap,
-       Kw = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   7799: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L101-L103` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L15-L17) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L101-L103)

```diff
-     var Fw, Dw = Uw(7863),
-       uw = Uw(6345),
-       jw = Uw(7206);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L109` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L23) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L109)

```diff
-       if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L121` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L35) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L121)

```diff
-       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L165` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L79) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L165)

```diff
-     }, (0, jw.k)() && (pw._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L190` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L104) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L190)

```diff
-           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L198` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L112) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L198)

```diff
-       for (const uw of jw.b) document.addEventListener(uw, Lw, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L263` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L177) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L263)

```diff
-     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L267-L303` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L181-L186) · [Before (L267-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L267-L303)

```diff
-   38096: (ww, Pw, Uw) => {
-     function Fw(ww, Pw) {
-       let {
-         afterJoin: Uw,
-         joining: Fw,
-         idle: Dw,
-         fetchFile: uw,
-         bP: jw = () => !1
-       } = Pw;
-       const pw = Pw => {
-         Pw >= ww.length || jw() || Uw((() => {
-           Dw((() => {
-             jw() || (Fw() ? pw(Pw) : uw(ww[Pw]).catch((() => {})).finally((() => {
-               pw(Pw + 1)
-             })))
-           }))
- ... (21 more removed lines; see GitHub link above)
+   13250: (OO, DO, MO) => {
+     MO.r(DO);
+     var TO = MO(7799),
+       SO = MO(13258),
+       HO = MO(13260),
+       IO = MO(2229);
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L305-L602` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/135.js#L188-L193) · [Before (L305-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/135.js#L305-L602)

```diff
- 
-     function uw(ww) {
-       return Dw = ww, () => {
-         Dw === ww && (Dw = null)
-       }
-     }
- 
-     function jw() {
-       return null !== Dw
-     }
- 
-     function pw(ww, Pw, Uw, uw) {
-       const jw = function(ww, Pw) {
-         return "randomCannon" === ww || "randomFirecracker" === ww ? "explosion" : ww.startsWith("gun") ? /_shot_|^headshot/.test(Pw) ? "combat" : null : ww.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Pw) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(ww, Pw);
-       if (null === jw || !Dw) return;
- ... (282 more removed lines; see GitHub link above)
+     (0, IO.b)((OO => {
+       uO ??= new TO.Howl({
+         src: [...(0, HO.x)("uiClick").src]
+       });
+       const DO = uO.play(SO.e);
+       (0, SO.h)(uO, .5 * OO, DO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [132, 136];
+ export const ids = [134, 136];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   41718: (ww, Pw, Uw) => {
+   38528: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L6)

```diff
-       recoverAudio: () => pw
+       countDecodesAs: () => LO,
+       decodedAudio: () => gO
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L8-L11` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L9-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L8-L11)

```diff
-     var Fw = Uw(6345),
-       Dw = Uw(7858),
-       uw = Uw(7206);
-     let jw = null;
+     var TO = MO(5914),
+       SO = MO(7799);
+     const HO = SO.Howler,
+       IO = new Map;
+     let uO = 0;
+     const kO = {
+         song: 0,
+         sound: 0
+       },
+       aO = new WeakMap,
+       QO = new WeakSet;
+ 
+     function LO(OO, DO) {
+       return aO.set(OO, DO), OO
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L14-L31` → after: `L34-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L34-L74) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L14-L31)

```diff
-       var Pw;
-       const Uw = Dw.howlerOutput.ctx;
-       if (!Uw) return;
-       if (null === (Pw = jw) || void 0 === Pw || Pw.abort(), jw = null, "hidden" !== document.visibilityState && ("running" === Uw.state ? (0, Dw.howlerResumed)() : (0, Dw.resumeHowler)(), ww()), "running" === Uw.state) return;
-       const pw = new AbortController;
-       jw = pw;
-       const ow = ww => {
-         "running" !== Uw.state ? (0, Fw.b)(ww.timeStamp, Dw.resumeHowler) : pw.abort()
-       };
-       for (const Fw of uw.d) document.addEventListener(Fw, ow, {
-         capture: !0,
-         signal: pw.signal
-       });
-       Uw.addEventListener("statechange", (() => {
-         "running" === Uw.state && pw.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (QO.has(OO)) return;
+       QO.add(OO);
+       const DO = 1 === OO.decodeAudioData.length,
+         MO = OO.decodeAudioData.bind(OO);
+       OO.decodeAudioData = (OO, TO, SO) => {
+         const QO = OO => {
+           const DO = HO._howls.filter((OO => "loaded" !== OO._state));
+           try {
+             null === TO || void 0 === TO || TO(OO)
+           } finally {
+             const MO = DO.find((OO => "loaded" === OO._state));
+             void 0 !== MO && "string" === typeof MO._src && function(OO, DO, MO) {
+               var TO;
+               uO += MO - (null !== (TO = IO.get(DO)) && void 0 !== TO ? TO : 0), IO.set(DO, MO);
+               const SO = aO.get(OO);
+               void 0 !== SO && kO[SO]++
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L34` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L77) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L34)

```diff
-   7858: (ww, Pw, Uw) => {
+   7799: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L45-L47` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L88-L90) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L45-L47)

```diff
-     var Fw, Dw = Uw(7863),
-       uw = Uw(6345),
-       jw = Uw(7206);
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L53` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L96) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L53)

```diff
-       if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L65` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L108) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L65)

```diff
-       Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
+       SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L109` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L152) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L109)

```diff
-     }, (0, jw.k)() && (pw._unlockAudio = () => {
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L134` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L177) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L134)

```diff
-           } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L142` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L185) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L142)

```diff
-       for (const uw of jw.b) document.addEventListener(uw, Lw, {
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L207` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/136.js#L250) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/136.js#L207)

```diff
-     nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L3)

```diff
- export const ids = [137];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L5-L27` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L4-L50) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L5-L27)

```diff
-   7863: (ww, Pw, Uw) => {
-     var Fw;
-     ! function() {
-       var Dw = function() {
-         this.init()
-       };
-       Dw.prototype = {
-         init: function() {
-           var ww = this || uw;
-           return ww._counter = 1e3, ww._html5AudioPool = [], ww.html5PoolSize = 10, ww._codecs = {}, ww._howls = [], ww._muted = !1, ww._volume = 1, ww._canPlayEvent = "canplaythrough", ww._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, w … [truncated]
-         },
-         volume: function(ww) {
-           var Pw = this || uw;
-           if (ww = parseFloat(ww), Pw.ctx || Qw(), "undefined" !== typeof ww && ww >= 0 && ww <= 1) {
-             if (Pw._volume = ww, Pw._muted) return Pw;
-             Pw.usingWebAudio && Pw.masterGain.gain.setValueAtTime(ww, uw.ctx.currentTime);
- ... (7 more removed lines; see GitHub link above)
+   38528: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       countDecodesAs: () => LO,
+       decodedAudio: () => gO
+     });
+     var TO = MO(5914),
+       SO = MO(7799);
+     const HO = SO.Howler,
+       IO = new Map;
+     let uO = 0;
+     const kO = {
+         song: 0,
+         sound: 0
+       },
+       aO = new WeakMap,
+       QO = new WeakSet;
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L41-L72` → after: `L53-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L53-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L53-L152) · [Before (L41-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L41-L72)

```diff
-         },
-         stop: function() {
-           for (var ww = this || uw, Pw = 0; Pw < ww._howls.length; Pw++) ww._howls[Pw].stop();
-           return ww
-         },
-         unload: function() {
-           for (var ww = this || uw, Pw = ww._howls.length - 1; Pw >= 0; Pw--) ww._howls[Pw].unload();
-           return ww.usingWebAudio && ww.ctx && "undefined" !== typeof ww.ctx.close && (ww.ctx.close(), ww.ctx = null, Qw()), ww
-         },
-         codecs: function(ww) {
-           return (this || uw)._codecs[ww.replace(/^x-/, "")]
-         },
-         _setup: function() {
-           var ww = this || uw;
-           if (ww.state = ww.ctx && ww.ctx.state || "suspended", ww._autoSuspend(), !ww.usingWebAudio)
-             if ("undefined" !== typeof Audio) try {
- ... (16 more removed lines; see GitHub link above)
+         };
+         if (!DO) return MO(OO, QO, SO);
+         const LO = MO(OO).then(QO);
+         return LO.catch((OO => {
+           null === SO || void 0 === SO || SO(OO)
+         })), LO
+       }
+     }(0, TO.d)(gO);
+     const EO = SO.Howl.prototype,
+       PO = EO.init;
+     EO.init = function(OO) {
+       return SO.Howler.volume(), HO.ctx && zO(HO.ctx), PO.call(this, OO)
+     };
+     const xO = EO.unload;
+     EO.unload = function() {
+       const OO = this._src,
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L74-L125` → after: `L154-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L154-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L154-L180) · [Before (L74-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L74-L125)

```diff
-           if (!Pw || "function" !== typeof Pw.canPlayType) return ww;
-           var Uw = Pw.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             Fw = ww._navigator ? ww._navigator.userAgent : "",
-             Dw = Fw.match(/OPR\/([0-6].)/g),
-             jw = Dw && parseInt(Dw[0].split("/")[1], 10) < 33,
-             pw = -1 !== Fw.indexOf("Safari") && -1 === Fw.indexOf("Chrome"),
-             ow = Fw.match(/Version\/(.*?) /),
-             Lw = pw && ow && parseInt(ow[1], 10) < 15;
-           return ww._codecs = {
-             mp3: !(jw || !Uw && !Pw.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!Uw,
-             opus: !!Pw.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
-             ogg: !!Pw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             oga: !!Pw.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             wav: !!(Pw.canPlayType('audio/wav; codecs="1"') || Pw.canPlayType("audio/wav")).replace(/^no$/, ""),
-             aac: !!Pw.canPlayType("audio/aac;").replace(/^no$/, ""),
- ... (36 more removed lines; see GitHub link above)
+     }
+     uO._setup = function() {
+       if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
+         const DO = EO;
+         EO = [];
+         for (const MO of DO) try {
+           MO()
+         } catch (OO) {
+           console.error("Audio output waiter failed", OO)
+         }
+       }
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
+       const OO = uO.ctx;
+       if (uO._audioUnlocked || !OO) return;
+       uO.autoUnlock = !1;
+       const DO = OO.createBuffer(1, 1, 22050);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L128-L134` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L183-L184) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L128-L134)

```diff
-         _obtainHtml5Audio: function() {
-           var ww = this || uw;
-           if (ww._html5AudioPool.length) return ww._html5AudioPool.pop();
-           var Pw = (new Audio).play();
-           return Pw && "undefined" !== typeof Promise && (Pw instanceof Promise || "function" === typeof Pw.then) && Pw.catch((function() {
-             console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
-           })), new Audio
+         kO = () => {
+           XO(), SO()
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L136-L168` → after: `L186-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L186-L192) · [Before (L136-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L136-L168)

```diff
-         _releaseHtml5Audio: function(ww) {
-           var Pw = this || uw;
-           return ww._unlocked && Pw._html5AudioPool.push(ww), Pw
-         },
-         _autoSuspend: function() {
-           var ww = this;
-           if (ww.autoSuspend && ww.ctx && "undefined" !== typeof ww.ctx.suspend && uw.usingWebAudio) {
-             for (var Pw = 0; Pw < ww._howls.length; Pw++)
-               if (ww._howls[Pw]._webAudio)
-                 for (var Uw = 0; Uw < ww._howls[Pw]._sounds.length; Uw++)
-                   if (!ww._howls[Pw]._sounds[Uw].Ct) return ww;
-             return ww._suspendTimer && clearTimeout(ww._suspendTimer), ww._suspendTimer = setTimeout((function() {
-               if (ww.autoSuspend) {
-                 ww._suspendTimer = null, ww.state = "suspending";
-                 var Pw = function() {
-                   ww.state = "suspended", ww._resumeAfterSuspend && (delete ww._resumeAfterSuspend, ww._autoResume())
- ... (17 more removed lines; see GitHub link above)
+         aO = DO => {
+           if (XO(), "inTap" === TO) {
+             if ("running" === OO.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
+           } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
+             TO = "inTap", SO()
+           })))
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L170-L266` → after: `L194-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L194-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L194-L228) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L170-L266)

```diff
-       jw.prototype = {
-         init: function(ww) {
-           var Pw = this;
-           return uw.ctx || Qw(), Pw._autoplay = ww.autoplay || !1, Pw._format = "string" !== typeof ww.format ? ww.format : [ww.format], Pw._html5 = ww.html5 || !1, Pw._muted = ww.mute || !1, Pw._loop = ww.loop || !1, Pw._pool = ww.pool || 5, Pw._preload = "boolean" !== typeof ww … [truncated]
-             method: ww.xhr && ww.xhr.method ? ww.xhr.method : "GET",
-             headers: ww.xhr && ww.xhr.headers ? ww.xhr.headers : null,
-             withCredentials: !(!ww.xhr || !ww.xhr.withCredentials) && ww.xhr.withCredentials
-           }, Pw._duration = 0, Pw._state = "unloaded", Pw._sounds = [], Pw._endTimers = {}, Pw._queue = [], Pw._playLock = !1, Pw._onend = ww.onend ? [{
-             gt: ww.onend
-           }] : [], Pw._onfade = ww.onfade ? [{
-             gt: ww.onfade
-           }] : [], Pw._onload = ww.onload ? [{
-             gt: ww.onload
-           }] : [], Pw._onloaderror = ww.onloaderror ? [{
-             gt: ww.onloaderror
-           }] : [], Pw._onplayerror = ww.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
+         capture: !0,
+         signal: MO.signal
+       });
+       for (const HO of IO.e) document.addEventListener(HO, aO, {
+         capture: !0,
+         signal: MO.signal
+       })
+     });
+     let pO = 0;
+     const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);
+ 
+     function CO() {
+       AO();
+       const {
+         ctx: OO,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L268-L617` → after: `L230-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L230-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L230-L366) · [Before (L268-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L268-L617)

```diff
-           if (!(Lw >= Qw)) {
-             var Ew = pw._node;
-             if (Uw._webAudio) {
-               var Zw = function() {
-                 Uw._playLock = !1, hw(), Uw._refreshBuffer(pw);
-                 var ww = pw._muted || Uw._muted ? 0 : pw._volume;
-                 Ew.gain.setValueAtTime(ww, uw.ctx.currentTime), pw._playStart = uw.ctx.currentTime, "undefined" === typeof Ew.bufferSource.start ? pw._loop ? Ew.bufferSource.noteGrainOn(0, Lw, 86400) : Ew.bufferSource.noteGrainOn(0, Lw, Kw) : pw._loop ? Ew.bufferSource.start(0, L … [truncated]
-                   Uw._emit("play", pw._id), Uw._loadQueue()
-                 }), 0)
-               };
-               "running" === uw.state && "interrupted" !== uw.ctx.state ? Zw() : (Uw._playLock = !0, Uw.once("resume", Zw), Uw._clearTimer(pw._id))
-             } else {
-               var gw = function() {
-                 Ew.currentTime = Lw, Ew.muted = pw._muted || Uw._muted || uw._muted || Ew.muted, Ew.volume = pw._volume * uw.volume(), Ew.playbackRate = pw._rate;
-                 try {
-                   var Fw = Ew.play();
- ... (334 more removed lines; see GitHub link above)
+           OO.suspend().then(TO, TO)
+         },
+         wake: KO
+       } : null
+     }
+ 
+     function ZO() {
+       uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
+     }
+ 
+     function KO() {
+       const OO = uO.ctx;
+       if (OO && "running" !== OO.state) {
+         if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
+         ZO(), OO.resume().then(sO, (() => {}))
+       }
+ ... (121 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L619-L632` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L368) · [Before (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L619-L632)

```diff
-           return [ww]
-         },
-         _refreshBuffer: function(ww) {
-           return ww._node.bufferSource = uw.ctx.createBufferSource(), ww._node.bufferSource.buffer = ow[this._src], ww._panner ? ww._node.bufferSource.connect(ww._panner) : ww._node.bufferSource.connect(ww._node), ww._node.bufferSource.loop = ww._loop, ww._loop && (ww._node.buffe … [truncated]
-         },
-         _cleanBuffer: function(ww) {
-           var Pw = uw._navigator && uw._navigator.vendor.indexOf("Apple") >= 0;
-           if (uw._scratchBuffer && ww.bufferSource && (ww.bufferSource.onended = null, ww.bufferSource.disconnect(0), Pw)) try {
-             ww.bufferSource.buffer = uw._scratchBuffer
-           } catch (Uw) {}
-           return ww.bufferSource = null, this
-         },
-         _clearSound: function(ww) {
-           /MSIE |Trident\//.test(uw._navigator && uw._navigator.userAgent) || (ww.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
+           kO.length > 0 && (0, aO.e)(kO, OO)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L634-L669` → after: `L370-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L370-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L370-L392) · [Before (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L634-L669)

```diff
-       };
-       var pw = function(ww) {
-         this._parent = ww, this.init()
-       };
-       pw.prototype = {
-         init: function() {
-           var ww = this,
-             Pw = ww._parent;
-           return ww._muted = Pw._muted, ww._loop = Pw._loop, ww._volume = Pw._volume, ww._rate = Pw._rate, ww._seek = 0, ww.Ct = !0, ww._ended = !0, ww._sprite = "__default", ww._id = ++uw._counter, Pw._sounds.push(ww), ww.create(), ww
-         },
-         create: function() {
-           var ww = this,
-             Pw = ww._parent,
-             Uw = uw._muted || ww._muted || ww._parent._muted ? 0 : ww._volume;
-           return Pw._webAudio ? (ww._node = "undefined" === typeof uw.ctx.createGain ? uw.ctx.createGainNode() : uw.ctx.createGain(), ww._node.gain.setValueAtTime(Uw, uw.ctx.currentTime), ww._node.paused = !0, ww._node.connect(uw.masterGain)) : uw.noAudio || (ww._node = uw._obtai … [truncated]
-         },
- ... (20 more removed lines; see GitHub link above)
+       }({
+         ...QO,
+         fetchFile: IO.d,
+         canPlay: OO => !!uO.Howler.codecs(OO)
+       })
+   },
+   38579: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => aO,
+       f: () => QO
+     });
+     var TO = MO(7799),
+       SO = MO(888);
+     const HO = {
+         underground: {
+           hz: 450,
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L672-L688` → after: `L417-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L417-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L417-L467) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L672-L688)

```diff
-       var ow = {},
-         Lw = function(ww) {
-           var Pw = ww._src;
-           if (ow[Pw]) return ww._duration = ow[Pw].duration, void ew(ww);
-           if (/^data:[^;]+;base64,/.test(Pw)) {
-             for (var Uw = atob(Pw.split(",")[1]), Fw = new Uint8Array(Uw.length), Dw = 0; Dw < Uw.length; ++Dw) Fw[Dw] = Uw.charCodeAt(Dw);
-             tw(Fw.buffer, ww)
-           } else {
-             var uw = new XMLHttpRequest;
-             uw.open(ww._xhr.method, Pw, !0), uw.withCredentials = ww._xhr.withCredentials, uw.responseType = "arraybuffer", ww._xhr.headers && Object.keys(ww._xhr.headers).forEach((function(Pw) {
-               uw.setRequestHeader(Pw, ww._xhr.headers[Pw])
-             })), uw.onload = function() {
-               var Pw = (uw.status + "")[0];
-               "0" === Pw || "2" === Pw || "3" === Pw ? tw(uw.response, ww) : ww._emit("loaderror", null, "Failed loading audio file with status: " + uw.status + ".")
-             }, uw.onerror = function() {
-               ww._webAudio && (ww._html5 = !0, ww._webAudio = !1, ww._sounds = [], delete ow[Pw], ww.load())
- ... (1 more removed lines; see GitHub link above)
+       kO.set(IO, {
+         howl: HO,
+         id: DO,
+         muffle: MO,
+         restore: EO,
+         input: zO,
+         masterGain: aO
+       }), HO.once("stop", EO, DO), HO.loop(DO) || HO.once("end", EO, DO)
+     }
+ 
+     function QO(OO) {
+       (0, TO.whenAudioOutput)((() => {
+         (0, SO.d)((() => {
+           const {
+             ctx: DO,
+             masterGain: MO
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L690-L733` → after: `L469-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L469-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L469-L505) · [Before (L690-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L690-L733)

```diff
-         },
-         Kw = function(ww) {
-           try {
-             ww.send()
-           } catch (Pw) {
-             ww.onerror()
-           }
-         },
-         tw = function(ww, Pw) {
-           var Uw = function() {
-               Pw._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             Fw = function(ww) {
-               ww && Pw._sounds.length > 0 ? (ow[Pw._src] = ww, ew(Pw, ww)) : Uw()
-             };
-           "undefined" !== typeof Promise && 1 === uw.ctx.decodeAudioData.length ? uw.ctx.decodeAudioData(ww).then(Fw).catch(Uw) : uw.ctx.decodeAudioData(ww, Fw, Uw)
- ... (28 more removed lines; see GitHub link above)
+           return MO
+         }(OO);
+         const TO = OO.createGain();
+         TO.gain.value = aO, QO.connect(MO).connect(TO).connect(DO)
+       }
+       return uO.set(MO, QO), QO
+     }
+   },
+   38538: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       g: () => SO,
+       j: () => TO
+     });
+ 
+     function TO(OO) {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L735-L782` → after: `L507-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L507-L515) · [Before (L735-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L735-L782)

```diff
-       }.apply(Pw, [])) || (ww.exports = Fw), Pw.Howler = uw, Pw.Howl = jw, "undefined" !== typeof Uw.g ? (Uw.g.HowlerGlobal = Dw, Uw.g.Howler = uw, Uw.g.Howl = jw, Uw.g.Sound = pw) : "undefined" !== typeof window && (window.HowlerGlobal = Dw, window.Howler = uw, window.Howl = jw, … [truncated]
-     }(),
-     function() {
-       var ww;
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ww) {
-         var Pw = this;
-         if (!Pw.ctx || !Pw.ctx.listener) return Pw;
-         for (var Uw = Pw._howls.length - 1; Uw >= 0; Uw--) Pw._howls[Uw].stereo(ww);
-         return Pw
-       }, HowlerGlobal.prototype.pos = function(ww, Pw, Uw) {
-         var Fw = this;
-         return Fw.ctx && Fw.ctx.listener ? (Pw = "number" !== typeof Pw ? Fw._pos[1] : Pw, Uw = "number" !== typeof Uw ? Fw._pos[2] : Uw, "number" !== typeof ww ? Fw._pos : (Fw._pos = [ww, Pw, Uw], "undefined" !== typeof Fw.ctx.listener.positionX ? (Fw.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(ww, Pw, Uw, Fw, Dw, uw) {
-         var jw = this;
-         if (!jw.ctx || !jw.ctx.listener) return jw;
-         var pw = jw._orientation;
- ... (32 more removed lines; see GitHub link above)
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, OO)) && (this.voices.push(OO), !0)
+       }
+       dropLeastWorth(OO, DO) {
+         let MO = null,
+           TO = 1 / 0;
+         for (const SO of OO) {
+           if (!SO.canStop()) continue;
+           const OO = HO(SO, DO.startMs);
+           OO < TO && (MO = SO, TO = OO)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L784-L789` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L517-L536) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L784-L789)

```diff
-         for (var uw = Fw._getSoundIds(Uw), jw = 0; jw < uw.length; jw++) {
-           var pw = Fw._soundById(uw[jw]);
-           if (pw) {
-             if ("number" !== typeof ww) return pw._stereo;
-             pw._stereo = ww, pw._pos = [ww, 0, 0], pw._node && (pw._pannerAttr.panningModel = "equalpower", pw._panner && pw._panner.pan || Pw(pw, Dw), "spatial" === Dw ? "undefined" !== typeof pw._panner.positionX ? (pw._panner.positionX.setValueAtTime(ww, Howler.ctx.currentTime … [truncated]
-           }
+         return !(!MO || DO.loudness < TO) && (this.voices.splice(this.voices.indexOf(MO), 1), MO.stop(), !0)
+       }
+     }
+   },
+   38565: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => wO,
+       c: () => XO,
+       e: () => xO
+     });
+     var TO = MO(1687),
+       SO = MO(7799);
+     const HO = {
+         water: {
+           hz: 1600,
+           q: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L792-L811` → after: `L629-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L629-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L629-L641) · [Before (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L792-L811)

```diff
-       }, Howl.prototype.pos = function(ww, Uw, Fw, Dw) {
-         var uw = this;
-         if (!uw._webAudio) return uw;
-         if ("loaded" !== uw._state) return uw._queue.push({
-           event: "pos",
-           action: function() {
-             uw.pos(ww, Uw, Fw, Dw)
-           }
-         }), uw;
-         if (Uw = "number" !== typeof Uw ? 0 : Uw, Fw = "number" !== typeof Fw ? -.5 : Fw, "undefined" === typeof Dw) {
-           if ("number" !== typeof ww) return uw._pos;
-           uw._pos = [ww, Uw, Fw]
-         }
-         for (var jw = uw._getSoundIds(Dw), pw = 0; pw < jw.length; pw++) {
-           var ow = uw._soundById(jw[pw]);
-           if (ow) {
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class SO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = OO
+       }
+       setBooleanType(OO, DO) {
+         const MO = this._getTotalBooleanVal();
+         this.booleans[OO] = !!DO;
+         const TO = this.getTotalBooleanVal();
+         var SO;
+         TO !== MO && (null === (SO = this._onUpdate) || void 0 === SO || SO.call(this, TO, this.booleans));
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L813-L832` → after: `L643-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L643-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L643-L669) · [Before (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(ww, Uw, Fw, Dw) {
-         var uw = this;
-         if (!uw._webAudio) return uw;
-         if ("loaded" !== uw._state) return uw._queue.push({
-           event: "orientation",
-           action: function() {
-             uw.orientation(ww, Uw, Fw, Dw)
-           }
-         }), uw;
-         if (Uw = "number" !== typeof Uw ? uw._orientation[1] : Uw, Fw = "number" !== typeof Fw ? uw._orientation[2] : Fw, "undefined" === typeof Dw) {
-           if ("number" !== typeof ww) return uw._orientation;
-           uw._orientation = [ww, Uw, Fw]
-         }
-         for (var jw = uw._getSoundIds(Dw), pw = 0; pw < jw.length; pw++) {
-           var ow = uw._soundById(jw[pw]);
-           if (ow) {
- ... (4 more removed lines; see GitHub link above)
+       }
+       removeBoolean(OO) {
+         const DO = this._getTotalBooleanVal();
+         delete this.booleans[OO];
+         const MO = this._getTotalBooleanVal();
+         var TO;
+         null !== MO && MO !== DO && (null === (TO = this._onUpdate) || void 0 === TO || TO.call(this, MO, this.booleans));
+         return null !== MO && void 0 !== MO && MO
+       }
+       getBooleanType(OO) {
+         return this.booleans[OO]
+       }
+       getTotalBooleanVal() {
+         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       }
+       forceUpdate() {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L893` → after: `L672-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L672-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/137.js#L672-L686) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/137.js#L893)

```diff
-     }()
+       _getTotalBooleanVal() {
+         let OO = !1,
+           DO = !1;
+         for (const MO in this.booleans) OO = !0, DO ||= this.booleans[MO];
+         return OO ? DO : null
+       }
+     }
+   },
+   38582: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO,
+       h: () => SO
+     });
+     const TO = 15,
+       SO = 3
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138];
+ export const ids = [134, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   55487: ww => {
+   41776: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       recoverAudio: () => uO
+     });
+     var TO = MO(2136),
+       SO = MO(7799),
+       HO = MO(7203);
+     let IO = null;
+ 
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L7` → after: `L14-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L14-L31) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L6-L7)

```diff
-       var Pw = new Error("Cannot find module '" + ww + "'");
-       throw Pw.code = "MODULE_NOT_FOUND", Pw
+       var DO;
+       const MO = SO.howlerOutput.ctx;
+       if (!MO) return;
+       if (null === (DO = IO) || void 0 === DO || DO.abort(), IO = null, "hidden" !== document.visibilityState && ("running" === MO.state ? (0, SO.howlerResumed)() : (0, SO.resumeHowler)(), OO()), "running" === MO.state) return;
+       const uO = new AbortController;
+       IO = uO;
+       const kO = OO => {
+         "running" !== MO.state ? (0, TO.c)(OO.timeStamp, SO.resumeHowler) : uO.abort()
+       };
+       for (const TO of HO.i) document.addEventListener(TO, kO, {
+         capture: !0,
+         signal: uO.signal
+       });
+       MO.addEventListener("statechange", (() => {
+         "running" === MO.state && uO.abort()
+       }), {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L22-L24` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L34-L43) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L22-L24)

```diff
-   55453: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
+   7799: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       Howl: () => SO.Howl,
+       Howler: () => SO.Howler,
+       howlerOutput: () => kO,
+       howlerResumed: () => UO,
+       musicOutput: () => CO,
+       readyAudioContext: () => AO,
+       resumeHowler: () => KO,
+       whenAudioOutput: () => xO
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L26-L4356` → after: `L45-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L45-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L45-L62) · [Before (L26-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L26-L4356)

```diff
-     const Fw = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (4315 more removed lines; see GitHub link above)
+     var TO, SO = MO(7805),
+       HO = MO(2136),
+       IO = MO(7203);
+     const uO = SO.Howler,
+       kO = uO;
+ 
+     function aO() {
+       var OO, DO;
+       if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
+       const MO = navigator.audioSession;
+       let TO;
+       "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
+       try {
+         TO = new AudioContext({
+           sampleRate: 44100
+         })
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4359-L4371` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L67-L80) · [Before (L4359-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4359-L4371)

```diff
-     Uw.d(Pw, {
-       b: () => ow,
-       e: () => Lw,
-       i: () => pw,
-       m: () => Fw,
-       n: () => Dw,
-       p: () => uw,
-       r: () => jw,
-       v: () => Kw,
-       w: () => tw
-     });
-     const Dw = Fw("\\w$."),
-       uw = Fw("\\w.,");
+     uO._mobileUnloaded = !0;
+     const QO = uO.volume.bind(SO.Howler);
+     uO.volume = function() {
+       return aO(), QO(...arguments)
+     };
+     const LO = uO.mute.bind(SO.Howler);
+     uO.mute = OO => (aO(), LO(OO));
+     const gO = SO.Howl.prototype,
+       zO = gO.init;
+     gO.init = function(OO) {
+       return aO(), zO.call(this, OO)
+     };
+     let EO = [];
+     const PO = uO._setup;
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4374` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L83) · [Before (L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4374)

```diff
-       return Pw => ow(Pw, ww)
+       uO.ctx && uO.masterGain ? OO() : EO.push(OO)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4377-L4378` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L86-L97) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4377-L4378)

```diff
-     function pw(ww) {
-       return Pw => !ww.test(Pw.input.slice(0, Pw.index))
+     function XO() {
+       for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
+         const OO = new Audio;
+         OO._unlocked = !0, uO._releaseHtml5Audio(OO)
+       }
+       for (const DO of uO._howls)
+         if (!DO._webAudio)
+           for (const MO of DO._getSoundIds()) {
+             var OO;
+             const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
+             TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4380-L4382` → after: `L99-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L99-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L99-L177) · [Before (L4380-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4380-L4382)

```diff
- 
-     function ow(ww, Pw) {
-       return ww.index > 0 && new RegExp(`[${Pw}]`).test(ww.input[ww.index - 1])
+     uO._setup = function() {
+       if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
+         const DO = EO;
+         EO = [];
+         for (const MO of DO) try {
+           MO()
+         } catch (OO) {
+           console.error("Audio output waiter failed", OO)
+         }
+       }
+     }, (0, IO.m)() && (uO._unlockAudio = () => {
+       const OO = uO.ctx;
+       if (uO._audioUnlocked || !OO) return;
+       uO.autoUnlock = !1;
+       const DO = OO.createBuffer(1, 1, 22050);
+       uO._scratchBuffer = DO;
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4385-L4416` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L180-L181) · [Before (L4385-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4385-L4416)

```diff
-     function Lw(ww, Pw, Uw) {
-       return function(ww) {
-         return void 0 !== ww && "function" !== typeof ww
-       }(Uw) ? function(ww, Pw, Uw) {
-         const Fw = Pw.flags.replace(/[gy]/g, ""),
-           Dw = new RegExp(`[^${Uw}](?:${Pw.source})`, `${Fw}g`),
-           uw = [],
-           jw = Uw => {
-             const Fw = Uw.index + Uw[0].length;
-             return ("" === Uw[0] ? ew(ww, Pw, Fw) : Fw) - 1
-           },
-           pw = new RegExp(`(?:${Pw.source})`, `${Fw}y`).exec(ww);
-         if (pw) {
-           if (uw.push(pw), !Pw.global) return uw;
-           Dw.lastIndex = jw(pw)
-         }
- ... (16 more removed lines; see GitHub link above)
+     function ZO() {
+       uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4419-L4423` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L184-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L184-L189) · [Before (L4419-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4419-L4423)

```diff
-     function Kw(ww, Pw, Uw, Fw) {
-       let Dw = "",
-         uw = 0;
-       for (const jw of Lw(ww, Pw, Uw)) Dw += ww.slice(uw, jw.index) + Fw(jw), uw = jw.index + jw[0].length;
-       return Dw + ww.slice(uw)
+     function KO() {
+       const OO = uO.ctx;
+       if (OO && "running" !== OO.state) {
+         if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
+         ZO(), OO.resume().then(sO, (() => {}))
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4426-L4430` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L192-L193) · [Before (L4426-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4426-L4430)

```diff
-     function tw(ww, Pw, Uw) {
-       const Fw = [];
-       let Dw = 0;
-       for (const uw of Lw(ww, Pw, Uw)) Fw.push(ww.slice(Dw, uw.index)), Dw = uw.index + uw[0].length;
-       return [...Fw, ww.slice(Dw)]
+     function UO() {
+       "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4433` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L196) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4433)

```diff
-     function ew(ww, Pw, Uw) {
+     function sO() {
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4435` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L198-L200) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4435)

```diff
-       return Uw + (Pw.unicode && (null !== (Fw = ww.codePointAt(Uw)) && void 0 !== Fw ? Fw : 0) > 65535 ? 2 : 1)
+       uO.state = "running";
+       for (const DO of uO._howls) DO._emit("resume");
+       null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4437-L4441` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L202-L205) · [Before (L4437-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4437-L4441)

```diff
-   },
-   55541: ww => {
-     function Pw(ww) {
-       var Pw = new Error("Cannot find module '" + ww + "'");
-       throw Pw.code = "MODULE_NOT_FOUND", Pw
+ 
+     function AO() {
+       var OO;
+       (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4443-L4452` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/138.js#L207-L210) · [Before (L4443-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/138.js#L4443-L4452)

```diff
-     Pw.keys = () => [], Pw.resolve = Pw, Pw.id = 55541, ww.exports = Pw
-   },
-   55483: () => {},
-   55528: () => {},
-   55508: () => {},
-   55548: () => {},
-   55521: () => {},
-   55516: () => {},
-   55502: () => {},
-   55536: () => {}
+     wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
+       console.error("Button click sound failed to load", OO)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L56` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L5-L163) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L4-L56)

```diff
-   9587: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ew,
-       e: () => Qw,
-       g: () => tw,
-       k: () => hw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(7877),
-       uw = Uw(1998),
-       jw = Uw(7875),
-       pw = Uw(9593),
-       ow = Uw(1455);
-     const Lw = "shaderPackListingView",
-       Kw = "shaderPackListingFilterOpen";
- 
- ... (37 more removed lines; see GitHub link above)
+   7805: (OO, DO, MO) => {
+     var TO;
+     ! function() {
+       var SO = function() {
+         this.init()
+       };
+       SO.prototype = {
+         init: function() {
+           var OO = this || HO;
+           return OO._counter = 1e3, OO._html5AudioPool = [], OO.html5PoolSize = 10, OO._codecs = {}, OO._howls = [], OO._muted = !1, OO._volume = 1, OO._canPlayEvent = "canplaythrough", OO._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, O … [truncated]
+         },
+         volume: function(OO) {
+           var DO = this || HO;
+           if (OO = parseFloat(OO), DO.ctx || zO(), "undefined" !== typeof OO && OO >= 0 && OO <= 1) {
+             if (DO._volume = OO, DO._muted) return DO;
+             DO.usingWebAudio && DO.masterGain.gain.setValueAtTime(OO, HO.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L58-L68` → after: `L165-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L165-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L165-L632) · [Before (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L58-L68)

```diff
-       }), [ww, Pw]), {
-         isFavourite: ww => null === Uw ? null : Uw.has(ww),
-         toggle: function(Pw) {
-           if (null === Uw || jw.current.has(Pw)) return;
-           jw.current.add(Pw);
-           const Fw = !Uw.has(Pw);
-           pw(Pw, Fw), (Fw ? uw.e.favouriteShaderPack(ww, Pw) : uw.e.unfavouriteShaderPack(ww, Pw)).catch((ww => {
-             console.error("Failed to change a favourite shader pack", ww), pw(Pw, !Fw)
-           })).finally((() => {
-             jw.current.delete(Pw)
-           }))
+       };
+       var HO = new SO,
+         IO = function(OO) {
+           OO.src && 0 !== OO.src.length ? this.init(OO) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       IO.prototype = {
+         init: function(OO) {
+           var DO = this;
+           return HO.ctx || zO(), DO._autoplay = OO.autoplay || !1, DO._format = "string" !== typeof OO.format ? OO.format : [OO.format], DO._html5 = OO.html5 || !1, DO._muted = OO.mute || !1, DO._loop = OO.loop || !1, DO._pool = OO.pool || 5, DO._preload = "boolean" !== typeof OO … [truncated]
+             method: OO.xhr && OO.xhr.method ? OO.xhr.method : "GET",
+             headers: OO.xhr && OO.xhr.headers ? OO.xhr.headers : null,
+             withCredentials: !(!OO.xhr || !OO.xhr.withCredentials) && OO.xhr.withCredentials
+           }, DO._duration = 0, DO._state = "unloaded", DO._sounds = [], DO._endTimers = {}, DO._queue = [], DO._playLock = !1, DO._onend = OO.onend ? [{
+             PL: OO.onend
+           }] : [], DO._onfade = OO.onfade ? [{
+             PL: OO.onfade
+ ... (452 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L138-L226` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L635-L636) · [Before (L138-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L138-L226)

```diff
- 
-     function gw(ww, Pw) {
-       return ww.withFeatures.includes(Pw) ? "with" : ww.withoutFeatures.includes(Pw) ? "without" : null
-     }
- 
-     function Ww(ww) {
-       return null === ww ? "with" : "with" === ww ? "without" : null
-     }
- 
-     function nw(ww) {
-       return "with" === ww ? "only" : null === ww ? "include" : void 0
-     }
- 
-     function sw(ww, Pw) {
-       const Uw = gw(ww, Pw),
-         Fw = ww => ww.filter((ww => ww !== Pw));
- ... (73 more removed lines; see GitHub link above)
+       var uO = function(OO) {
+         this._parent = OO, this.init()
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L228-L286` → after: `L638-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L638-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L638-L737) · [Before (L228-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L228-L286)

```diff
- 
-     function xw(ww) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ww))
-     }
- 
-     function Gw(ww, Pw, Uw, Dw) {
-       const uw = [];
-       ww.isBanned && uw.push({
-         tone: "warning",
-         text: Dw("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: jw
-       } = ww;
-       if (null === ww.brokenError || jw && !jw.error || uw.push({
- ... (43 more removed lines; see GitHub link above)
+       uO.prototype = {
+         init: function() {
+           var OO = this,
+             DO = OO._parent;
+           return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, DO._sounds.push(OO), OO.create(), OO
+         },
+         create: function() {
+           var OO = this,
+             DO = OO._parent,
+             MO = HO._muted || OO._muted || OO._parent._muted ? 0 : OO._volume;
+           return DO._webAudio ? (OO._node = "undefined" === typeof HO.ctx.createGain ? HO.ctx.createGainNode() : HO.ctx.createGain(), OO._node.gain.setValueAtTime(MO, HO.ctx.currentTime), OO._node.paused = !0, OO._node.connect(HO.masterGain)) : HO.noAudio || (OO._node = HO._obtai … [truncated]
+         },
+         reset: function() {
+           var OO = this,
+             DO = OO._parent;
+           return OO._muted = DO._muted, OO._loop = DO._loop, OO._volume = DO._volume, OO._rate = DO._rate, OO._seek = 0, OO._rateSeek = 0, OO.WL = !0, OO._ended = !0, OO._sprite = "__default", OO._id = ++HO._counter, OO
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L288-L328` → after: `L739-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L739-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L739-L782) · [Before (L288-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L288-L328)

```diff
-       const [uw, jw] = (0, Fw.useState)(null !== (Uw = Dw.h.getItem(ww)) && void 0 !== Uw ? Uw : Pw);
-       return [uw, Pw => {
-         Dw.h.setItem(ww, Pw), jw(Pw)
-       }]
-     }
-   },
-   7877: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       A: () => uw,
-       E: () => pw,
-       F: () => jw,
-       G: () => Fw,
-       H: () => ew,
-       J: () => Kw,
-       N: () => aw,
-       O: () => tw,
- ... (25 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(OO) {
+         var DO = this;
+         if (!DO.ctx || !DO.ctx.listener) return DO;
+         for (var MO = DO._howls.length - 1; MO >= 0; MO--) DO._howls[MO].stereo(OO);
+         return DO
+       }, HowlerGlobal.prototype.pos = function(OO, DO, MO) {
+         var TO = this;
+         return TO.ctx && TO.ctx.listener ? (DO = "number" !== typeof DO ? TO._pos[1] : DO, MO = "number" !== typeof MO ? TO._pos[2] : MO, "number" !== typeof OO ? TO._pos : (TO._pos = [OO, DO, MO], "undefined" !== typeof TO.ctx.listener.positionX ? (TO.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(OO, DO, MO, TO, SO, HO) {
+         var IO = this;
+         if (!IO.ctx || !IO.ctx.listener) return IO;
+         var uO = IO._orientation;
+         return DO = "number" !== typeof DO ? uO[1] : DO, MO = "number" !== typeof MO ? uO[2] : MO, TO = "number" !== typeof TO ? uO[3] : TO, SO = "number" !== typeof SO ? uO[4] : SO, HO = "number" !== typeof HO ? uO[5] : HO, "number" !== typeof OO ? uO : (IO._orientation = [OO, D … [truncated]
+       }, Howl.prototype.init = (OO = Howl.prototype.init, function(DO) {
+         var MO = this;
+         return MO._orientation = DO.orientation || [1, 0, 0], MO._stereo = DO.stereo || null, MO._pos = DO.pos || null, MO._pannerAttr = {
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L330-L355` → after: `L784-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L784-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L784-L891) · [Before (L330-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L330-L355)

```diff
-       },
-       uw = ["popular", "updated", "newest"],
-       jw = 3,
-       pw = 32,
-       ow = 300;
- 
-     function Lw(ww, Pw) {
-       return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const Kw = 64,
-       tw = 512,
-       ew = 18e5;
- 
-     function Qw(ww) {
-       const Pw = ww,
-         Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
- ... (10 more removed lines; see GitHub link above)
+         for (var HO = TO._getSoundIds(MO), IO = 0; IO < HO.length; IO++) {
+           var uO = TO._soundById(HO[IO]);
+           if (uO) {
+             if ("number" !== typeof OO) return uO._stereo;
+             uO._stereo = OO, uO._pos = [OO, 0, 0], uO._node && (uO._pannerAttr.panningModel = "equalpower", uO._panner && uO._panner.pan || DO(uO, SO), "spatial" === SO ? "undefined" !== typeof uO._panner.positionX ? (uO._panner.positionX.setValueAtTime(OO, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return TO
+       }, Howl.prototype.pos = function(OO, MO, TO, SO) {
+         var HO = this;
+         if (!HO._webAudio) return HO;
+         if ("loaded" !== HO._state) return HO._queue.push({
+           event: "pos",
+           action: function() {
+             HO.pos(OO, MO, TO, SO)
+           }
+ ... (92 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L357-L382` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/139.js#L893) · [Before (L357-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/139.js#L357-L382)

```diff
-     }
-     const Ew = "Bloxdhub",
-       Zw = "https://bloxdhub.com/shaders";
- 
-     function gw(ww) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
-     }
-     const Ww = "Screenshot generation failed.",
-       nw = "Its screenshots couldn't be generated:";
- 
-     function sw(ww) {
-       var Pw;
-       return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
-     }
- 
-     function aw(ww, Pw) {
- ... (10 more removed lines; see GitHub link above)
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L161` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L4-L161)

```diff
-   44599: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Lw
-     });
-     var Fw = Uw(9659),
-       Dw = Uw(5074),
-       uw = Uw(8007),
-       jw = Uw(44606),
-       pw = Uw(1428);
-     const ow = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
- ... (142 more removed lines; see GitHub link above)
+   55574: OO => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L163-L241` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L6-L7) · [Before (L163-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L163-L241)

```diff
-       let {
-         busy: Pw,
-         disabled: Uw,
-         onFiles: Fw,
-         footer: Dw
-       } = ww;
-       const {
-         t: Kw
-       } = (0, Lw.F)(), {
-         getRootProps: tw,
-         getInputProps: ew,
-         isDragActive: Ew,
-         open: Zw
-       } = (0, jw.b)({
-         onDrop: Fw,
-         noClick: !0,
- ... (63 more removed lines; see GitHub link above)
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L244` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L11) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L244)

```diff
-   44609: (ww, Pw, Uw) => {
+   55636: (OO, DO, MO) => {
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L249-L424` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L16) · [Before (L249-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L249-L424)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(2030),
-       uw = Uw(2014),
-       jw = Uw(18),
-       pw = Uw(2629),
-       ow = Uw(2162),
-       Lw = Uw(142),
-       Kw = Uw(127),
-       tw = Uw(39059),
-       ew = Uw(7875),
-       Qw = Uw(1428);
- 
-     function hw() {
-       const {
-         gameState: ww
-       } = (0, jw.p)(["gameState"]);
- ... (160 more removed lines; see GitHub link above)
+     const TO = "Sends one question to the AI",
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L426-L484` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L18-L20) · [Before (L426-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L426-L484)

```diff
-         failed: "shaderPack:statusFailedPreset",
-         failedRecheck: "shaderPack:statusFailedRecheckPreset",
-         unchecked: "shaderPack:statusUncheckedPreset",
-         noWebGpu: "shaderPack:statusOffNoWebGpu"
-       };
- 
-     function hw(ww, Pw, Uw) {
-       const Fw = void 0 !== Pw.preset ? Qw[ww] : void 0;
-       return void 0 !== Fw ? Fw : "failed" === ww && Uw ? "shaderPack:notThisBrowser" : "failedRecheck" === ww && Pw.listing ? "shaderPack:statusFailedRecheckListed" : ew[ww]
-     }
- 
-     function Ew(ww) {
-       var Pw, Uw;
-       let {
-         stored: Fw,
-         checking: ew,
- ... (43 more removed lines; see GitHub link above)
+         title: TO,
+         "data-asks-ai": !0
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L486` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L22) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L486)

```diff
-   44606: (ww, Pw, Uw) => {
+   55542: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L488-L491` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L24) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L488-L491)

```diff
-       e: () => jw,
-       i: () => Kw,
-       m: () => pw,
-       q: () => ow
+       b: () => TO
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L493-L496` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L26-L35) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L493-L496)

```diff
-     var Fw = Uw(5692),
-       Dw = Uw(9659),
-       uw = Uw(9664);
-     const jw = ["none", ...Dw.SHADER_PACK_PRESETS, "custom"];
+     const TO = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L498-L500` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L37-L41) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L498-L500)

```diff
-     function pw(ww) {
-       return null === ww ? "none" : (0, Dw.isShaderPackPreset)(ww.preset) ? ww.preset : "custom"
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L502-L509` → after: `L43-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L43-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L43-L1864) · [Before (L502-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L502-L509)

```diff
-     function ow(ww, Pw, Uw, Dw, jw) {
-       const pw = (0, uw.storedPackOutcome)(ww, jw);
-       return "none" === pw.kind ? "noCompiler" === pw.reason ? Pw ? "checking" : "noCompiler" : "presetOff" === pw.reason ? (0, uw.shaderPackNeedsCheck)(ww, jw) ? Lw(Pw, Uw) : "failedRecheck" : "otherApiVersion" === pw.reason ? "wrongApiVersion" : "failed" : (0, Fw.r)() ? "harnes … [truncated]
-     }
- 
-     function Lw(ww, Pw) {
-       return ww ? "checking" : !1 === Pw ? "noWebGpu" : "unchecked"
-     }
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1806 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L511-L513` → after: `L1866-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1866-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L1866-L2308) · [Before (L511-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L511-L513)

```diff
-     function Kw(ww, Pw, Uw, Fw) {
-       return Uw || tw(ww, Fw) || tw(Pw, Fw)
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (427 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L515-L563` → after: `L2310-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2310-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2310-L2352) · [Before (L515-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L515-L563)

```diff
-     function tw(ww, Pw) {
-       const Uw = (0, uw.storedPackOutcome)(ww, Pw);
-       return "none" !== Uw.kind || "noCompiler" === Uw.reason || "presetOff" === Uw.reason && null !== ww && null !== Pw && (0, uw.shaderPackNeedsCheck)(ww, Pw)
-     }
-   },
-   7875: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       C: () => Cw,
-       E: () => Ew,
-       F: () => Ww,
-       J: () => mw,
-       N: () => tw,
-       P: () => Bw,
-       Q: () => Zw,
-       T: () => vw,
-       W: () => xw,
- ... (33 more removed lines; see GitHub link above)
+ 	}
+ 	/** Game API */
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ ... (27 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L565-L567` → after: `L2354-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2354-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2354-L2357) · [Before (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L565-L567)

```diff
-     function ew() {
-       return Kw
-     }
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L569-L571` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2359-L2361) · [Before (L569-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L569-L571)

```diff
-     function Qw() {
-       Kw = null
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L573-L584` → after: `L2363-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2363-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2363-L2366) · [Before (L573-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L573-L584)

```diff
-     function hw(ww) {
-       return ww.playerHasRank("developer") || ww.playerHasRank("admin")
-     }
-     const Ew = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       Zw = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L586-L588` → after: `L2368-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2368-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2368-L2376) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L586-L588)

```diff
-     function gw(ww, Pw) {
-       return ww.withFeatures.includes(Pw) ? "with" : ww.withoutFeatures.includes(Pw) ? "without" : null
-     }
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L590-L592` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2378-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2378-L2380) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L590-L592)

```diff
-     function Ww(ww) {
-       return null === ww ? "with" : "with" === ww ? "without" : null
-     }
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L594-L596` → after: `L2382-L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2382-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2382-L2676) · [Before (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L594-L596)

```diff
-     function nw(ww) {
-       return "with" === ww ? "only" : null === ww ? "include" : void 0
-     }
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (279 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L598-L612` → after: `L2678-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L2678-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L2678-L3084) · [Before (L598-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L598-L612)

```diff
-     function sw(ww, Pw) {
-       const Uw = gw(ww, Pw),
-         Fw = ww => ww.filter((ww => ww !== Pw));
-       return {
-         withFeatures: null === Uw ? [...ww.withFeatures, Pw] : Fw(ww.withFeatures),
-         withoutFeatures: "with" === Uw ? [...ww.withoutFeatures, Pw] : Fw(ww.withoutFeatures)
-       }
-     }
-     const aw = "section",
-       Aw = "sort",
-       lw = "filters",
-       dw = "q",
-       Hw = "banned",
-       qw = "popular",
-       Mw = "strict";
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic and Lucky Bedwars only, for their shop skin
+ ... (391 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L614-L628` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3086-L3087) · [Before (L614-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L614-L628)

```diff
-     function mw(ww) {
-       var Pw, Uw, Dw;
-       const jw = ww.get(aw),
-         pw = (null !== (Pw = ww.get(lw)) && void 0 !== Pw ? Pw : Mw).split(","),
-         ow = ww.get(Hw);
-       return {
-         section: "favourites" === jw || "mine" === jw ? jw : "explore",
-         sort: null !== (Uw = Fw.A.find((Pw => Pw === ww.get(Aw)))) && void 0 !== Uw ? Uw : qw,
-         withFeatures: Ew.filter((ww => pw.includes(ww) && !pw.includes(`-${ww}`))),
-         withoutFeatures: Ew.filter((ww => pw.includes(`-${ww}`))),
-         searchQuery: (null === (Dw = ww.get(dw)) || void 0 === Dw ? void 0 : Dw.slice(0, Fw.J)) || null,
-         pageNumber: (0, uw.f)(ww.get(uw.e)),
-         banned: "only" === ow ? "with" : "include" === ow ? null : "without"
-       }
-     }
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L630-L634` → after: `L3089-L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3089-L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3089-L3090) · [Before (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L630-L634)

```diff
-     function fw(ww, Pw) {
-       var Uw;
-       const Fw = Sw(Pw);
-       (0, uw.h)(ww, aw, "explore" === Pw.section ? null : Pw.section), (0, uw.h)(ww, Aw, Pw.sort === qw ? null : Pw.sort), (0, uw.h)(ww, lw, Fw === Mw ? null : Fw), (0, uw.h)(ww, dw, Pw.searchQuery), (0, uw.h)(ww, Hw, null !== (Uw = nw(Pw.banned)) && void 0 !== Uw ? Uw : null), ( … [truncated]
-     }
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L636-L647` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3092) · [Before (L636-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L636-L647)

```diff
-     function Bw(ww) {
-       const Pw = new URLSearchParams;
-       return fw(Pw, {
-         section: "explore",
-         sort: qw,
-         withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${jw}?${Pw.toString()}`
-     }
+ 	hasVerticalInaccuracy?: boolean
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L649-L651` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3094) · [Before (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L649-L651)

```diff
-     function zw(ww) {
-       return Sw(ww) === Mw
-     }
+ 	keepScopeOnShot?: boolean
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L653-L655` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3096) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L653-L655)

```diff
-     function Yw(ww) {
-       return null !== ww.searchQuery || "with" === ww.banned || Sw(ww) !== Mw
-     }
+ 	aimZoomFactor?: number
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L657-L674` → after: `L3098-L3107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3098-L3107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3098-L3107) · [Before (L657-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L657-L674)

```diff
-     function Sw(ww) {
-       return Ew.flatMap((Pw => {
-         const Uw = gw(ww, Pw);
-         return "with" === Uw ? [Pw] : "without" === Uw ? [`-${Pw}`] : []
-       })).join(",")
-     }
-     const iw = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
-       kw = {
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
- ... (2 more removed lines; see GitHub link above)
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L676-L678` → after: `L3109-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3109-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3109-L3231) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L676-L678)

```diff
-     function xw(ww) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ww))
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L680-L716` → after: `L3233-L3235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3233-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3233-L3235) · [Before (L680-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L680-L716)

```diff
-     function Gw(ww, Pw, Uw, Dw) {
-       const uw = [];
-       ww.isBanned && uw.push({
-         tone: "warning",
-         text: Dw("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: jw
-       } = ww;
-       if (null === ww.brokenError || jw && !jw.error || uw.push({
-           tone: "warning",
-           text: Dw("shaderPackListing:ownerBroken"),
-           detail: ww.brokenError
-         }), null !== jw && void 0 !== jw && jw.error) uw.push({
-         tone: "warning",
- ... (21 more removed lines; see GitHub link above)
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L718-L720` → after: `L3237-L4178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L3237-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L3237-L4178) · [Before (L718-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L718-L720)

```diff
-     function vw(ww) {
-       return Math.max(1, Math.round(ww / 1024))
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (926 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L722-L724` → after: `L4180-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4180-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4180-L4432) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L722-L724)

```diff
-     function Cw(ww, Pw, Uw) {
-       return ww instanceof Dw.d && ww.errorMessageForUser ? ww.errorMessageForUser : Pw(Uw)
-     }
+ type ClientOptions = {
+ 		canChange: boolean
+ 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
+ 		blockReach: number
+ 		ezBridging: boolean
+ 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezBridgingGrowMs: number
+ 		ezTowering: boolean
+ 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezToweringGrowMs: number
+ 		speedMultiplier: number
+ 		crouchingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		walkingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		runningSpeed: number
+ ... (237 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L726-L739` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4434) · [Before (L726-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L726-L739)

```diff
-   9657: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw,
-       i: () => Qw,
-       k: () => tw
-     });
-     var Fw = Uw(5696),
-       Dw = Uw(9659),
-       uw = Uw(9664),
-       jw = Uw(5770),
-       pw = Uw(836);
-     const ow = 100,
-       Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
+   7812: (OO, DO, MO) => {
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L825-L830` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4437) · [Before (L825-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L825-L830)

```diff
-         headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
-         ok: 0 === Pw.length,
-         errors: Pw.slice(0, ow),
-         moreErrors: Math.max(0, Pw.length - ow),
-         offInStrict: Uw.offInStrict,
-         warnings: Uw.warnings
+         notAfter: OO
```

#### 32. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L836-L846` → after: `L4441-L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4441-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4441-L4443) · [Before (L836-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L836-L846)

```diff
-       A: () => uw,
-       E: () => pw,
-       F: () => jw,
-       G: () => Fw,
-       H: () => ew,
-       J: () => Kw,
-       N: () => aw,
-       O: () => tw,
-       Q: () => Lw,
-       e: () => Ew,
-       i: () => gw,
+       c: () => kO,
+       d: () => aO,
+       h: () => uO,
```

#### 33. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L848` → after: `L4445-L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4445-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4445-L4447) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L848)

```diff
-       o: () => Qw,
+       l: () => SO,
+       m: () => HO,
+       n: () => IO,
```

#### 34. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L850-L854` → after: `L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4449) · [Before (L850-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L850-L854)

```diff
-       s: () => hw,
-       t: () => lw,
-       u: () => ow,
-       y: () => Dw,
-       z: () => Aw
+       s: () => LO
```

#### 35. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L856-L874` → after: `L4451-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4451-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4451-L4452) · [Before (L856-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L856-L874)

```diff
-     const Fw = ["forest", "desert", "water", "night", "cave"];
-     const Dw = {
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
-       uw = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const SO = TO("\\w$."),
+       HO = TO("\\w.,");
```

#### 36. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L876-L877` → after: `L4454-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4454-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4454-L4455) · [Before (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L876-L877)

```diff
-     function Lw(ww, Pw) {
-       return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
+     function IO(OO) {
+       return DO => kO(DO, OO)
```

#### 37. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L884-L886` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4459) · [Before (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L884-L886)

```diff
-       const Pw = ww,
-         Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
-       return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof … [truncated]
+       return DO => !OO.test(DO.input.slice(0, DO.index))
```

#### 38. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L890-L896` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4463) · [Before (L890-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L890-L896)

```diff
-       return {
-         apiVersion: Pw.apiVersion,
-         name: ww.name,
-         author: ww.ownerName,
-         description: ww.description || null,
-         keepCircleShadows: !0 === Pw.keepCircleShadows
-       }
+       return OO.index > 0 && new RegExp(`[${DO}]`).test(OO.input[OO.index - 1])
```

#### 39. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L901-L902` → after: `L4466-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4466-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4466-L4497) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L901-L902)

```diff
-     function gw(ww) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
+     function aO(OO, DO, MO) {
+       return function(OO) {
+         return void 0 !== OO && "function" !== typeof OO
+       }(MO) ? function(OO, DO, MO) {
+         const TO = DO.flags.replace(/[gy]/g, ""),
+           SO = new RegExp(`[^${MO}](?:${DO.source})`, `${TO}g`),
+           HO = [],
+           IO = MO => {
+             const TO = MO.index + MO[0].length;
+             return ("" === MO[0] ? gO(OO, DO, TO) : TO) - 1
+           },
+           uO = new RegExp(`(?:${DO.source})`, `${TO}y`).exec(OO);
+         if (uO) {
+           if (HO.push(uO), !DO.global) return HO;
+           SO.lastIndex = IO(uO)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L907-L909` → after: `L4500-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4500-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4500-L4504) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L907-L909)

```diff
-     function sw(ww) {
-       var Pw;
-       return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
+     function QO(OO, DO, MO, TO) {
+       let SO = "",
+         HO = 0;
+       for (const IO of aO(OO, DO, MO)) SO += OO.slice(HO, IO.index) + TO(IO), HO = IO.index + IO[0].length;
+       return SO + OO.slice(HO)
```

#### 41. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L912-L913` → after: `L4507-L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4507-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4507-L4511) · [Before (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L912-L913)

```diff
-     function aw(ww, Pw) {
-       return `shaderPacks/${ww}/${Pw}.json`
+     function LO(OO, DO, MO) {
+       const TO = [];
+       let SO = 0;
+       for (const HO of aO(OO, DO, MO)) TO.push(OO.slice(SO, HO.index)), SO = HO.index + HO[0].length;
+       return [...TO, OO.slice(SO)]
```

#### 42. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L916-L917` → after: `L4514-L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4514-L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4514-L4516) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L916-L917)

```diff
-     function Aw(ww, Pw, Uw, Fw) {
-       return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
+     function gO(OO, DO, MO) {
+       var TO;
+       return MO + (DO.unicode && (null !== (TO = OO.codePointAt(MO)) && void 0 !== TO ? TO : 0) > 65535 ? 2 : 1)
```

#### 43. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L919-L921` → after: `L4518-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4518-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4518-L4522) · [Before (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L919-L921)

```diff
- 
-     function lw(ww, Pw, Uw, Fw) {
-       return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
+   },
+   55618: OO => {
+     function DO(OO) {
+       var DO = new Error("Cannot find module '" + OO + "'");
+       throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 44. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L923` → after: `L4524-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4524-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/140.js#L4524-L4533) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/140.js#L923)

```diff
-   }
+     DO.keys = () => [], DO.resolve = DO, DO.id = 55618, OO.exports = DO
+   },
+   55565: () => {},
+   55609: () => {},
+   55597: () => {},
+   55620: () => {},
+   55603: () => {},
+   55600: () => {},
+   55590: () => {},
+   55615: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   38167: (ww, Pw, Uw) => {
+   10015: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L6)

```diff
-       startHarnessShaderPack: () => tw
+       b: () => gO,
+       e: () => zO,
+       h: () => LO,
+       j: () => EO
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L16` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L11-L36) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L8-L16)

```diff
-     var Fw = Uw(7877),
-       Dw = Uw(5739),
-       uw = Uw(5715),
-       jw = Uw(9641),
-       pw = Uw(5732),
-       ow = Uw(5685),
-       Lw = Uw(5770),
-       Kw = Uw(9657);
-     async function tw(ww, Pw) {
+     var TO = MO(63),
+       SO = MO(7822),
+       HO = MO(1989),
+       IO = MO(7815),
+       uO = MO(10020),
+       kO = MO(1410);
+     const aO = "shaderPackListingView",
+       QO = "shaderPackListingFilterOpen";
+ 
+     function LO() {
+       var OO;
+       const [DO, MO] = (0, uO.c)(aO, SO.G[0]);
+       return [null !== (OO = SO.G.find((OO => OO === DO))) && void 0 !== OO ? OO : SO.G[0], MO]
+     }
+ 
+     function gO() {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L18-L63` → after: `L38-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L38-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L38-L56) · [Before (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L18-L63)

```diff
-         stored: Uw,
-         info: tw
-       } = await async function(ww, Pw) {
-         const Uw = await async function(ww) {
-           const Pw = await fetch(ww);
-           if (!Pw.ok) throw new Error(`Couldn't fetch the shader pack at ${ww}: HTTP ${Pw.status}`);
-           const Uw = await Pw.json();
-           if (!(0, Fw.o)(Uw)) throw new Error(`The shader pack at ${ww} isn't a shader pack listing source`);
-           return Uw
-         }(ww);
-         if (!(0, pw.i)(Uw.apiVersion)) throw new Error(`The pack is for shader pack API version ${Uw.apiVersion}; this build runs version ${pw.d}`);
-         const ow = {
-             manifest: {
-               apiVersion: Uw.apiVersion,
-               name: Uw.name,
-               author: Uw.author,
- ... (30 more removed lines; see GitHub link above)
+         userContext: OO,
+         isUserContextUpdating: DO
+       } = (0, kO.d)(), [MO, SO] = (0, TO.useState)(null), IO = (0, TO.useRef)(new Set);
+ 
+       function uO(OO, DO) {
+         SO((MO => {
+           const TO = new Set(MO);
+           return DO ? TO.add(OO) : TO.delete(OO), TO
+         }))
+       }
+       return (0, TO.useEffect)((() => {
+         if (DO) return;
+         let MO = !1;
+         return HO.d.getFavouriteShaderPacks(OO).then((OO => {
+           MO || SO(new Set(OO))
+         })).catch((OO => {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L65-L70` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L58-L68) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L65-L70)

```diff
-         return {
-           stored: {
-             ...ow,
-             validation: hw
-           },
-           info: tw
+       }), [OO, DO]), {
+         isFavourite: OO => null === MO ? null : MO.has(OO),
+         toggle: function(DO) {
+           if (null === MO || IO.current.has(DO)) return;
+           IO.current.add(DO);
+           const TO = !MO.has(DO);
+           uO(DO, TO), (TO ? HO.d.favouriteShaderPack(OO, DO) : HO.d.unfavouriteShaderPack(OO, DO)).catch((OO => {
+             console.error("Failed to change a favourite shader pack", OO), uO(DO, !TO)
+           })).finally((() => {
+             IO.current.delete(DO)
+           }))
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L90` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L73) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L90)

```diff
-   9657: (ww, Pw, Uw) => {
+   7815: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L94-L213` → after: `L308-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L308-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L308-L311) · [Before (L94-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L94-L213)

```diff
-       k: () => tw
-     });
-     var Fw = Uw(5696),
-       Dw = Uw(9659),
-       uw = Uw(9664),
-       jw = Uw(5770),
-       pw = Uw(836);
-     const ow = 100,
-       Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Kw(ww) {
-       var Pw;
-       const Uw = null !== (Pw = ww.warnings) && void 0 !== Pw ? Pw : [],
-         Fw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Lw.some((Pw => ww.message.includes(Pw))) && Uw.some((Pw => Pw.file === ww.file && Pw.line === ww.line))));
-       return Fw ? {
-         forWarnings: Fw,
- ... (104 more removed lines; see GitHub link above)
+       j: () => xO,
+       l: () => zO,
+       n: () => CO,
+       p: () => EO,
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L215-L218` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L313-L314) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L215-L218)

```diff
-       t: () => lw,
-       u: () => ow,
-       y: () => Dw,
-       z: () => Aw
+       w: () => kO,
+       y: () => SO
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L266` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L362) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L277` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L373) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L277)

```diff
-       return `shaderPacks/${ww}/${Pw}.json`
+       return `shaderPacks/${OO}/${DO}.json`
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L281` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L377) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L281)

```diff
-       return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
+       return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L285` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/141.js#L381) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/141.js#L285)

```diff
-       return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
+       return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142, 193];
+ export const ids = [142];
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L4-L7)

```diff
-   43609: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ew,
-       installListedShaderPack: () => tw
+   44709: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       ShaderPackCategory: () => kD
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L27` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L8-L33) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L9-L27)

```diff
-     var Fw = Uw(7877),
-       Dw = Uw(5739),
-       uw = Uw(1538),
-       jw = Uw(9641),
-       pw = Uw(5732),
-       ow = Uw(5724),
-       Lw = Uw(9664),
-       Kw = Uw(9657);
-     async function tw(ww) {
-       const Pw = await (0, jw.loadPageShaderPackCompiler)();
-       if (null === Pw) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Uw = await ew(ww, Pw);
-       return "failed" === Uw.kind ? Uw : await (0, Lw.saveShaderPack)(Uw.stored, Pw) ? ((0, ow.h)(), Uw) : {
- ... (3 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1940),
+       HO = MO(1489),
+       IO = MO(96),
+       uO = MO(10060),
+       kO = MO(964),
+       aO = MO(5667),
+       QO = MO(10096),
+       LO = MO(10081),
+       gO = MO(5689),
+       zO = MO(10088),
+       EO = MO(5691),
+       PO = MO(5711),
+       xO = MO(7815),
+       XO = MO(10098),
+       pO = MO(10125),
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L29-L45` → after: `L35-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L35-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L35-L98) · [Before (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L29-L45)

```diff
-     async function ew(ww, Pw) {
-       const Uw = await async function(ww) {
-         let {
-           packId: Pw,
-           sourceHash: Uw
-         } = ww;
-         try {
-           const ww = await fetch(`${uw.clientSideServerUrls.s3Url}/${(0,Fw.N)(Pw,Uw)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ww.ok) return console.error(`Failed to download shader pack ${Pw} (${ww.status})`), null;
-           const Dw = await ww.json();
-           return "object" !== typeof Dw || null === Dw ? (console.error(`Shader pack ${Pw}'s source isn't an object`), null) : Dw
-         } catch (Dw) {
- ... (1 more removed lines; see GitHub link above)
+ 
+     function AO(OO, DO, MO) {
+       return "low" === OO && KO.d && (MO || null !== DO && (0, KO.g)(DO))
+     }
+ 
+     function RO(OO, DO) {
+       return OO ? "checking" : !1 === DO ? "noWebGpu" : "unchecked"
+     }
+ 
+     function jO(OO, DO) {
+       const MO = (0, QO.storedPackOutcome)(OO, DO);
+       return "none" !== MO.kind || "noCompiler" === MO.reason || "presetOff" === MO.reason && null !== OO && null !== DO && (0, QO.shaderPackNeedsCheck)(OO, DO)
+     }
+     var eO = MO(1386);
+     const yO = {
+       none: {
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47-L51` → after: `L100-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L100-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L100-L125) · [Before (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L47-L51)

```diff
-       }(ww);
-       if (null === Uw) return {
-         kind: "failed",
-         reason: "download"
-       };
+       }));
+       return (0, eO.jsx)(wO.c, {
+         className: "ShaderPackChoices",
+         options: aO,
+         value: DO,
+         onChange: MO,
+         ariaLabel: kO("settingsMenu:shaderPack")
+       })
+     }
+     var YO = MO(10051),
+       WO = MO(2014),
+       fO = MO(2005),
+       NO = MO(13),
+       lO = MO(2601),
+       dO = MO(2146),
+       qO = MO(102),
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L53-L54` → after: `L127-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L127-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L127-L157) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L53-L54)

```diff
-         apiVersion: jw,
-         keepCircleShadows: ow
+         pathname: OO,
+         search: DO
+       } = (0, WO.s)();
+       return function() {
+         let MO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${OO}${DO}`;
+         (0, xO.L)(MO), (0, dO.i)()
+       }
+     }
+ 
+     function JO(OO) {
+       const DO = cO(),
+         MO = (0, fO.useNavigatePreserveSearch)(),
+         SO = (0, TO.useRef)(!1);
+       return TO => {
+         if ("newTab" !== OO) return "inPlace" === OO ? (DO(), void MO(TO)) : void(SO.current || (SO.current = !0, async function() {
+           const OO = "shaderPackListing:leaveGameToBrowse";
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L56-L68` → after: `L159-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L159-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L159-L205) · [Before (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L56-L68)

```diff
-       if (!(0, pw.i)(jw)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const tw = (0, Dw.q)(Uw.files);
-       if ("string" === typeof tw) return console.error(`A listed shader pack breaks the pack rules: ${tw}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const ew = await (0, Kw.k)(Pw, tw);
-       if (!1 === (null === ew || void 0 === ew ? void 0 : ew.ok)) return {
-         kind: "failed",
-         reason: "errors"
+       const SO = rO(),
+         HO = cO(),
+         IO = JO(SO);
+       return "leaveGame" === SO ? (0, eO.jsx)("a", {
+         className: MO,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           IO(DO)
+         },
+         onKeyDown: OO => {
+           "Enter" === OO.key && OO.target === OO.currentTarget && (OO.preventDefault(), IO(DO))
+         },
+         children: TO
+       }) : (0, eO.jsx)(fO.LinkPreserveSearch, {
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L70-L73` → after: `L207-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L207-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L207-L277) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L70-L73)

```diff
-       const Qw = {
-         manifest: (0, Fw.s)(ww, {
-           apiVersion: jw,
-           keepCircleShadows: ow
+ 
+     function GO(OO, DO, MO) {
+       const TO = void 0 !== DO.preset ? bO[OO] : void 0;
+       return void 0 !== TO ? TO : "failed" === OO && MO ? "shaderPack:notThisBrowser" : "failedRecheck" === OO && DO.listing ? "shaderPack:statusFailedRecheckListed" : VO[OO]
+     }
+ 
+     function nO(OO) {
+       var DO, MO;
+       let {
+         stored: TO,
+         checking: SO,
+         webGpuUsable: HO,
+         changePending: IO,
+         compiler: uO,
+         t: kO
+       } = OO;
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L75-L82` → after: `L279-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L279-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L279-L391) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L75-L82)

```diff
-         files: tw
-       };
-       return {
-         kind: "loaded",
-         stored: (0, Lw.toStoredShaderPack)(Qw, ew, {
-           packId: ww.packId,
-           sourceHash: ww.sourceHash
-         })
+         children: ["ready" === SO && (0, eO.jsx)(oO.b, {
+           name: "circle-check"
+         }), TO(VO[SO])]
+       })
+     }
+     var DD = MO(1960),
+       MD = MO(1035);
+ 
+     function TD(OO) {
+       let {
+         pack: DO,
+         keptAside: MO,
+         removeDisabled: TO,
+         pY: HO,
+         paused: IO,
+         t: uO,
+ ... (97 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L86` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L547) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L86)

```diff
-   55343: (ww, Pw, Uw) => {
+   10042: (OO, DO, MO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L88` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L549-L550) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L88)

```diff
-       followListingUpdates: () => hw
+       d: () => uO,
+       g: () => kO
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L90-L177` → after: `L552-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L552-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L552-L712) · [Before (L90-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L90-L177)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(18),
-       uw = Uw(1998),
-       jw = Uw(1462),
-       pw = Uw(9641),
-       ow = Uw(5732),
-       Lw = Uw(5724),
-       Kw = Uw(43609),
-       tw = Uw(9664),
-       ew = Uw(5749);
-     const Qw = ["apiVersion", "invalid", "errors"];
-     async function hw(ww, Pw) {
-       const Uw = await jw.userContextManager.getCurrentUserContext(),
-         hw = await uw.e.getShaderPackVersions(Uw, [Pw.packId]),
-         Ew = function(ww, Pw, Uw) {
-           var Fw;
- ... (72 more removed lines; see GitHub link above)
+     var TO = MO(1844),
+       SO = MO(7937),
+       HO = MO(1386);
+     const IO = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function uO(OO) {
+       let {
+         diagnostics: DO,
+         more: MO = 0,
+ ... (145 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L180-L181` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/142.js#L715) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/142.js#L180-L181)

```diff
-       }(ww, Pw, Ew, gw);
-       return void 0 === Ww || (await (0, tw.replaceShaderPack)(ww, Ww, gw) ? (null !== Ww && Ww.files === ww.files || (0, Lw.h)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, ew.g)( … [truncated]
+       }
```
