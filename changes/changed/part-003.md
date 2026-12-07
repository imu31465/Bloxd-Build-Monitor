# Changed — Bundle Modifications Report (Part 003 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `3 / 82` (**280** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 12. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L79-L80` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L123-L124) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L79-L80)

```diff
-     function qs(ss) {
-       return !!ss.iconElement || !!ss.faIcon
+     function Jb(bb, Lb) {
+       return bb === `function ${Lb}() { [native code] }` || bb === `function ${Lb}() {\n    [native code]\n}`
```

#### 13. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L83-L104` → after: `L131-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L131-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L131-L162) · [Before (L83-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L83-L104)

```diff
-     function fs(ss) {
-       var Cs;
-       let {
-         items: ts,
-         link: ks,
-         onClick: os,
-         selectedItemId: Es,
-         className: fs,
-         padStartsOnTab: Hs = !0
-       } = ss;
-       const {
-         t: Ts
-       } = (0, zs.F)(), Ms = (0, xs.k)(), ws = [];
-       for (const Ps of ts) {
-         var Xs;
-         const ss = ws[ws.length - 1];
- ... (6 more removed lines; see GitHub link above)
+     function ob(bb, Lb, Qb) {
+       if (Mb === pb && zb === lb && ! function() {
+           const bb = xb;
+           return gb >= ib && (Pb(Xb, wb, [bb]), gb = 0), bb[gb++] < 256 / kb
+         }()) return function(bb, Lb, Qb) {
+         return Pb(bb, Lb, Qb ?? 0)
+       }(...arguments);
+       if (Mb === eb || zb === Nb) return Sb(bb, Lb, Qb);
+       let Yb;
+       Mb = eb;
+       try {
+         zb === ab && (zb = sb, zb = function() {
+           const bb = Sb(Vb, Sb, []);
+           if (Jb(bb, "apply")) return Nb;
+           if (null === Sb(Hb, /\(\.\.\.arguments\)/, [bb]) && null === Sb(Hb, /^function\s*\(\.\.\.[\w$]+\)/, [bb])) return Nb;
+           if ("function" !== typeof Tb || "function" !== typeof rb || "function" !== typeof fb || "function" !== typeof mb || "function" !== typeof Ab || "function" !== typeof Xb || "function" !== typeof Fb || !Jb(Sb(Vb, rb, []), "call") || !Jb(Sb(Vb, fb, []), "apply") || !Jb(Sb( … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L106-L163` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L164) · [Before (L106-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L106-L163)

```diff
-       const Ss = Ms && ts.every(qs);
-       return (0, Ds.jsxs)("div", {
-         className: Ps()("MenuSideBarBody", fs),
-         "data-pad-tabs": "2",
-         children: [ws.map(((ss, Cs) => {
-           var ts;
-           return (0, Ds.jsxs)("div", {
-             className: "MenuSideBarSection",
-             children: [ss.title && (0, Ds.jsx)("div", {
-               className: "MenuSideBarSectionTitle",
-               children: Ts(ss.title)
-             }), ss.items.map((ss => {
-               var Cs;
-               const ts = qs(ss);
-               return (0, Ds.jsxs)("div", {
-                 "data-pad-tab": !0,
- ... (42 more removed lines; see GitHub link above)
+       return Mb = pb, Yb
```

#### 15. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L165` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L166) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L165)

```diff
-     var Hs = ts(6018);
+     let jb = Sb;
```

#### 16. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L167-L205` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L168-L169) · [Before (L167-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L167-L205)

```diff
-     function Ts(ss) {
-       let {
-         columnRef: Cs,
-         shown: ts = !0,
-         ...os
-       } = ss;
-       const Es = (0, ks.useRef)(null),
-         {
-           before: zs,
-           after: hs
-         } = (0, Hs.e)(Es, "y");
-       return (0, ks.useLayoutEffect)((() => {
-         const ss = Es.current,
-           Cs = ss.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!Cs || 0 === ss.clientHeight) return;
-         const ts = parseFloat(getComputedStyle(ss).scrollPaddingTop) || 0,
- ... (23 more removed lines; see GitHub link above)
+     function Ib() {
+       return (jb === Sb ? 0 : 3) + Mb
```

#### 17. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L221-L227` → after: `L172-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L172-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L172-L222) · [Before (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L221-L227)

```diff
-     function Bs(ss) {
-       let {
-         setApplySettingsCallback: Cs
-       } = ss;
-       const {
-         clientEscMenuOptions: ts
-       } = (0, as.j)(["clientEscMenuOptions"]), [os, Es] = (0, ks.useState)(!1), [Ps, Os] = (0, ks.useState)(!1), [zs, hs] = (0, ks.useState)(6400), [xs, qs] = (0, ks.useState)(3600), [fs, Hs] = (0, ks.useState)(!1), [Ts, Ms] = (0, ks.useState)(!1);
+     function Eb() {
+       const bb = Ib();
+       return jb = Sb, bb
+     }
+ 
+     function Ob(bb) {
+       jb = bb >= 3 ? ob : Sb, Mb = bb % 3
+     }
+     const Bb = Function.prototype.toString,
+       hb = Object.getOwnPropertyDescriptor,
+       tb = Object.prototype.hasOwnProperty,
+       Cb = RegExp.prototype.exec,
+       qb = TextEncoder.prototype.encodeInto,
+       ub = String.prototype.startsWith,
+       cb = Number.prototype.toString,
+       yb = WeakMap.prototype.get,
+ ... (35 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L229-L241` → after: `L224-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L224-L230) · [Before (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L229-L241)

```diff
-       function ws(ss) {
-         const Cs = "screenshot" === ss ? Os : Es;
-         Cs(!0);
-         const ts = fs ? "normals" : Ts ? "depth" : null;
-         Fs.devTools.downloadScene(ss, {
-           width: zs,
-           height: xs,
-           colouring: ts
-         }).catch((ss => {
-           console.error("Couldn't download the scene", ss)
-         })).finally((() => {
-           Cs(!1)
-         }))
+     function GL(bb, Lb, Qb) {
+       return {
+         code: bb,
+         holder: Lb,
+         key: Qb,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Qb}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 19. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L365-L383` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L234-L235) · [Before (L365-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L365-L383)

```diff
-     function ms(ss) {
-       let {
-         until: Cs,
-         className: ts
-       } = ss;
-       const {
-         t: ks,
-         selectedLanguage: os
-       } = (0, zs.F)(), Es = new Date(Cs).toLocaleDateString((0, zs.q)(os.code, Ns), {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       });
-       return (0, Ds.jsx)("span", {
-         className: ts,
-         children: ks(Ns, {
- ... (3 more removed lines; see GitHub link above)
+     function TL() {
+       return XL
```

#### 20. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L385-L389` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L237-L238) · [Before (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L385-L389)

```diff
-     var sC = ts(692),
-       CC = ts(4983),
-       tC = ts(1636),
-       kC = ts(4117),
-       oC = ts(4980);
+     const kL = XL?.Instance.prototype,
+       iL = XL?.Memory.prototype;
```

#### 21. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L391-L403` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L240-L241) · [Before (L391-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L391-L403)

```diff
-     function EC(ss) {
-       let {
-         preview: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)(), ks = (0, oC.c)(Cs, "store:retiredRankRefundText");
-       return (0, Ds.jsx)(Ds.Fragment, {
-         children: ts("store:retiredRankRefundText", {
-           time: ks,
-           amount: Cs.premiumCurrency.toLocaleString()
-         })
-       })
+     function aL() {
+       return iL
```

#### 22. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L407-L417` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L251-L254) · [Before (L407-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L407-L417)

```diff
-       tC.NotificationProvider.showAlertPopup({
-         title: ss,
-         textOpts: Cs,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
-     }
- 
-     function OC(ss, Cs, ts) {
-       const ks = Cs instanceof sC.b ? Cs.errorMessageForUser : null;
-       null === ks && console.error(`Retired rank refund: ${ss} failed:`, Cs), PC(null !== ks && void 0 !== ks ? ks : ts)
+       for (let Qb = bb; void 0 !== Qb && null !== Qb; Qb = FL(Qb)) {
+         const bb = VL(Qb, Lb);
+         if (bb) return bb
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L421-L464` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L312-L317) · [Before (L421-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L421-L464)

```diff
-       let {
-         className: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)(), [os, Es] = (0, ks.useState)(!1);
-       return (0, Ds.jsx)(ps.d, {
-         className: Cs,
-         loading: os,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           Es(!0), async function() {
-             let ss;
-             try {
- ... (28 more removed lines; see GitHub link above)
+       let Lb;
+       try {
+         const Qb = AL(globalThis, bb);
+         Lb = "function" === typeof Qb ? Qb.prototype : void 0
+       } catch {}
+       return () => Lb
```

#### 24. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L478-L479` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L320-L321) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L478-L479)

```diff
-     function TC(ss, Cs) {
-       return null !== Cs && void 0 !== Cs ? Cs : xC.n[ss]
+     function PL(bb, Lb, Qb) {
+       return Qb.map((Qb => GL(bb, Lb, Qb)))
```

#### 25. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L483-L493` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L334) · [Before (L483-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L483-L493)

```diff
-       let {
-         store: ts,
-         managementUrl: ks
-       } = ss;
-       if (!(0, xC.j)(ts)) return null;
-       return {
-         store: ts,
-         url: ts === Cs || !(0, DC.c)(Cs) ? TC(ts, ks) : null
-       }
-     }
-     async function wC() {
+       const Qb = Eb();
```

#### 26. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L495-L513` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L336-L338) · [Before (L495-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L495-L513)

```diff
-         return function(ss) {
-           const Cs = new Map;
-           for (const {
-               store: ts,
-               status: ks,
-               autoRenewStatus: os,
-               managementUrl: Es
-             }
-             of Object.values(ss.subscriptions)) !(0, xC.j)(ts) || (0, xC.k)(ks) || "willNotRenew" === os || Cs.has(ts) || Cs.set(ts, TC(ts, Es));
-           return Array.from(Cs, (ss => {
-             let [Cs, ts] = ss;
-             return {
-               store: Cs,
-               managementUrl: ts
-             }
-           }))
- ... (3 more removed lines; see GitHub link above)
+         jb(mL, pL, [bb, Lb])
+       } finally {
+         Ob(Qb)
```

#### 27. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L523-L531` → after: `L342-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L342-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L342-L348) · [Before (L523-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L523-L531)

```diff
-     function lC(ss, Cs, ts) {
-       const ks = Ys.r[(0, Ys.l)(Ys.r, Cs)],
-         os = void 0 === ks ? void 0 : (0, AC.b)(ss.entitlements, ks.entitlementId);
-       return void 0 === os || null === os.expiresAt || (0, xC.f)(os) <= ts ? null : os.willRenew && null === os.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(os.expiresAt, ts)
-       } : {
-         renews: !1,
-         at: (0, xC.f)(os)
+     function oL(bb) {
+       try {
+         const Lb = GQ(bb),
+           Qb = jb(fL, pL, [Lb]);
+         return QQ(Qb, bb) ? jL(bb, !0) : `${jL(bb,!1)}${db(Qb??Lb)}`
+       } catch {
+         return `${jL(bb,!1)}${db(void 0)}`
```

#### 28. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L541-L555` → after: `L352-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L352-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L352-L357) · [Before (L541-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L541-L555)

```diff
-     function aC() {
-       (0, SC.g)({
-         titleKey: "payments:logInToManageSubscription"
-       })
-     }
-     async function FC() {
-       try {
-         var ss;
-         const {
-           offering: Cs
-         } = await (0, fC.getBillingClient)().getOfferings((0, ds.m)(Ys.g.id).placementId);
-         return null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.packages.find(VC.isPricedPackage)) && void 0 !== ss ? ss : null
-       } catch (Cs) {
-         return console.warn("Billing: loading the rank plan's price failed:", Cs), null
-       }
+     function jL(bb, Lb) {
+       let {
+         code: Qb,
+         key: Yb
+       } = bb;
+       return `wh:${Qb}${Lb?"-dbg":""}:${Yb}`
```

#### 29. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L559-L607` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L361-L365) · [Before (L559-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L559-L607)

```diff
-       const {
-         userContext: Cs
-       } = (0, ws.b)(), {
-         superRankInfo: ts
-       } = Cs, os = (0, pC.usePurchasesAllowed)(), Es = (0, Is._c)(ts), Ps = ss && os && (Es || Cs.ranksMayChange), [Os, zs] = (0, ks.useState)(null), [hs, ps] = (0, ks.useState)(!1), [xs, Ds] = (0, ks.useState)(!1), [qs, fs] = (0, ks.useState)(null);
-       (0, ks.useEffect)((() => {
-         if (!Ps) return;
-         let ss = !1;
-         const ts = () => {
-           Promise.all([(0, fC.getBillingClient)().getSubscriptions(), FC()]).then((ts => {
-             let [ks, os] = ts;
-             ss || (zs({
-               for: Cs,
-               answer: ks,
-               pkg: os
-             }), ps(!1))
- ... (33 more removed lines; see GitHub link above)
+       return Object.values(eL).flatMap((Lb => Lb.map((Lb => jL(Lb, bb)))))
+     }
+     const EL = new Set(IL(!0)),
+       OL = new Set([...IL(!1), ...EL]),
+       BL = jL(gL, !1);
```

#### 30. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L609-L611` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L367-L369) · [Before (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L609-L611)

```diff
-       function Ts() {
-         return !(0, pC.sessionActsForAccount)(Cs) && (aC(), !0)
-       }
+     function hL(bb) {
+       KL = eL[bb]
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L613-L653` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L371-L376) · [Before (L613-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L613-L653)

```diff
-       function Ms(ss) {
-         ss instanceof XC.b && "loginRequired" === ss.code ? aC() : fs(function(ss) {
-           return ss instanceof XC.b && "storeUnavailable" === ss.code ? (console.warn("Billing: the store didn't take a subscription change:", ss), "store:subscriptionStoreUnavailable") : ss instanceof XC.b && "subscriptionActionUnavailable" === ss.code ? (console.warn("Billing:  … [truncated]
-         }(ss))
-       }
-       return {
-         subscription: Hs,
-         loadFailed: Ps && Es && hs,
-         busy: xs,
-         errorKey: qs,
-         change: async function(ss, ts) {
-           if (null === Hs || xs || Ts()) return;
-           if (void 0 !== ts && !await ts()) return;
-           Ds(!0), fs(null);
-           const ks = (0, fC.getBillingClient)();
-           try {
- ... (25 more removed lines; see GitHub link above)
+     function tL(bb) {
+       const Lb = Eb();
+       try {
+         return CL(bb) || CL(bL(bb))
+       } finally {
+         Ob(Lb)
```

#### 32. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L658-L663` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L380-L381) · [Before (L658-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L658-L663)

```diff
-     function cC(ss, Cs) {
-       return new Date(ss).toLocaleDateString(Cs, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+     function CL(bb) {
+       return jb(rL, OL, [bb])
```

#### 33. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L667-L769` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L385) · [Before (L667-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L667-L769)

```diff
-       var Cs;
-       let {
-         showing: ts,
-         className: ks
-       } = ss;
-       const {
-         t: os,
-         selectedLanguage: Es
-       } = (0, zs.F)(), {
-         subscription: hs,
-         loadFailed: xs,
-         busy: qs,
-         errorKey: fs,
-         change: Hs,
-         openManagePage: Ts
-       } = BC(ts);
- ... (87 more removed lines; see GitHub link above)
+       return new Set(xL.filter((Lb => Lb.tier === bb)).map((bb => `wh:${bb.code}`)))
```

#### 34. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L771-L772` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L387-L390) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L771-L772)

```diff
-     var RC = ts(3432),
-       LC = ts(4124);
+     const uL = qL("punished"),
+       cL = !1,
+       yL = new Set(LL.b),
+       WL = qL("weighted");
```

#### 35. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L775-L808` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L393-L397) · [Before (L775-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L775-L808)

```diff
-       const {
-         t: Cs,
-         selectedLanguage: ts
-       } = (0, zs.F)(), {
-         userContext: os
-       } = (0, ws.b)(), {
-         superRankInfo: Es
-       } = os, Ps = (0, pC.usePurchasesAllowed)(), Os = ss && ((0, Is._c)(Es) || os.ranksMayChange) && Ps, {
-         accountId: hs,
-         data: ps
-       } = (0, LC.h)(vC.c, Os);
-       if ((0, ks.useEffect)((() => {
-           if (Os) return vC.c.watchAccount(), uC.b.addRefetchListener("billing", ((ss, Cs) => {
-             "reconnected" === ss ? vC.c.refreshAfterReconnect(Cs) : vC.c.refresh()
-           }))
-         }), [Os]), !Os || !(0, Is._c)(Es) || null === ps || hs !== os.whamm) return null;
- ... (18 more removed lines; see GitHub link above)
+       const Lb = Eb();
+       try {
+         return ZL(bL(bb))
+       } finally {
+         Ob(Lb)
```

#### 36. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L818-L871` → after: `L402-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L402-L406) · [Before (L818-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L818-L871)

```diff
-       let {
-         showing: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)(), {
-         data: ks,
-         failed: os
-       } = (0, LC.h)(iC.d, Cs);
-       return 0 === (null === ks || void 0 === ks ? void 0 : ks.length) || null === ks && !os ? null : (0, Ds.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
-         children: [(0, Ds.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: ts("paymentHistory:title")
-         }), null === ks && os && (0, Ds.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
- ... (38 more removed lines; see GitHub link above)
+       const Lb = Eb();
+       try {
+         return bL(bb)
+       } finally {
+         Ob(Lb)
```

#### 37. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L873` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L408) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L873)

```diff
-     };
+     }
```

#### 38. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L876-L908` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L411) · [Before (L876-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L876-L908)

```diff
-       let {
-         warning: Cs,
-         subscriptions: ts
-       } = ss;
-       const {
-         t: ks
-       } = (0, zs.F)();
-       return null !== ts && 0 === ts.length ? (0, Ds.jsx)(Ds.Fragment, {
-         children: ks(Cs)
-       }) : (0, Ds.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [ks(Cs), null === ts && (0, Ds.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: ks("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== ts && (0, Ds.jsxs)(Ds.Fragment, {
-           children: [(0, Ds.jsx)("div", {
- ... (17 more removed lines; see GitHub link above)
+       return jb(rL, WL, [bb])
```

#### 39. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L912-L931` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L415-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L415-L420) · [Before (L912-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L912-L931)

```diff
-       let {
-         deletion: Cs
-       } = ss;
-       const {
-         t: ts,
-         selectedLanguage: ks
-       } = (0, zs.F)(), os = ss => null === ss ? "" : (0, zs.d)(ks.code, Cs.message, ss, {
-         dateStyle: "medium"
-       });
-       return (0, Ds.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [ts(Cs.message, {
-           date: os(Cs.erasesAt),
-           until: os(Cs.keptUntil),
-           reviewDate: os(Cs.reviewAt)
-         }), (0, Ds.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+       const Lb = Eb();
+       try {
+         return vL(bb)
+       } finally {
+         Ob(Lb)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L936-L1019` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L424) · [Before (L936-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L936-L1019)

```diff
-       let {
-         showing: Cs
-       } = ss;
-       const {
-         userContext: ts,
-         isUserContextUpdating: os
-       } = (0, ws.b)(), {
-         t: Es
-       } = (0, zs.F)(), [Ps, Os] = (0, ks.useState)(!1), [hs, xs] = (0, ks.useState)(null), qs = (0, ks.useRef)(Cs);
-       (0, ks.useEffect)((() => (qs.current = Cs, () => {
-         qs.current = !1
-       })), [Cs]);
-       const fs = os || Ps;
-       return (0, Ds.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
-         children: [(0, Ds.jsxs)(ps.H, {
- ... (68 more removed lines; see GitHub link above)
+       return jb(rL, yL, [bb])
```

#### 41. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1022-L1023` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L427-L428) · [Before (L1022-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1022-L1023)

```diff
-     function tt(ss, Cs) {
-       return (0, cs.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ss ? "auth:deleteAccountLossWarning" : Cs ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     function RL(bb) {
+       return (0, QL.e)(bb) || jb(rL, uL, [bb])
```

#### 42. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1025` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L430-L432) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1025)

```diff
-     async function kt(ss) {
+ 
+     function dL(bb) {
+       const Lb = Eb();
```

#### 43. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1027-L1034` → after: `L434-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L434-L436) · [Before (L1027-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1027-L1034)

```diff
-         const {
-           accountCreatedAt: Cs
-         } = await (0, qC.k)(Qs.e.getPlayerProfile(ss, {
-           lowerCaseName: ss.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== Cs && Date.now() - Cs >= 7 * Is.h
-       } catch (Cs) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Cs), !0
+         return RL(bb) || vL(bb)
+       } finally {
+         Ob(Lb)
```

#### 44. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1042-L1093` → after: `L441-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L441-L446) · [Before (L1042-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1042-L1093)

```diff
-       let {
-         showing: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, zs.F)(), {
-         data: ks,
-         failed: os
-       } = (0, LC.h)(ot.e, Cs), Es = null === ks ? null : (0, ot.f)(ks);
-       return (0, Ds.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, Ds.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: ts("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Es && !os && (0, Ds.jsx)(Vs.b, {}), null === Es && os && (0, Ds.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
- ... (36 more removed lines; see GitHub link above)
+       const Lb = Eb();
+       try {
+         return (0, QL.e)(bb) || cL && RL(bb)
+       } finally {
+         Ob(Lb)
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1095-L1096` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L448-L449) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1095-L1096)

```diff
-     const zt = (0, ks.memo)((function(ss) {
-       var Cs, ts;
+ 
+     function LQ(bb, Lb) {
```

#### 46. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1098-L1099` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L451) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1098-L1099)

```diff
-         showing: os,
-         inGame: Es
+         isGetter: Qb
```

#### 47. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1101-L1421` → after: `L453-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L453-L455) · [Before (L1101-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1101-L1421)

```diff
-       const {
-         t: hs,
-         selectedLanguage: xs
-       } = (0, zs.F)(), {
-         hideSocialLocationFrom: qs
-       } = (0, as.j)(["hideSocialLocationFrom"]), fs = (0, pC.usePurchasesAllowed)(), Hs = (0, QC.l)();
-       (0, hC.j)();
-       const Ts = (0, Ms.e)(),
-         {
-           userContext: Xs,
-           isUserContextUpdating: As
-         } = (0, ws.b)(),
-         [us, ns] = (0, ks.useState)(null !== (Cs = Xs.getPlayerName()) && void 0 !== Cs ? Cs : ""),
-         [vs, Fs] = (0, ks.useState)(null),
-         Bs = (0, Is.Jc)((0, zs.q)(xs.code, "general:timeLeft"), Xs.superRankInfo),
-         Ns = null === (ts = gC(os)) || void 0 === ts ? void 0 : ts.text,
- ... (305 more removed lines; see GitHub link above)
+       const Yb = VL(bb, Qb ? "get" : "value");
+       return void 0 === Yb ? void 0 : Yb.value
+     }
```

#### 48. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1424` → after: `L458-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L458-L462) · [Before (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1424)

```diff
-       return ss ? Cs ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountWarning" : "auth:deleteAccountButtonTitle"
+       let {
+         isConstructor: Qb,
+         native: Yb
+       } = Lb;
+       return "function" === typeof bb && (!(!Qb && jb(SL, bb, ["prototype"])) && null !== jb(HL, Yb, [jb(YL, bb, [])]))
```

#### 49. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1433-L1442` → after: `L465-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L465-L468) · [Before (L1433-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1433-L1442)

```diff
-     function Tt() {
-       const {
-         t: ss
-       } = (0, zs.F)();
-       return (0, qt.g)("localPlayerAlive") ? (0, Ds.jsx)(ft.d, {
-         icon: "camera-alt",
-         title: ss("screenshotMode:title"),
-         sub: ss("screenshotMode:entrySub"),
-         onClick: Ht.f
-       }) : null
+     function YQ(bb, Lb) {
+       return QQ(bb, GL("", (() => {}), Lb, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 50. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1444-L1642` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L470-L471) · [Before (L1444-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1444-L1642)

```diff
-     var Mt = ts(36401);
-     const wt = (0, ks.memo)((function(ss) {
-         let {
-           inGame: Cs
-         } = ss;
-         const {
-           t: ts,
-           selectedLanguage: ks
-         } = (0, zs.F)(), {
-           clientEscMenuOptions: os,
-           showDebugOverlay: Es,
-           isTouchScreen: Ps
-         } = (0, as.j)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Os = (0, Xs.i)("hideCoordinates");
-         let hs = "settingsMenu:showCoordinates",
-           ps = "settingsMenu:showChunkCoordinates";
- 
- ... (183 more removed lines; see GitHub link above)
+     let VQ = null,
+       HQ = null;
```

#### 51. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1644-L1646` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L473) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1644-L1646)

```diff
-       app: "notificationSettings:pushTargetsApp",
-       browser: "notificationSettings:pushTargetsBrowser",
-       msnPlay: "notificationSettings:pushTargetsMsnPlay"
+       __proto__: null
```

#### 52. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1650-L1740` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L481-L485) · [Before (L1650-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1650-L1740)

```diff
-       const {
-         t: ss
-       } = (0, zs.F)(), Cs = (0, vt.e)(), {
-         mobilePushNotificationsCanAsk: ts
-       } = (0, as.j)(["mobilePushNotificationsCanAsk"]), [os, Es] = (0, ks.useState)(null), [Ps, Os] = (0, ks.useState)(!1), [hs, xs] = (0, ks.useState)(null), [qs, fs] = (0, ks.useState)(!1), Hs = (0, ks.useCallback)((() => {
-         (0, ut.b)().then((ss => {
-           Cs.current && (Es(ss), Os(!1))
-         })).catch((ss => {
-           console.error("Failed to load push notification targets:", ss), Cs.current && Os(!0)
-         }))
-       }), [Cs]), Ts = (0, ks.useCallback)((() => {
-         (0, nt.d)().then((ss => {
-           Cs.current && xs((() => ss))
-         }))
-       }), [Cs]);
-       (0, ks.useEffect)((() => {
- ... (75 more removed lines; see GitHub link above)
+       try {
+         return globalThis.WebAssembly === XL
+       } catch {
+         return !1
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1768-L1892` → after: `L489-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L489-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L489-L504) · [Before (L1768-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1768-L1892)

```diff
-       let {
-         setting: Cs,
-         value: ts
-       } = ss;
-       const {
-         t: os
-       } = (0, zs.F)(), Es = (0, vt.e)(), [Os, hs] = (0, ks.useState)(null), [ps, xs] = (0, ks.useState)(!1), [qs, fs] = (0, ks.useState)(null);
-       return (0, ks.useEffect)((() => {
-         "remindersOn" === Cs && (0, nt.d)().then((ss => {
-           Es.current && fs((() => ss))
-         }), (ss => {
-           console.error("Couldn't tell whether this device can take push notifications:", ss)
-         }))
-       }), [Cs, Es]), (0, Ds.jsx)(Gs.d, {
-         className: Ps()({
-           DailyDropSettingFailed: ps
- ... (109 more removed lines; see GitHub link above)
+       try {
+         return function(bb) {
+           const {
+             holder: Lb,
+             key: Qb,
+             onNamespace: Yb,
+             inSecureContext: Vb
+           } = bb, Hb = Lb(), Sb = sL(Hb, Qb);
+           if (!Sb) return !(Vb && !0 === globalThis.isSecureContext);
+           const rb = LQ(Sb, bb);
+           if (!QQ(rb, bb)) return !1;
+           if (Yb) {
+             const Lb = globalThis.WebAssembly;
+             if (Lb !== Hb && null !== Lb && ("object" === typeof Lb || "function" === typeof Lb)) {
+               const Yb = AL(Lb, Qb);
+               return Yb === rb || void 0 === Yb || QQ(Yb, bb)
```

#### 54. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1894-L1896` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L506-L511) · [Before (L1894-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1894-L1896)

```diff
-           }, ts)
-         }))
-       })
+           }
+           return !0
+         }(bb)
+       } catch {
+         return !1
+       }
```

#### 55. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1908` → after: `L515-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L515-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L515-L521) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1908)

```diff
-       return Pk.has(ss) ? us.gameBridge.lookup("YV", null) : null
+       const Lb = `wh:${bb.code}`;
+       if ("punished" === bb.tier) return Lb;
+       try {
+         return `${Lb}${db(GQ(bb))}`
+       } catch {
+         return `${Lb}${db(void 0)}`
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1912-L1914` → after: `L525-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L525-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L525-L527) · [Before (L1912-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1912-L1914)

```diff
-       if (!(0, dt.N)(as.c.get("clientEscMenuOptions")[ss])) return as.c.get("clientEscMenuOptions")[ss];
-       const Cs = Ok(ss);
-       return null !== Cs ? Cs[Pk.get(ss)] : bt.i.getItem(ss)
+       const Lb = sL(bb.holder(), bb.key),
+         Qb = void 0 === Lb ? void 0 : LQ(Lb, bb);
+       return bb.onNamespace && !FQ() && QQ(Qb, bb) ? AL(globalThis.WebAssembly, bb.key) : Qb
```

#### 57. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1918-L1943` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L531) · [Before (L1918-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1918-L1943)

```diff
-       let Cs, ts = null;
-       const ks = {
-         own(ks) {
-           const os = function(ss, Cs) {
-             if ((0, dt.N)(bt.i.getItem(ss))) return null;
-             const ts = "vertical" === Pk.get(ss) ? 1 : 0;
-             return (0, tk.d)((0, kk.h)()[ts], Cs[ts], (0, it.c)(Cs)[ts])
-           }(ss, ks);
-           return void 0 !== Cs && os === Cs || (ts = os), ts
-         },
-         toSave(ss, ts, os) {
-           const Es = ks.own(os);
-           return Cs = function(ss, Cs, ts) {
-             return null !== ts && ss >= Cs && ts > ss
-           }(ss, ts, Es) ? Es : ss, Cs
-         }
- ... (10 more removed lines; see GitHub link above)
+       if (RL(bb)) return 5;
```

#### 58. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L1945-L1948` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L533-L535) · [Before (L1945-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L1945-L1948)

```diff
-       null !== ks && us.gameBridge.send("setChunkAddDistance", {
-         ...ks,
-         [Pk.get(ss)]: Cs
-       }), bt.i.setItem(ss, ts)
+       return ZL(Lb) ? 4 : vL(bb) ? 3 : CL(Lb) ? function(bb) {
+         return jb(rL, EL, [bb])
+       }(Lb) ? -1 : Lb === BL ? 0 : 1 : 2
```

#### 59. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3359-L3459` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L541-L542) · [Before (L3359-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3359-L3459)

```diff
-         TE = ss, SE() !== Cs && uE()
-       }))), SE()
-     }
- 
-     function vE(ss) {
-       const {
-         maxAttachments: Cs,
-         contentTypes: ts
-       } = function(ss) {
-         return ss ? {
-           maxAttachments: 2,
-           contentTypes: Qo
-         } : {
-           maxAttachments: 5,
-           contentTypes: Jo
-         }
- ... (85 more removed lines; see GitHub link above)
+         return zb === ab || zb === lb ? (jb = ob, Mb = Kb) : jb = Sb, bb
+       }();
```

#### 60. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3461-L3487` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L544-L553) · [Before (L3461-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3461-L3487)

```diff
-         if (!1 === TE || ME) return {
-           ok: !1,
-           reason: "disabled"
-         };
-         const ts = {
-             ...ss,
-             text: ss.text.trim(),
-             files: [...ss.files]
-           },
-           ks = function(ss, Cs) {
-             let {
-               kind: ts,
-               category: ks,
-               severity: os,
-               text: Es,
-               files: Ps
- ... (11 more removed lines; see GitHub link above)
+         if (null === VQ || !RL(VQ)) {
+           const bb = function() {
+             if (void 0 === XL) return null;
+             let bb = FQ() ? null : "wh:wa";
+             const Lb = Lb => {
+               null !== Lb && (null === bb || TQ(Lb) > TQ(bb)) && (bb = Lb)
+             };
+             for (let Qb = 0; Qb < xL.length; Qb++) {
+               const bb = xL[Qb];
+               void 0 === bb || wQ(bb) || Lb(XQ(bb))
```

#### 61. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3489-L3518` → after: `L555-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L555-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L555-L558) · [Before (L3489-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3489-L3518)

```diff
-             return null
-           }(ts, lE());
-         if (null !== ks) return {
-           ok: !1,
-           reason: "refused",
-           refusal: ks
-         };
-         const os = ts.files.map((ss => ({
-             contentType: ss.type,
-             byteLength: ss.size
-           }))),
-           Es = await qE(ts.game).catch((ss => (console.warn("A player report's context couldn't be read", ss), {}))),
-           Ps = {
-             kind: ts.kind,
-             category: ts.category,
-             text: ts.text,
- ... (14 more removed lines; see GitHub link above)
+             Lb((0, LL.m)());
+             for (let Qb = 0; Qb < KL.length; Qb++) {
+               const bb = KL[Qb];
+               void 0 === bb || wQ(bb) || Lb(oL(bb))
```

#### 62. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3520-L3535` → after: `L560-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L560-L562) · [Before (L3520-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3520-L3535)

```diff
-           }(Ps)
-         } catch (Cs) {
-           return GE(Cs)
-         }
-         const zs = !0 === Os.attachmentsRefused,
-           hs = zs ? [] : await VE(Array.isArray(Os.uploads) ? Os.uploads : [], ts.files);
-         return {
-           ok: !0,
-           reportId: String(Os.reportId),
-           attachmentsFailed: hs.length,
-           attachmentsRefused: zs
-         }
-       } catch (ts) {
-         return console.warn("A player report couldn't be sent", ts instanceof Error ? ts.name : ""), {
-           ok: !1,
-           reason: "failed"
+             return bb
+           }();
+           (null === VQ || null !== bb && TQ(bb) > TQ(VQ)) && (VQ = bb)
```

#### 63. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3537-L3570` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L564-L565) · [Before (L3537-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3537-L3570)

```diff
-       }
-     }
-     var BE = ts(1645),
-       bE = ts(4910);
-     const cE = {
-       kind: "bug",
-       categories: {
-         bug: null,
-         feedback: null
-       },
-       severity: "minor",
-       text: "",
-       game: ""
-     };
-     let KE = cE,
-       RE = null,
- ... (18 more removed lines; see GitHub link above)
+       } finally {
+         Ob(bb)
```

#### 64. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3575-L3582` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L570-L574) · [Before (L3575-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3575-L3582)

```diff
-       KE = function(ss) {
-         let {
-           categories: Cs,
-           text: ts,
-           game: ks
-         } = ss;
-         return null === Cs.bug && null === Cs.feedback && "" === ts && "" === ks
-       }(ss) ? cE : ss, RE = null !== Cs && void 0 !== Cs ? Cs : gE()
+       if ("load" === Lb) return void(HQ ??= (0, QL.k)(bb, Lb));
+       const Qb = (0, QL.k)(bb, Lb);
+       for (let Yb = 0; Yb < rQ; Yb++)
+         if (SQ[Yb] === Qb) return;
+       rQ < mQ && (SQ[rQ++] = Qb)
```

#### 65. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3586-L3670` → after: `L578-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L578-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L578-L593) · [Before (L3586-L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3586-L3670)

```diff
-       KE = cE, RE = null
-     }
-     const rE = {
-         bug: "feedback:kindBug",
-         feedback: "feedback:kindFeedback"
-       },
-       ZE = {
-         performance: "feedback:bugPerformance",
-         connection: "feedback:bugConnection",
-         gameplay: "feedback:bugGameplay",
-         controls: "feedback:bugControls",
-         graphics: "feedback:bugGraphics",
-         ui: "feedback:bugUi",
-         audio: "feedback:bugAudio",
-         account: "feedback:bugAccount",
-         shop: "feedback:bugShop",
- ... (69 more removed lines; see GitHub link above)
+       let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== HQ) return HQ;
+       if (bb && kQ(), null !== VQ) return VQ;
+       if (void 0 === XL) return "wn:unsupported";
+       const Lb = (0, Yb.p)();
+       return null === Lb ? function(bb) {
+         if (0 === rQ) return null;
+         if (bb || null === fQ) {
+           let bb = 0;
+           try {
+             bb = (wL() / AQ | 0) % rQ
+           } catch {}
+           fQ = SQ[bb] ?? SQ[0]
+         }
+         return fQ
+       }(bb) : `wn:${Lb}`
```

#### 66. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3672-L15478` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/100.js#L595) · [Before (L3672-L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/100.js#L3672-L15478)

```diff
- 
-     function kP(ss) {
-       let {
-         files: Cs,
-         onChange: ts,
-         limits: os,
-         disabled: Es
-       } = ss;
-       const {
-         t: Ps
-       } = (0, zs.F)(), hs = (0, ks.useRef)(null), [xs, qs] = (0, ks.useState)(null), fs = eE(os);
-       return (0, Ds.jsxs)("div", {
-         className: "PlayerFeedbackAttachments",
-         children: [(0, Ds.jsxs)("div", {
-           className: "PlayerFeedbackAttachRow",
-           children: [(0, Ds.jsxs)("div", {
- ... (11791 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L2)

```diff
- export const ids = [101];
+ export const ids = [101, 253];
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4` → after: `L4-L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4-L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L4-L14459) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L4)

```diff
-   6550: (ss, Cs, ts) => {
+   36640: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       EverythingMenu: () => GX
+     });
+     var Yb = Qb(73),
+       Vb = Qb(90),
+       Hb = Qb(1385),
+       Sb = Qb.n(Hb),
+       rb = Qb(1729),
+       fb = Qb(1477),
+       mb = Qb(2604),
+       Ab = Qb(1811),
+       Fb = Qb(1395),
+       wb = Qb(1569);
+ 
+     function Xb(bb) {
+ ... (14440 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L6-L11` → after: `L14461-L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14461-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14461-L14466) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L6-L11)

```diff
-       d: () => Os,
-       h: () => zs,
-       k: () => Ds,
-       l: () => Ps,
-       o: () => qs,
-       r: () => fs
+       b: () => Yb
+     })
+   },
+   36726: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Hb
```

#### 4. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L13-L15` → after: `L14468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14468) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L13-L15)

```diff
-     var ks = ts(1619),
-       os = ts(6558);
-     const Es = "skyblock_hub";
+     var Yb = Qb(1594);
```

#### 5. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L18-L20` → after: `L14471-L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14471-L14472) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L18-L20)

```diff
-       var ss;
-       const Cs = (0, ks.b)();
-       return Cs.gameNameWithVariation !== Es || null === Cs.websocketUrl ? null : `${Cs.websocketUrl} ${null!==(ss=Cs.lobbyName)&&void 0!==ss?ss:""}`
+       var bb, Lb;
+       return null !== (bb = null === (Lb = screen.orientation) || void 0 === Lb ? void 0 : Lb.type) && void 0 !== bb ? bb : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 6. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L22-L33` → after: `L14474-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14474-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14474-L14529) · [Before (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L22-L33)

```diff
-     const Os = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
-       ]),
-       zs = "other",
-       hs = new Map;
-     let ps = null,
-       xs = new Map;
+     const Hb = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
+       }
+       isHeld() {
+         return this.holding && Vb() !== this.heldOrientation && (this.holding = !1), this.holding
+       }
+       hold() {
+         this.heldOrientation = Vb(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, Yb.sT)(new Error("Game view size held for 60 s"))
+         }), 6e4)
+       }
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L35-L36` → after: `L14531-L14532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14531-L14532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14531-L14532) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L35-L36)

```diff
-     function Ds() {
-       hs.clear(), ps = null
+     function mb(bb) {
+       return fb[bb]
```

#### 8. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L39-L69` → after: `L14535-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14535-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14535-L14573) · [Before (L39-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L39-L69)

```diff
-     function qs(ss, Cs, ts, ks) {
-       var Es, Ds;
-       const qs = Ps();
-       if (null === qs) return;
-       qs !== ps && (hs.clear(), ps = qs);
-       const fs = (0, os.j)(ss, {}),
-         Hs = "string" === typeof fs.opts ? fs.opts : null,
-         Ts = "string" === typeof fs.top ? fs.top : null,
-         Ms = JSON.stringify(null !== (Es = fs.around) && void 0 !== Es ? Es : null),
-         ws = function(ss) {
-           var Cs;
-           const ts = null === (Cs = (0, os.j)(ss, null)) || void 0 === Cs ? void 0 : Cs.leaderboard;
-           return "string" === typeof ts ? ts : ""
-         }(Hs),
-         Xs = null !== (Ds = Os.get(ws)) && void 0 !== Ds ? Ds : zs;
-       let As = xs.get(Xs);
- ... (15 more removed lines; see GitHub link above)
+     function Ab(bb) {
+       return (0, rb.d)(bb) ? "outdated" : bb instanceof Yb.c ? 429 === bb.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function Fb(bb, Lb, Qb) {
+       return (0, Sb.postJsonWithMetricsCookiesAndJsonResponse)(`${Hb.clientSideServerUrls.indexUrl}${Lb}`, Qb, {
+         retries: 3
+       }, bb.getMetricsCookies()).catch((bb => (console.error("Bad response from the server when trying to change name:", Lb, bb), {
+         outcome: "failed",
+         failure: Ab(bb)
+       })))
+     }
+ 
+     function wb(bb) {
+       return "outcome" in bb && "failed" === bb.outcome
+     }
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L74-L75` → after: `L14613-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14613-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14613-L14618) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L74-L75)

```diff
-       const ss = xs;
-       return xs = new Map, ss
+       var bb;
+       return null !== (bb = function() {
+         const bb = new URLSearchParams(window.location.search).get(Hb),
+           Lb = null === bb || "" === bb ? NaN : Number(bb);
+         return Number.isFinite(Lb) && Lb >= 0 ? Math.min(Lb, Sb) : null
+       }()) && void 0 !== bb ? bb : rb() ? 0 : Vb
```

#### 10. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L78` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14621) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L78)

```diff
-   38888: (ss, Cs, ts) => {
+   36733: (bb, Lb, Qb) => {
```

#### 11. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L80` → after: `L14623-L14625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14623-L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14623-L14625) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L80)

```diff
-       c: () => ks
+       d: () => mb,
+       g: () => wb,
+       h: () => Ab
```

#### 12. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L82-L86` → after: `L14627-L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14627-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14627-L14672) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L82-L86)

```diff
-     const ks = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
-       Leaderboard: 4
+     var Yb = Qb(954),
+       Vb = Qb(111),
+       Hb = Qb(796),
+       Sb = Qb(1043);
+     const rb = new Set(["mali_bifrost"]);
+ 
+     function fb() {
+       return !1
+     }
+ 
+     function mb() {
+       if (Sb.f) return;
+       const bb = (0, Vb.pageOperatingSystem)();
+       if ("android" !== bb && "windows" !== bb) return;
+       if ("windows" === bb) {
+         if ((0, Sb.b)("webgl_default")) return;
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L89` → after: `L14675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14675) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L89)

```diff
-   38896: (ss, Cs, ts) => {
+   36869: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L95-L100` → after: `L14680-L14860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14680-L14860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14680-L14860) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L95-L100)

```diff
-     var ks = ts(38996),
-       os = ts(6550),
-       Es = ts(4391),
-       Ps = ts(38902),
-       Os = ts(38907),
-       zs = ts(38915);
+     const Yb = [{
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
+ ... (165 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L102-L164` → after: `L14862-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14862-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14862-L14882) · [Before (L102-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L102-L164)

```diff
-     function hs(ss, Cs, ts) {
-       const ks = "object" === typeof ss && null !== ss ? ss : {},
-         os = function(ss, Cs, ts) {
-           if (!Array.isArray(ss) || 0 === ss.length) return [];
-           const ks = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const Es of (0, zs.i)(ss, zs.d.DEFAULT_FONT_SIZE, ts)) {
-             if ("text" !== Es.kind) {
-               ks[ks.length - 1].items.push({
-                 content: Es,
-                 chars: 1,
-                 size: {
- ... (47 more removed lines; see GitHub link above)
+     function Vb(bb) {
+       let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof bb) {
+         if (!Number.isFinite(bb)) return "0";
+         if (Math.abs(bb) < 100) {
+           const Lb = bb < 0 ? "-" : "",
+             Qb = Math.abs(bb);
+           return Qb >= 10 ? `${Lb}${Qb.toFixed(1).replace(/\.0$/,"")}` : `${Lb}${Qb.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         Lb = BigInt(Math.floor(bb))
+       } else Lb = bb;
+       const Vb = Lb < 0n ? -Lb : Lb,
+         Hb = Lb < 0n ? "-" : "",
+         Sb = Vb.toString();
+       if (Sb.length <= Qb) return `${Hb}${Sb}`;
+       const rb = 3 * Math.floor((Sb.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L166` → after: `L14884-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14884-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14884-L14895) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L166)

```diff
-       const ps = "string" === typeof ks.backgroundColor ? ks.backgroundColor : "#22283b";
+       const {
+         threshold: fb,
+         suffix: mb
+       } = Yb[Yb.length - rb / 3], Ab = Vb / fb, Fb = Number(1000n * (Vb % fb) / fb), wb = Number(Ab) + Fb / 1e3;
+       let Xb;
+       return Xb = wb >= 100 ? Math.floor(wb).toString() : wb >= 10 ? wb.toFixed(1).replace(/\.0$/, "") : wb.toFixed(2).replace(/\.?0+$/, ""), `${Hb}${Xb}${mb}`
+     }
+     const Hb = Yb.map((bb => {
+       let {
+         threshold: Lb,
+         suffix: Qb
+       } = bb;
```

#### 17. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L168-L187` → after: `L14897-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14897-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14897-L14898) · [Before (L168-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L168-L187)

```diff
-         width: Es,
-         height: Ps,
-         chars: hs,
-         draw: (ss, Cs) => {
-           const ks = [];
-           if (ss.fillStyle = ps, ss.fillRect(0, 0, Es, Ps), null === Cs)
-             for (const Es of os) Es.items.length > 0 && (0, zs.s)(Es.items.map((ss => ss.content)), 0, Es.y, Es.height, ss, ts, ks);
-           else {
-             let Es = 0;
-             for (const Ps of os)
-               for (const os of Ps.items) {
-                 if (Es >= Cs) break;
-                 const Os = "text" === os.content.kind ? {
-                   ...os.content,
-                   text: os.content.text.substring(0, Cs - Es)
-                 } : os.content;
- ... (4 more removed lines; see GitHub link above)
+         threshold: Number(Lb),
+         suffix: Qb
```

#### 18. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L190-L193` → after: `L14922-L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14922-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14922-L14933) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L190-L193)

```diff
-     var ps = ts(38922),
-       xs = ts(38992);
-     const Ds = 256,
-       qs = 1024,
+   },
+   36812: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Ab,
+       e: () => wb,
+       g: () => Fb,
+       j: () => Sb,
+       k: () => mb,
+       o: () => fb
+     });
+     var Yb = Qb(445);
+     const Vb = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 19. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L195-L196` → after: `L14935-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14935-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L14935-L15006) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L195-L196)

```diff
-         width: 1,
-         height: 7 / 8
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+ ... (56 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L217-L220` → after: `L15009-L15013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15009-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15009-L15013) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L217-L220)

```diff
-     function bs(ss, Cs) {
-       const ts = Bs.encode(JSON.stringify(Cs)),
-         ks = new Uint8Array(ts.length + 1);
-       return ks[0] = ss, ks.set(ts, 1), ks
+     function Sb(bb) {
+       var Lb;
+       return null !== (Lb = Hb[bb]) && void 0 !== Lb ? Lb : {
+         translationKey: ""
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L223-L252` → after: `L15016-L15066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15016-L15066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15016-L15066) · [Before (L223-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L223-L252)

```diff
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         kx: null,
-         hideNameSeed: null
-       },
-       Ks = [bs(ws.c.Nametag, cs), bs(ws.c.Nametag, {
-         ...cs,
-         info: {
-           content: [{
-             str: "Ag"
-           }],
-           subtitle: ["Ag"]
- ... (14 more removed lines; see GitHub link above)
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+         min: 5,
+         max: 10
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L255-L262` → after: `L15069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15069) · [Before (L255-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L255-L262)

```diff
-       Ms.k.load().then((() => {
-         if (ss()) return;
-         const Cs = (0, Ps.g)(1, 1, {
-           willReadFrequently: !0
-         });
-         var ts;
-         Cs && (ts = Cs.canvas, Ks.map((ss => Zs(ss, ts))))
-       }))
+       return Vb.includes(bb)
```

#### 23. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L266-L267` → after: `L15072-L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15072-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15072-L15074) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L266-L267)

```diff
-     function gs() {
-       Gs.clear(), as.clear()
+     function mb(bb) {
+       var Lb;
+       return !0 === (null === bb || void 0 === bb || null === (Lb = bb.customAttributes) || void 0 === Lb ? void 0 : Lb.cannotEnchant)
```

#### 24. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L271-L276` → after: `L15078-L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15078-L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15078-L15081) · [Before (L271-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L271-L276)

```diff
-       const ts = ss.get(Cs);
-       return void 0 !== ts && (ss.delete(Cs), ss.set(Cs, ts)), ts
-     }
- 
-     function ys(ss, Cs, ts) {
-       ss.set(Cs, ts), ss.size > As && ss.delete(ss.keys().next().value)
+       const {
+         max: Qb
+       } = rb[bb].at(-1);
+       return Lb <= Qb
```

#### 25. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L279-L297` → after: `L15084-L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15084-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15084-L15092) · [Before (L279-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L279-L297)

```diff
-     function Ws(ss, Cs, ts) {
-       if (ss === ws.c.Nametag) {
-         let ss = Us(Gs, Cs);
-         return void 0 === ss && (ss = (0, ps.b)(JSON.parse(Cs), ts, ls), ys(Gs, Cs, ss)), ss
-       }
-       if (ss === ws.c.MultilineText) {
-         var os;
-         const ss = JSON.parse(Cs),
-           ks = JSON.stringify(null !== (os = ss.box) && void 0 !== os ? os : null),
-           Es = "number" === typeof ss.shown ? ss.shown : null;
-         let Ps = Us(as, ks);
-         void 0 === Ps && (Ps = hs(ss.box, ts, ls), ys(as, ks, Ps));
-         const Os = null === Es ? null : Math.min(Math.max(0, Math.floor(Es)), Ps.chars),
-           zs = Ps;
-         return {
-           width: zs.width,
- ... (3 more removed lines; see GitHub link above)
+     function Fb(bb) {
+       const Lb = Math.sin(bb / 80),
+         Qb = bb => {
+           if (bb <= 0) return 0;
+           if (bb > 1) return 1;
+           let Lb = 0;
+           const Qb = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let Yb = 0; Yb < Qb.length; Yb++) {
+             Lb += (Yb % 2 === 0 ? 1 : -1) * Qb[Yb] * Math.pow(bb, 2 + Yb) / (2 + Yb)
```

#### 26. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L299` → after: `L15094-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15094-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15094-L15110) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L299)

```diff
-         }
+           return 72 * Lb
+         },
+         Yb = .3 - .78 * Lb,
+         Vb = .5 - .78 * Lb,
+         Hb = .6 - .7 * Lb,
+         Sb = .8 - .6 * Lb;
+       let rb = Qb(Yb),
+         fb = Qb(Vb) - rb,
+         mb = Qb(Hb) - fb - rb,
+         Ab = Qb(Sb) - mb - fb - rb;
+       Yb < .041 && (fb /= 1 - rb, mb /= 1 - rb, Ab /= 1 - rb, rb = 0), Vb < .041 && (rb /= 1 - fb, mb /= 1 - fb, Ab /= 1 - fb, fb = 0), Hb < .041 && (rb /= 1 - mb, fb /= 1 - mb, Ab /= 1 - mb, mb = 0), Sb < .041 && (rb /= 1 - Ab, fb /= 1 - Ab, mb /= 1 - Ab, Ab = 0);
+       return {
+         commonProb: rb,
+         uncommonProb: fb,
+         rareProb: mb,
+         epicProb: Ab,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L360` → after: `L15115-L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15115-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15115-L15122) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L360)

```diff
-       Fs < Ss && (Fs++, console.warn(`[bloxd-wasm-client] ${ss}`, Cs))
+       const {
+         min: Qb,
+         max: Vb
+       } = rb[bb][Lb], Hb = Yb.b.sampleUniformIntDistribution(Qb, Vb, "includeMax");
+       return {
+         ...Fb(Hb),
+         level: Hb
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L362` → after: `L15124-L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15124-L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15124-L15163) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L362)

```diff
-     const rs = 2 ** Math.floor(Math.log2(Xs));
+   },
+   36931: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     const Yb = 10
+   },
+   36793: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb,
+       h: () => Vb,
+       j: () => rb,
+       l: () => Hb,
+       p: () => Sb
+     });
+     const Yb = 4194304,
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L364-L415` → after: `L15165-L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15165-L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15165-L15166) · [Before (L364-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L364-L415)

```diff
-     function Zs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (ss.length < 2) return [0, 0];
-         const zs = (0, Ps.d)(Cs);
-         if (!zs) return [0, 0];
-         const hs = Ls();
-         hs !== Vs && (Vs = hs, gs());
-         const [ps] = ss, xs = vs.decode(ss.subarray(1));
-         ps !== ws.c.Board && ps !== ws.c.Leaderboard || (ls.boardDrawn(xs, ps === ws.c.Leaderboard), ls.canSeePlayerWrittenText && ls.glyphsShown(xs));
-         const Ds = ps === ws.c.Leaderboard && (0, Es.p)("boards") ? performance.now() : null;
-         let qs;
-         zs.save();
-         try {
-           qs = Ws(ps, xs, zs)
- ... (36 more removed lines; see GitHub link above)
+     function Fb(bb) {
+       return Math.ceil(bb / 16384 * 1e3)
```

#### 30. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L417` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/101.js#L15168-L15170) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/101.js#L417)

```diff
-   }
+   },
+   36759: () => {},
+   36920: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 1. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L4-L6)

```diff
-   38992: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Os
+   8771: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AdinPlaySdkAdaptor: () => Fb
```

#### 2. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L8-L33` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L8-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L8-L80) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L8-L33)

```diff
-     var ks = ts(380);
- 
-     function os(ss) {
-       const Cs = /(\d*\.?\d+)px/.exec(ss);
-       return Cs ? Number(Cs[1]) : null
-     }
- 
-     function Es(ss) {
-       return ss.split(/[\s,]+/).pop()
-     }
-     let Ps = !1;
-     const Os = {
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
- ... (10 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(1452),
+       Hb = Qb(907),
+       Sb = Qb(5003),
+       rb = Qb(5012);
+ 
+     function fb(bb) {
+       let Lb = 0;
+       bb("addEventListener", 2, ((bb, Qb) => {
+         if (!Qb) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === bb.gdprApplies && (0, Sb.noteNoGdprChoiceComing)();
+         const Yb = function(bb) {
+           const Lb = "useractioncomplete" === bb.eventStatus || "tcloaded" === bb.eventStatus && !!bb.tcString;
+           return bb.gdprApplies && Lb ? rb.c.every((Lb => !0 === bb.purpose.consents[Lb])) : null
+         }(bb);
+         if (null === Yb) return;
+ ... (57 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L35-L142` → after: `L82-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L82-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L82-L99) · [Before (L35-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L35-L142)

```diff
-           fontStyle: ps,
-           fontVariant: xs,
-           fontWeight: Ds,
-           fontSize: qs,
-           font: fs
-         } = this, Hs = [ps, xs, Ds, `${qs}px`, fs].filter(Boolean).join(" "), Ts = [
-           [Ds, `${qs}px`, Es(fs)].filter(Boolean).join(" "), `${qs}px sans-serif`
-         ], Ms = ss.font, ws = function(ss, Cs, ts) {
-           for (const ks of Cs) {
-             ss.font = ks;
-             const Cs = os(ss.font),
-               Ps = Es(ks);
-             if (null !== Cs && Math.abs(Cs - ts) <= .5 && ss.font.toLowerCase().includes(Ps.toLowerCase())) return ks
-           }
-           return null
-         }(ss, [Hs, ...Ts], qs);
- ... (92 more removed lines; see GitHub link above)
+           divId: Lb,
+           alias: Qb
+         } = bb;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: Lb,
+             alias: Qb
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(bb.divId), Qb ? `(alias: ${Qb})` : "")
+       }
+       clearBanner(bb) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(bb.divId)
+         })), console.log(`AD: Clearing aip banner ad ${bb.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       }
+       setBannerAutoRefreshEnabled(bb, Lb) {
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L147` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L111) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L147)

```diff
-   6558: (ss, Cs, ts) => {
+   6692: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L150-L153` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L114) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L150-L153)

```diff
-       e: () => fs,
-       h: () => Ds,
-       j: () => ps,
-       n: () => xs
+       f: () => Yb
```

#### 6. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L155-L286` → after: `L116-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L116-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L116-L178) · [Before (L155-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L155-L286)

```diff
-     var ks = ts(3402),
-       os = ts(404);
-     const Es = 1024,
-       Ps = 1536,
-       Os = 2 * ks.j + 1,
-       zs = new Intl.NumberFormat("en", {
-         maximumSignificantDigits: 15
-       }),
-       hs = 1.5;
- 
-     function ps(ss, Cs, ts) {
-       if ("string" !== typeof ss) return Cs;
-       try {
-         const ts = JSON.parse(ss);
-         return ts && "object" === typeof ts ? ts : Cs
-       } catch (ks) {
- ... (116 more removed lines; see GitHub link above)
+     const Yb = "preroll",
+       Vb = "PrerollWaiting",
+       Hb = 1e4,
+       Sb = /click the play icon/i,
+       rb = 200;
+     let fb = 0;
+ 
+     function mb(bb) {
+       const Lb = [...bb.querySelectorAll("video")];
+       for (const Qb of bb.querySelectorAll("iframe")) {
+         let bb = null;
+         try {
+           bb = Qb.contentDocument
+         } catch {}
+         null !== bb && Lb.push(...mb(bb))
+       }
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L288-L295` → after: `L180-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L180-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L180-L191) · [Before (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L288-L295)

```diff
-           const Ns = Ys + hs * Is / 2;
-           if (null === Us) ns(Ns);
-           else {
-             const Cs = null === Bs ? 0 : Bs.tied - 1,
-               ts = `YOUR RANK #${zs.format(Us)}${null===Bs?"":` of ${zs.format(Bs.total)}`}`;
-             ss.font = "bold 36px 'Jetbrains Mono', monospace";
-             const ks = Math.max(20, Math.min(36, Math.floor(34560 / ss.measureText(ts).width)));
-             us(ts, 512, Ns - (Cs > 0 ? 15 : 0), ks, Ss, 960, "center"), Cs > 0 && us(`Tied with ${zs.format(Cs)} other${1===Cs?"":"s"}`, 512, Ns + 24, 24, As, 960, "center")
+         },
+         sb = bb => {
+           let Lb = !1;
+           for (const Vb of bb) {
+             var Qb;
+             "characterData" === Vb.type && Sb.test(null !== (Qb = Vb.target.textContent) && void 0 !== Qb ? Qb : "") && (Lb = !0), "attributes" === Vb.type && (null === Vb.oldValue || Vb.target.hasAttribute("autoplay") || Gb.add(Vb.target));
+             for (const bb of Vb.addedNodes) {
+               var Yb;
+               if (Sb.test(null !== (Yb = bb.textContent) && void 0 !== Yb ? Yb : "") && (Lb = !0), "IFRAME" === bb.nodeName) Nb(bb);
+               else if (bb.nodeType === Node.ELEMENT_NODE)
+                 for (const Lb of bb.querySelectorAll("iframe")) Nb(Lb)
+             }
```

#### 8. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L297-L473` → after: `L193-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L193-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/102.js#L193-L211) · [Before (L297-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/102.js#L297-L473)

```diff
-           if (null === fs) return;
-           const ms = ds + Os * Is / 2;
-           if (Fs) us(`You're in the top ${ks.n}!`, 512, ms, 40, Ss, 960, "center");
-           else if (0 === as.length) us("You're not on this board yet", 512, ms, 34, As, 960, "center");
-           else
-             for (const [ks, os] of as.entries()) es(os, Ls[ks], ds + (ks + .5) * Is, ks % 2 === 0)
-         }(ss, ps, xs, Ps.layoutHeight)
-     }
- 
-     function Ts(ss, Cs) {
-       return Array.isArray(ss) ? ss.slice(0, Cs).filter((ss => ss && Number.isFinite(ss.rank) && Number.isFinite(ss.value))) : []
-     }
- 
-     function Ms(ss, Cs) {
-       const ts = [];
-       let ks = !1;
- ... (161 more removed lines; see GitHub link above)
+           Lb && Xb(!0)
+         },
+         xb = new MutationObserver(sb);
+       ib(Qb);
+       for (const Yb of Qb.querySelectorAll("iframe")) Nb(Yb);
+       fb++, Qb.classList.add(Vb);
+       const zb = setInterval((() => {
+           if (sb(xb.takeRecords()), !wb) {
+             for (const bb of Qb.querySelectorAll("iframe")) Nb(bb);
+             for (const bb of mb(Qb))
+               if (bb.autoplay ? Tb.add(bb) : Tb.has(bb) && Gb.add(bb), Ab(bb) && (Fb(bb) || Gb.has(bb) && !bb.autoplay)) return void Xb(!0)
+           }
+         }), rb),
+         Pb = setTimeout((() => {
+           console.warn(`AD: no ad video played in #preroll within ${Lb/1e3}s, letting it take clicks`), Xb(!0)
+         }), Lb);
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/103.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/103.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e)

#### 1. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/103.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/103.js#L4-L6)

```diff
-   6567: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       reportCarriedGlLossWait: () => os
+   6713: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       f: () => fb,
+       i: () => wb,
+       k: () => Sb,
+       l: () => Xb,
+       o: () => Gb
```

#### 2. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L8` → after: `L13-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L13-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/103.js#L13-L252) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/103.js#L8)

```diff
-     var ks = ts(5818);
+     var Yb = Qb(1676),
+       Vb = Qb(6720);
+     const Hb = "skyblock_hub";
+ 
+     function Sb() {
+       var bb;
+       const Lb = (0, Yb.e)();
+       return Lb.gameNameWithVariation !== Hb || null === Lb.websocketUrl ? null : `${Lb.websocketUrl} ${null!==(bb=Lb.lobbyName)&&void 0!==bb?bb:""}`
+     }
+     const rb = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (224 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L12` → after: `L368-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L368-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/103.js#L368-L408) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/103.js#L12)

```diff
-         (0, ks.b)(ss.message, ss.code, void 0, {}, {})
+         if (bb.length < 2) return [0, 0];
+         const fb = (0, Sb.b)(Lb);
+         if (!fb) return [0, 0];
+         const mb = Ob();
+         mb !== Jb && (Jb = mb, Bb());
+         const [Ab] = bb, Fb = Pb.decode(bb.subarray(1));
+         Ab !== ab.b.Board && Ab !== ab.b.Leaderboard || (gb.boardDrawn(Fb, Ab === ab.b.Leaderboard), gb.canSeePlayerWrittenText && gb.glyphsShown(Fb));
+         const wb = Ab === ab.b.Leaderboard && (0, Hb.p)("boards") ? performance.now() : null;
+         let Xb;
+         fb.save();
+         try {
+           Xb = Cb(Ab, Fb, fb)
+         } finally {
+           fb.restore()
+         }
+         if (null === Xb || !(Xb.width > 0 && Xb.height > 0)) return [0, 0];
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L14` → after: `L410-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L410-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/103.js#L410-L414) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/103.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", Cs)
+         qb("could not raster a text plane", rb);
+         try {
+           Lb.width = 1
+         } catch {}
+         return [0, 0]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 1. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L2)

```diff
- export const ids = [104, 120];
+ export const ids = [104];
```

#### 2. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4-L46` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L4-L33) · [Before (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L4-L46)

```diff
-     6708: (ss, Cs, ts) => {
-       ts.d(Cs, {
-         e: () => Ts,
-         h: () => Ms
-       });
-       var ks = ts(1325),
-         os = ts.n(ks),
-         Es = ts(49),
-         Ps = ts(1428),
-         Os = ts(6712),
-         zs = ts(2295),
-         hs = ts(3846),
-         ps = ts(6714),
-         xs = ts(1516);
-       const Ds = new WeakMap;
-       let qs = 0;
- ... (27 more removed lines; see GitHub link above)
+   39276: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => rb
+     });
+     var Yb = Qb(424);
+ 
+     function Vb(bb) {
+       const Lb = /(\d*\.?\d+)px/.exec(bb);
+       return Lb ? Number(Lb[1]) : null
+     }
+ 
+     function Hb(bb) {
+       return bb.split(/[\s,]+/).pop()
+     }
+     let Sb = !1;
+     const rb = {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L48-L261` → after: `L35-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L35-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L35-L47) · [Before (L48-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L48-L261)

```diff
-           selectedLanguage: ts
-         } = (0, Ps.F)(), ks = (0, Es.useMemo)((() => (0, ps.c)((0, ps.g)(Cs).plan.pieces)), [Cs, ts.code]);
-         return (0, xs.jsxs)("div", {
-           className: os()("Dialogue", {
-             DialogueAnimateIn: !1 !== Cs.animateIn
-           }),
-           children: [Cs.speakerName && (0, xs.jsx)(zs.c, {
-             text: Cs.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, xs.jsx)("p", {
-             className: "DialogueLine",
-             children: ks.map(((ss, Cs) => 1 === ss.length && "space" === ss[0].kind ? ss[0].text : (0, xs.jsx)("span", {
-               className: "DialogueGlue",
-               children: ss.map(((ss, Cs) => (0, xs.jsx)(Hs, {
-                 piece: ss
-               }, Cs)))
- ... (198 more removed lines; see GitHub link above)
+           fontStyle: Ab,
+           fontVariant: Fb,
+           fontWeight: wb,
+           fontSize: Xb,
+           font: Gb
+         } = this, Tb = [Ab, Fb, wb, `${Xb}px`, Gb].filter(Boolean).join(" "), kb = [
+           [wb, `${Xb}px`, Hb(Gb)].filter(Boolean).join(" "), `${Xb}px sans-serif`
+         ], ib = bb.font, ab = function(bb, Lb, Qb) {
+           for (const Yb of Lb) {
+             bb.font = Yb;
+             const Lb = Vb(bb.font),
+               Sb = Hb(Yb);
+             if (null !== Lb && Math.abs(Lb - Qb) <= .5 && bb.font.toLowerCase().includes(Sb.toLowerCase())) return Yb
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L263-L549` → after: `L49-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L49-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L49-L69) · [Before (L263-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L263-L549)

```diff
-           return Es(), Cs
-         }
- 
-         function as(ss) {
-           return "methods" === ss || "callbacks" === ss || "settings" === ss
-         }
-         const Fs = {
-             readme: {
-               icon: "code-block",
-               summary: "Code blocks, boards and World Code, and the globals your code can use.",
-               layout: "article"
-             },
-             snippets: {
-               icon: "scroll",
-               summary: "Ready-made code for common jobs, from moving players to running code every second.",
-               layout: "snippets"
- ... (271 more removed lines; see GitHub link above)
+           return null
+         }(bb, [Tb, ...kb], Xb);
+         ab !== Tb && function(bb, Lb, Yb) {
+           Sb || (Sb = !0, Promise.resolve().then((() => Qb(1594))).then((Qb => {
+             let {
+               sT: Vb
+             } = Qb;
+             Vb(new Error("A canvas didn't take canvasTxt's font"), {
+               font: bb,
+               SF: Lb,
+               drawnWith: null !== Yb && void 0 !== Yb ? Yb : "the kept font, scaled"
+             })
+           })).catch((() => {})))
+         }(Tb, ib, ab);
+         const lb = Vb(bb.font);
+         if (null === ab && null !== lb && lb > 0) {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L643-L712` → after: `L75-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L75-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L75-L98) · [Before (L643-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L643-L712)

```diff
- 
-         function kC(ss) {
-           return ss.length > es ? `\n\t| ${ss.join("\n\t| ")}` : ss.join(" | ")
-         }
- 
-         function oC(ss, Cs) {
-           const ts = function(ss, Cs) {
-             return ss.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ss, ts) => {
-               var ks;
-               const os = null === (ks = Cs.get(ts)) || void 0 === ks ? void 0 : ks.object;
-               return os ? kC(os.values) : ss
-             })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ss, ts) => {
-               var ks, os;
-               const Es = null === (ks = Cs.get(ts)) || void 0 === ks || null === (os = ks.object) || void 0 === os ? void 0 : os.values.map(CC);
-               return null !== Es && void 0 !== Es && Es.every((ss => null !== ss)) ? kC([...new Set(Es.flat())]) : ss
-             })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ss, ts) => {
- ... (54 more removed lines; see GitHub link above)
+         return this.drawLines(bb, Lb, Yb, rb, fb, mb, Xb)
+       },
+       drawLines: function(bb, Lb, Qb, Vb, Hb, Sb, rb) {
+         const fb = Qb + Hb,
+           mb = Vb + Sb;
+         let Ab, Fb = Vb + Sb / 2 + rb / 2;
+         "right" === this.align ? (Ab = fb, bb.textAlign = "right") : "left" === this.align ? (Ab = Qb, bb.textAlign = "left") : (Ab = Qb + Hb / 2, bb.textAlign = "center");
+         for (const Yb of Lb) {
+           bb.measureText(Yb).width >= Hb && (Lb = Lb.replace(Yb, ""))
+         }
+         Lb = (0, Yb.O)(Lb);
+         const wb = [],
+           Xb = Lb.split("\n"),
+           Gb = this.justify ? bb.measureText("\u200a").width : 0;
+         Xb.forEach((Lb => {
+           let Qb = bb.measureText(Lb).width;
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L714-L723` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L100-L103) · [Before (L714-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L714-L723)

```diff
-               for (; Es < ks.length && !ks[Es].includes("*/");) Es++;
-               const Cs = null === (os = ks[Es + 1]) || void 0 === os ? void 0 : os.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
-               if (!Cs) continue;
-               let Ps = null;
-               const Os = [];
-               let zs = "description",
-                 hs = !1;
-               for (const ts of ks.slice(ss, Es + 1).join("\n").split("\n").map((ss => ss.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
-                 const ss = ts.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
-                 ss ? (Ps = ss[1].trim(), zs = "deprecation") : ts.startsWith("@") ? (zs = "otherTag", hs = !0) : "" === ts.trim() ? hs || (zs = "description", Os.push(ts)) : "deprecation" !== zs || /^[A-Z]/.test(ts.trim()) ? "otherTag" !== zs && (zs = "description", Os.push(ts))  … [truncated]
+               if (" " !== Yb.substr(Sb, 1)) {
+                 for (;
+                   " " !== Yb.substr(Sb, 1) && 0 !== Sb;) Sb--;
+                 0 === Sb && (Sb = Lb), fb = Yb.substr(0, Sb)
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L725-L741` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L105) · [Before (L725-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L725-L741)

```diff
-               ts.set(Cs[1], {
-                 deprecation: Ps,
-                 description: Os.join("\n").trim()
-               })
-             }
-             return ts
-           }(Is.default), OC
-         }
- 
-         function pC() {
-           if (!zC) {
-             zC = new Map;
-             for (const ss of Ls) {
-               const Cs = (0, vs.w)(Ws(ss)).flatMap((ss => ss.blocks));
-               for (const ss of (0, vs.n)(Cs))
-                 if ("ts" === ss.lang || "typescript" === ss.lang)
- ... (1 more removed lines; see GitHub link above)
+               fb = this.justify ? this.justifyLine(bb, fb, Gb, "\u200a", Hb) : fb, Yb = Yb.substr(Sb), Qb = bb.measureText(Yb).width, wb.push(fb)
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L743-L830` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L107) · [Before (L743-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L743-L830)

```diff
-             for (const [ss, Cs] of(PC ??= EC(Is.default), PC)) zC.has(ss) || zC.set(ss, Cs)
-           }
-           return zC
-         }
-         const xC = {
-           BlockName: "blockNames",
-           BlockNameOrId: "blockNames",
-           ItemName: "itemNames",
-           Song: "sounds",
-           ParticlePresetId: "particles",
-           PlayerPose: "skins",
-           IngameIconName: "icons",
-           ClientOptions: "clientOptions",
-           ClientOption: "clientOptions",
-           OtherEntitySettings: "entitySettings",
-           OtherEntitySetting: "entitySettings",
- ... (72 more removed lines; see GitHub link above)
+             Qb > 0 && wb.push(Yb)
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L832-L899` → after: `L109-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L109-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L109-L173) · [Before (L832-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L832-L899)

```diff
-           return (0, fs.jsx)("a", {
-             href: Cs,
-             target: "_blank",
-             rel: "noopener noreferrer",
-             children: (0, fs.jsx)(wC.Provider, {
-               value: !0,
-               children: ts
-             })
-           })
-         }
- 
-         function vC(ss) {
-           let {
-             code: Cs
-           } = ss;
-           const ts = (0, ks.useContext)(TC);
- ... (52 more removed lines; see GitHub link above)
+         }));
+         const Tb = this.lineHeight ? this.lineHeight : this.getTextHeight(bb, Lb),
+           kb = Tb * (wb.length - 1),
+           ib = kb / 2;
+         let ab = Vb;
+         "top" === this.vAlign ? Fb = Vb + rb : "bottom" === this.vAlign ? (Fb = mb - kb, ab = mb) : (ab = Vb + Sb / 2, Fb -= ib), wb.forEach((Lb => {
+           Lb = Lb.trim(), bb.fillText(Lb, Ab, Fb), Fb += Tb
+         })), this.debug && (bb.lineWidth = 3, bb.strokeStyle = "#00909e", bb.strokeRect(Qb, Vb, Hb, Sb), bb.lineWidth = 2, bb.strokeStyle = "#f6d743", bb.beginPath(), bb.moveTo(Ab, Vb), bb.lineTo(Ab, mb), bb.stroke(), bb.strokeStyle = "#ff6363", bb.beginPath(), bb.moveTo(Qb, ab), … [truncated]
+         return {
+           height: kb + Tb
+         }
+       },
+       getTextHeight: function(bb, Lb) {
+         const Qb = bb.textBaseline;
+         bb.textBaseline = "bottom";
+         const {
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L901-L935` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L175-L177) · [Before (L901-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L901-L935)

```diff
-         function aC(ss) {
-           let {
-             type: Cs
-           } = ss;
-           const ts = pC(),
-             os = [];
-           for (const ks of Cs.trim().matchAll(VC)) {
-             const [ss, Cs, Es, Ps, Os] = ks;
-             Cs ? os.push((0, fs.jsx)("span", {
-               className: "DocsTypeString",
-               children: ss
-             })) : Es && ts.has(Es) ? os.push((0, fs.jsx)(cC, {
-               name: Es,
-               definition: ts.get(Es)
-             })) : Es ? os.push((0, fs.jsx)("span", {
-               className: GC.has(Es) ? "DocsTypeKeyword" : "DocsTypeName",
- ... (19 more removed lines; see GitHub link above)
+     function Fb(bb) {
+       return Ab(bb, null, "a leaderboard's rows")
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L937-L966` → after: `L179-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L179-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L179-L229) · [Before (L937-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L937-L966)

```diff
-         function cC(ss) {
-           let {
-             name: Cs,
-             definition: ts
-           } = ss;
-           const os = (0, ks.useContext)(TC),
-             Es = xC[Cs],
-             Os = (0, ks.useRef)(null),
-             zs = (0, ks.useRef)(null),
-             ps = (0, ks.useRef)(null),
-             [xs, Ds] = (0, ks.useState)(!1),
-             [qs, Hs] = (0, ks.useState)(null),
-             Ms = (0, ks.useRef)(),
-             ws = (0, ks.useContext)(MC),
-             [Xs] = (0, ks.useState)((() => "DocsTypePopover-" + bC++)),
-             As = () => {
- ... (14 more removed lines; see GitHub link above)
+     function wb(bb, Lb) {
+       var Qb, Yb;
+       return null !== Lb && void 0 !== Lb ? Lb : {
+         status: null !== (Qb = bb.status) && void 0 !== Qb ? Qb : "loading",
+         entries: null !== (Yb = bb.entries) && void 0 !== Yb ? Yb : []
+       }
+     }
+ 
+     function Xb(bb, Lb) {
+       return "number" === typeof bb && Number.isFinite(bb) && bb > 0 ? bb : Lb
+     }
+ 
+     function Gb(bb, Lb) {
+       const Qb = Xb(bb.size, 1);
+       let Yb = Xb(bb.width, Xb(2.5 * Qb, 2.5)),
+         Vb = Xb(bb.height, Xb(3.75 * Qb, 3.75));
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L968-L1136` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L231) · [Before (L968-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L968-L1136)

```diff
-             };
-             return document.addEventListener("keydown", ss), () => {
-               document.removeEventListener("keydown", ss)
-             }
-           }), [xs]), (0, ks.useEffect)((() => () => {
-             clearTimeout(Ms.current)
-           }), []), (0, ks.useLayoutEffect)((() => {
-             if (!xs || !Os.current || !zs.current) return void Hs(null);
-             const ss = Os.current.getBoundingClientRect(),
-               Cs = zs.current.offsetHeight,
-               ts = Math.min(FC, window.innerWidth - 32),
-               ks = Math.min(Math.max(16, ss.left), window.innerWidth - ts - 16),
-               os = ss.bottom + BC + Cs < window.innerHeight;
-             Hs({
-               left: ks,
-               top: os ? ss.bottom + BC : Math.max(16, ss.top - BC - Cs)
- ... (153 more removed lines; see GitHub link above)
+               bb.fillText(fb, Qb, Yb)
```

#### 13. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L1138-L1408` → after: `L233-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L233-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L233-L286) · [Before (L1138-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L1138-L1408)

```diff
-             keyBinding: {
-               type: "StyledKeyBinding",
-               action: "jump"
-             }
-           };
- 
-         function QC(ss) {
-           return "string" === typeof ss ? "text" : "entityName" in ss || "translationKey" in ss ? "other" : (0, yC.Bb)(ss) ? "progressBar" : (0, yC.yb)(ss) ? "keyBinding" : "icon" in ss ? "icon" : "str" in ss && "string" === typeof ss.str ? "text" : "other"
-         }
-         const JC = [{
-             path: ["style", "color"],
-             label: "Colour",
-             field: {
-               kind: "colour"
-             },
-             defaultText: "The surrounding text's"
- ... (255 more removed lines; see GitHub link above)
+             zb = Lb => {
+               bb.fillStyle = lb, bb.globalAlpha = .15, bb.fillRect(24, Lb, 976, 2), bb.globalAlpha = 1
+             },
+             Pb = null === ab ? null : (0, Vb.xc)(ab),
+             gb = bb => null !== Pb && bb.playerHash === Pb,
+             Jb = kb(Xb.entries, Yb.k),
+             eb = "ready" === Xb.status && Jb.length > 0,
+             Kb = null === Gb ? [] : kb(Gb.entries, rb),
+             pb = Jb.some(gb),
+             Mb = null === Gb ? null : function(bb) {
+               const Lb = bb;
+               if (!Lb || !Number.isFinite(Lb.rank) || !Number.isFinite(Lb.tied) || !Number.isFinite(Lb.total)) return null;
+               return Lb
+             }(Gb.standing),
+             ob = Kb.find(gb),
+             jb = Jb.find(gb),
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L1410-L1420` → after: `L288-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L288-L295) · [Before (L1410-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L1410-L1420)

```diff
-           if (!Array.isArray(Cs)) return {
-             parts: null,
-             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
-           };
-           const ts = Cs.findIndex((ss => !ot(ss)));
-           return -1 !== ts ? {
-             parts: null,
-             error: `Part ${ts+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
-           } : {
-             parts: Cs,
-             error: null
+           const nb = Db + mb * Wb / 2;
+           if (null === hb) zb(nb);
+           else {
+             const Lb = null === Mb ? 0 : Mb.tied - 1,
+               Qb = `YOUR RANK #${fb.format(hb)}${null===Mb?"":` of ${fb.format(Mb.total)}`}`;
+             bb.font = "bold 36px 'Jetbrains Mono', monospace";
+             const Yb = Math.max(20, Math.min(36, Math.floor(34560 / bb.measureText(Qb).width)));
+             xb(Qb, 512, nb - (Lb > 0 ? 15 : 0), Yb, sb, 960, "center"), Lb > 0 && xb(`Tied with ${fb.format(Lb)} other${1===Lb?"":"s"}`, 512, nb + 24, 24, Nb, 960, "center")
```

#### 15. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L1422-L7358` → after: `L297-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L297-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/104.js#L297-L478) · [Before (L1422-L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/104.js#L1422-L7358)

```diff
-         }
-         const Pt = 1 / KC.f.clientTicksPerSecond,
-           Ot = 700,
-           zt = {
-             type: null,
-             parameters: null,
-             state: null,
-             isActive: !1
-           },
-           ht = {
-             progressBar: UC.progressBar.Ft,
-             timedClick: UC.timedClick.icon,
-             gravityBar: UC.gravityBar.icon,
-             precisionBar: UC.precisionBar.icon,
-             rhythmClick: UC.rhythmClick.icon
-           };
- ... (5921 more removed lines; see GitHub link above)
+           if (null === Gb) return;
+           const vb = Ub + rb * Wb / 2;
+           if (pb) xb(`You're in the top ${Yb.k}!`, 512, vb, 40, sb, 960, "center");
+           else if (0 === Kb.length) xb("You're not on this board yet", 512, vb, 34, Nb, 960, "center");
+           else
+             for (const [Yb, Vb] of Kb.entries()) Zb(Vb, Ob[Yb], Ub + (Yb + .5) * Wb, Yb % 2 === 0)
+         }(bb, Ab, Fb, Sb.layoutHeight)
+     }
+ 
+     function kb(bb, Lb) {
+       return Array.isArray(bb) ? bb.slice(0, Lb).filter((bb => bb && Number.isFinite(bb.rank) && Number.isFinite(bb.value))) : []
+     }
+ 
+     function ib(bb, Lb) {
+       const Qb = [];
+       let Yb = !1;
+ ... (166 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/105.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/105.js#L4-L332)

```diff
-   6582: ss => {
-     function Cs(ss) {
-       return ss instanceof Map ? ss.clear = ss.delete = ss.set = function() {
-         throw new Error("map is read-only")
-       } : ss instanceof Set && (ss.add = ss.clear = ss.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(ss), Object.getOwnPropertyNames(ss).forEach((ts => {
-         const ks = ss[ts],
-           os = typeof ks;
-         "object" !== os && "function" !== os || Object.isFrozen(ks) || Cs(ks)
-       })), ss
-     }
-     class ts {
-       constructor(ss) {
-         void 0 === ss.data && (ss.data = {}), this.data = ss.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   6732: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       reportCarriedGlLossWait: () => Vb
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/105.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/105.js#L334-L450)

```diff
- 
-     function Ws(ss, Cs) {
-       "." === ss.input[ss.index - 1] && Cs.ignoreMatch()
-     }
- 
-     function is(ss, Cs) {
-       void 0 !== ss.className && (ss.scope = ss.className, delete ss.className)
-     }
- 
-     function rs(ss, Cs) {
-       Cs && ss.beginKeywords && (ss.Jx = "\\b(" + ss.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ss.__beforeBegin = Ws, ss.keywords = ss.keywords || ss.beginKeywords, delete ss.beginKeywords, void 0 === ss.relevance && (ss.relevance = 0))
-     }
- 
-     function Zs(ss, Cs) {
-       Array.isArray(ss.illegal) && (ss.illegal = Hs(...ss.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var Yb = Qb(5951);
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/105.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/105.js#L453-L477)

```diff
-       function Cs(Cs, ts) {
-         return new RegExp(ps(Cs), "m" + (ss.case_insensitive ? "i" : "") + (ss.unicodeRegex ? "u" : "") + (ts ? "g" : ""))
-       }
-       class ts {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(ss, Cs) {
-           Cs.position = this.position++, this.matchIndexes[this.matchAt] = Cs, this.regexes.push([Cs, ss]), this.matchAt += Ts(ss) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const ss = this.regexes.map((ss => ss[1]));
-           this.matcherRe = Cs(ws(ss, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, Yb.e)(bb.message, bb.code, void 0, {}, {})
+       } catch (Lb) {
+         console.warn("Couldn't report the last page's WebGL context wait", Lb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/106.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/106.js#L2)

```diff
- export const ids = [106];
+ export const ids = [106, 122];
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L116` → after: `L4-L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/106.js#L4-L7385) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/106.js#L4-L116)

```diff
-   6601: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Hs
-     });
-     const ks = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       os = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       Es = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Ps = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Os = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       zs = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var hs = ts(6604),
-       ps = ts(6612);
-     const xs = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Ds = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function qs(ss) {
- ... (97 more removed lines; see GitHub link above)
+     6861: (bb, Lb, Qb) => {
+       Qb.d(Lb, {
+         c: () => kb,
+         d: () => ib
+       });
+       var Yb = Qb(1385),
+         Vb = Qb.n(Yb),
+         Hb = Qb(73),
+         Sb = Qb(1477),
+         rb = Qb(6864),
+         fb = Qb(2367),
+         mb = Qb(3813),
+         Ab = Qb(6870),
+         Fb = Qb(1569);
+       const wb = new WeakMap;
+       let Xb = 0;
+ ... (7366 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L5` → after: `L4-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/107.js#L4-L1724) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/107.js#L4-L5)

```diff
-   6604: ss => {
-     ss.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   6744: bb => {
+     function Lb(bb) {
+       return bb instanceof Map ? bb.clear = bb.delete = bb.set = function() {
+         throw new Error("map is read-only")
+       } : bb instanceof Set && (bb.add = bb.clear = bb.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(bb), Object.getOwnPropertyNames(bb).forEach((Qb => {
+         const Yb = bb[Qb],
+           Vb = typeof Yb;
+         "object" !== Vb && "function" !== Vb || Object.isFrozen(Yb) || Lb(Yb)
+       })), bb
+     }
+     class Qb {
+       constructor(bb) {
+         void 0 === bb.data && (bb.data = {}), this.data = bb.data, this.isMatchIgnored = !1
+       }
+ ... (1705 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L5` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/108.js#L4-L112) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/108.js#L4-L5)

```diff
-   6612: ss => {
-     ss.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   6758: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Tb
+     });
+     const Yb = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Vb = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Hb = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       Sb = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       rb = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       fb = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var mb = Qb(6767),
+       Ab = Qb(6771);
+     const Fb = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       wb = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Xb(bb) {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/109.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/109.js#L2)

```diff
- export const ids = [109, 746];
+ export const ids = [109];
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L1933` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/109.js#L4-L5) · [Before (L4-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/109.js#L4-L1933)

```diff
-   56357: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => qs,
-       f: () => Ds,
-       j: () => xs,
-       l: () => hs,
-       m: () => Ps,
-       o: () => ps,
-       s: () => Os
-     });
-     var ks = ts(49),
-       os = ts(56315),
-       Es = ts(56326);
-     const Ps = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new os.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ss => {
- ... (1914 more removed lines; see GitHub link above)
+   6767: bb => {
+     bb.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L32742` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/110.js#L4-L9) · [Before (L4-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/110.js#L4-L32742)

```diff
-     8418: (ss, Cs, ts) => {
-       ts.d(Cs, {
-         c: () => ws
-       });
-       var ks = ts(49),
-         os = ts(1766),
-         Es = ts(1824),
-         Ps = ts(2693),
-         Os = ts(1343),
-         zs = ts(1778),
-         hs = ts(1649),
-         ps = ts(1679),
-         xs = ts(1325),
-         Ds = ts.n(xs),
-         qs = ts(8410),
-         fs = ts(1516);
- ... (32723 more removed lines; see GitHub link above)
+   6771: bb => {
+     bb.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const bb in modules) Object.freeze(modules[bb]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 754];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4` → after: `L4-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L4-L839) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L4)

```diff
-   6620: (ss, Cs, ts) => {
+   57086: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Xb,
+       g: () => wb,
+       j: () => Fb,
+       n: () => mb,
+       r: () => Sb,
+       s: () => Ab,
+       v: () => rb
+     });
+     var Yb = Qb(73),
+       Vb = Qb(57051),
+       Hb = Qb(57059);
+     const Sb = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Vb.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (bb => {
+ ... (820 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L8-L2821` → after: `L1239-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1239-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L1239-L4521) · [Before (L8-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L8-L2821)

```diff
-     const ks = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (2798 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         title: Lb,
+         summary: Qb,
+         children: Vb,
+         isCalm: rb = !1,
+         isElsewhere: fb = !1,
+         defaultOpen: mb = !1,
+         isOpen: Ab,
+         onToggle: Fb,
+         className: wb
+ ... (3267 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2823-L2829` → after: `L4523-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4523-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L4523-L4524) · [Before (L2823-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2823-L2829)

```diff
- export type TempParticleSystemOpts = ParticleSystemOpts & {
- 	dir1: number[]
- 	dir2: number[]
- 	pos1: number[]
- 	pos2: number[]
- 	manualEmitCount: number
- 	hideDist: number
+ function ZY(bb) {
+   return bb.charAt(0).toUpperCase() + bb.slice(1)
```

#### 5. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2832-L2835` → after: `L4528-L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4528-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L4528-L4532) · [Before (L2832-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2832-L2835)

```diff
- export type ParticlePresetOpts = {
- 	presetId: ParticlePresetId
- 	pos1: number[]
- 	pos2: number[]
+ function vY(bb) {
+   return [...new Set(bb.flatMap((bb => {
+     const Lb = bb.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "");
+     return (0, AL.i)(Lb, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, AL.p).map((bb => bb[0])).filter((bb => !nY.has(bb)))
+   })))]
```

#### 6. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2838-L2861` → after: `L4535-L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4535-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L4535-L4996) · [Before (L2838-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2838-L2861)

```diff
- export type ParticleSystemOpts = {
- 	texture: string
- 	minLifeTime: number
- 	maxLifeTime: number
- 	minEmitPower: number
- 	maxEmitPower: number
- 	minSize: number
- 	maxSize: number
- 	gravity: number[]
- 	velocityGradients: VelocityGradient[]
- 	colorGradients: TimeColorGradient[] | RandomColorGradient[]
- 	blendMode: ParticleSystemBlendMode
- }
- 
- export type VelocityGradient = {
- 	timeFraction: number
- ... (8 more removed lines; see GitHub link above)
+ function RY(bb, Lb) {
+   var Qb;
+   const Yb = (null !== (Qb = bb.parts) && void 0 !== Qb ? Qb : []).map((bb => {
+       return {
+         why: bb.why,
+         lines: (Lb = bb.code, new Set(Lb.split("\n").map((bb => bb.trim())).filter((bb => bb.length > 1))))
+       };
+       var Lb
+     })),
+     Vb = qY(bb.before, bb.after);
+   let Hb = 1;
+   const Sb = Vb.flatMap(((bb, Lb) => {
+       if ("hunk" !== bb.kind) return Hb++, [];
+       let Qb;
+       for (const Vb of Yb) {
+         const Lb = bb.added.filter((bb => Vb.lines.has(bb.trim()))).length;
+ ... (446 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2864-L2865` → after: `L4999-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4999-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L4999-L5005) · [Before (L2864-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2864-L2865)

```diff
- export type RandomColorGradient = {
- 	color: [number, number, number]
+ function iV(bb, Lb, Qb) {
+   const Yb = {
+     categories: kV(bb, Qb)
+   };
+   if ("unsafeContext" === Lb) return bb("aiHelperRefusal:codeFlagged", Yb);
+   const Vb = bb("personalInfo" === Lb ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", Yb);
+   return Qb.includes("selfharm") ? `${Vb} ${bb("aiHelperRefusal:helpline",{site:"findahelpline.com"})}` : Vb
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2868` → after: `L5008-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5008-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5008-L5012) · [Before (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2868)

```diff
- export type ParticlePresetId = keyof _TypeOf["particlePresets"]
+ function aV(bb, Lb) {
+   return Lb.length > 0 ? bb("aiHelperRefusal:answerFlagged", {
+     categories: kV(bb, Lb)
+   }) : bb("aiHelperRefusal:answerFailedCheck")
+ }
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2870-L2874` → after: `L5014-L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5014-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5014-L5027) · [Before (L2870-L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2870-L2874)

```diff
- export type AnimationSchema = Readonly<{
- 	animationDurationMs: number
- 	loop?: LoopModeSchema
- 	nodeAnimations?: NodeSkeletonAnimationSchema
- }>
+ function lV(bb) {
+   const Lb = [];
+   return zV(bb, 0, !1, Lb), Lb.map((bb => bb.trim())).filter((bb => "" !== bb))
+ }
+ const NV = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+ function sV(bb, Lb) {
+   let Qb = Lb - 1;
+   for (; Qb >= 0 && /\s/.test(bb[Qb]);) Qb--;
+   if (Qb < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(bb[Qb])) return !0;
+   let Yb = Qb;
+   for (; Yb > 0 && /[\w$]/.test(bb[Yb - 1]);) Yb--;
+   return NV.has(bb.slice(Yb, Qb + 1))
+ }
```

#### 10. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2876-L2880` → after: `L5029-L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5029-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5029-L5042) · [Before (L2876-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2876-L2880)

```diff
- export type BlockbenchAnimationSchema = Readonly<{
- 	animation_length: number // The duration of the animation in seconds.
- 	loop?: BlockbenchLoopModeSchema
- 	bones?: BlockbenchBonesAnimationSchema
- }>
+ function xV(bb, Lb) {
+   let Qb = !1;
+   for (let Yb = Lb + 1; Yb < bb.length; Yb++) {
+     const Lb = bb[Yb];
+     if ("\\" === Lb) Yb++;
+     else {
+       if ("\n" === Lb) break;
+       if (Qb) Qb = "]" !== Lb;
+       else if ("[" === Lb) Qb = !0;
+       else if ("/" === Lb) return Yb + 1
+     }
+   }
+   return Lb + 1
+ }
```

#### 11. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2882` → after: `L5044-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5044-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5044-L5073) · [Before (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2882)

```diff
- export type LoopModeSchema = boolean | "hold-on-last-frame"
+ function zV(bb, Lb, Qb, Yb) {
+   let Vb = Lb,
+     Hb = 0;
+   for (; Vb < bb.length;) {
+     const Lb = bb[Vb],
+       Sb = bb[Vb + 1];
+     if ("/" === Lb && "/" === Sb) {
+       const Lb = bb.indexOf("\n", Vb);
+       Yb.push(bb.slice(Vb + 2, -1 === Lb ? bb.length : Lb)), Vb = -1 === Lb ? bb.length : Lb
+     } else if ("/" === Lb && "*" === Sb) {
+       const Lb = bb.indexOf("*/", Vb + 2);
+       Yb.push(bb.slice(Vb + 2, -1 === Lb ? bb.length : Lb)), Vb = -1 === Lb ? bb.length : Lb + 2
+     } else if ("/" === Lb && sV(bb, Vb)) Vb = xV(bb, Vb);
+     else if ('"' === Lb || "'" === Lb || "`" === Lb) {
+       const Qb = Yb.length;
+       Yb.push("");
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2884` → after: `L5075-L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5075-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5075-L5119) · [Before (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2884)

```diff
- export type AnimationTimelineSchema = readonly KeyframeSchema[]
+ function PV(bb, Lb) {
+   const Qb = new Map;
+   for (const Vb of lV(bb)) {
+     var Yb;
+     Qb.set(Vb, (null !== (Yb = Qb.get(Vb)) && void 0 !== Yb ? Yb : 0) + 1)
+   }
+   return lV(Lb).filter((bb => {
+     var Lb;
+     const Yb = null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : 0;
+     return Qb.set(bb, Yb - 1), Yb <= 0
+   }))
+ }
+ async function gV(bb, Lb, Qb, Yb) {
+   try {
+     return await (0, LL.postToGameServer)(bb, Lb, Yb)
+   } catch (Vb) {
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2886-L2891` → after: `L5121-L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5121-L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5121-L5303) · [Before (L2886-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2886-L2891)

```diff
- export type KeyframeSchema = Readonly<{
- 	timeFraction: number
- 	rotation?: LerpPointSchema // Rotations are assumed to be in radians.
- 	position?: LerpPointSchema // Position offsets in mesh-local units; (0, 0, 0) means the node's rest pose.
- 	scale?: LerpPointSchema // Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is.
- }>
+ function pV(bb, Lb) {
+   var Qb;
+   const Yb = Lb && null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : [],
+     Vb = Yb.length >= 2 ? Yb : Object.values(bb).flat();
+   return Vb.length < 2 ? "Usually under a minute." : `Usually ${function(bb){const Lb=Math.max(5,5*Math.round(bb/5e3));if(Lb<60)return`about ${Lb} seconds`;const Qb=10*Math.round(bb/1e4),Yb=Math.floor(Qb/60),Vb=Qb%60,Hb=`${Yb} ${1===Yb?"minute":"minutes"}`;return 0===Vb?`about ${ … [truncated]
+ }
+ var MV = Qb(1852),
+   oV = Qb(6850),
+   jV = Qb(57005),
+   IV = Qb(57036);
+ var EV = Qb(8537),
+   OV = Qb(40391);
+ const BV = "aiHelperChatGptNotice",
+   hV = new OV.e((() => {
+     nQ.j.setItem(BV, !0)
+   }), {
+ ... (167 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2893-L2903` → after: `L5305-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5305-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5305-L5310) · [Before (L2893-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2893-L2903)

```diff
- export type LerpPointSchema =
- 	| Point
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			point: Point
- 	  }>
- 	| Readonly<{
- 			lerpMode?: LerpModeSchema
- 			pre: Point // When lerping towards a point, we lerp towards its pre.
- 			post: Point // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function yV(bb, Lb) {
+   return bb.filter((bb => bb.path !== Lb)).map((bb => ({
+     path: bb.path,
+     line: cV(bb.before, bb.after)
+   })))
+ }
```

#### 15. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2905` → after: `L5312-L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5312-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5312-L5314) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2905)

```diff
- export type Point = Readonly<Vec3>
+ function WV(bb) {
+   return `Moving to ${bb} code\u2026`
+ }
```

#### 16. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2907` → after: `L5316-L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5316-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5316-L5318) · [Before (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2907)

```diff
- export type LerpModeSchema = "linear" | "catmull-rom-spline"
+ function DV(bb) {
+   return bb.fromLine === bb.toLine ? `line ${bb.fromLine}` : `lines ${bb.fromLine}-${bb.toLine}`
+ }
```

#### 17. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2909` → after: `L5320-L5323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5320-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5320-L5323) · [Before (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2909)

```diff
- export type BlockbenchLoopModeSchema = boolean | "hold_on_last_frame"
+ function UV(bb) {
+   const Lb = bb.text.length > 4e3 ? `${bb.text.slice(0,4e3)}\n...` : bb.text;
+   return `The part I picked (${bb.path}, ${DV(bb)}):\n\`\`\`\n${Lb}\n\`\`\``
+ }
```

#### 18. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2911` → after: `L5325-L5335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5325-L5335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5325-L5335) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2911)

```diff
- export type BlockbenchAnimationTimelineSchema<P = Point> = P | Readonly<Record<TimestampString, BlockbenchAnimationFrameSchema<P>>>
+ function ZV(bb) {
+   let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   switch (bb.action) {
+     case "explain":
+       return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${UV(bb)}`;
+     case "fix":
+       return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${UV(bb)}`;
+     case "change":
+       return `${Lb.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${UV(bb)}`
+   }
+ }
```

#### 19. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2913` → after: `L5337-L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5337-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5337-L5395) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2913)

```diff
- export type TimestampString = string
+ function nV(bb) {
+   let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+   const Qb = DV(bb);
+   switch (bb.action) {
+     case "explain":
+       return `Explain ${Qb}`;
+     case "fix":
+       return `Fix ${Qb}`;
+     case "change":
+       return `${Lb.trim()} (${Qb})`
+   }
+ }
+ var vV = Qb(57027),
+   RV = Qb(56849),
+   dV = Qb(6786),
+   bH = Qb(56840),
+ ... (43 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2915-L2921` → after: `L5397-L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5397-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5397-L5403) · [Before (L2915-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2915-L2921)

```diff
- export type BlockbenchAnimationFrameSchema<P = Point> =
- 	| P
- 	| Readonly<{
- 			lerp_mode?: BlockbenchLerpModeSchema
- 			pre?: P // When lerping towards a point, we lerp towards its pre.
- 			post: P // When lerping away from a point, we lerp away from its post.
- 	  }>
+ function mH(bb, Lb, Qb) {
+   let Yb;
+   const Vb = Hb => {
+     Lb < Hb.getStart(bb) || Lb >= Hb.getEnd() || (tL().isFunctionLike(Hb) && Lb > Hb.getStart(bb) && (Yb = void 0), tL().isCallExpression(Hb) && (Lb >= Hb.expression.getEnd() || Qb <= Hb.expression.getEnd()) && (Yb = Hb), tL().forEachChild(Hb, Vb))
+   };
+   return Vb(bb), Yb && (0, uL.h)(Yb, bb) ? Yb : void 0
+ }
```

#### 21. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2923` → after: `L5405-L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5405-L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5405-L5411) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2923)

```diff
- export type BlockbenchLerpModeSchema = "linear" | "catmullrom"
+ function AH(bb, Lb, Qb) {
+   let Yb;
+   const Vb = Hb => {
+     Lb < Hb.getStart(bb) || Qb > Hb.getEnd() || (Yb = Hb, tL().forEachChild(Hb, Vb))
+   };
+   return Vb(bb), Yb
+ }
```

#### 22. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2925` → after: `L5413-L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5413-L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5413-L5415) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2925)

```diff
- export type NodeSkeletonAnimationSchema = Readonly<Record<NodeName, NodeAnimationSchema>>
+ function FH(bb) {
+   return bb.toLowerCase().replace(/[^a-z0-9]/g, "")
+ }
```

#### 23. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2927` → after: `L5417-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5417-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5417-L5437) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2927)

```diff
- export type NodeName = string
+ function wH(bb, Lb) {
+   const Qb = FH(bb);
+   if (!Qb) return;
+   const Yb = Lb.find((bb => FH(bb) === Qb));
+   if (Yb) return `"${Yb}"`;
+   const Vb = Lb.filter((bb => {
+     const Lb = FH(bb);
+     return Lb.includes(Qb) || Qb.includes(Lb)
+   })).sort(((bb, Lb) => bb.length - Lb.length));
+   if (Vb.length > 0) return Vb.slice(0, 2).map((bb => `"${bb}"`)).join(" or ");
+   const Hb = new Set(bb.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
+   let Sb;
+   for (const rb of Lb) {
+     const bb = rb.toLowerCase().split(/[^a-z0-9]+/).filter((bb => Hb.has(bb))).length;
+     bb > 0 && (!Sb || bb > Sb.shared) && (Sb = {
+       option: rb,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2929-L2931` → after: `L5439-L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5439-L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5439-L5445) · [Before (L2929-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2929-L2931)

```diff
- export type NodeAnimationSchema = Readonly<{
- 	timeline: AnimationTimelineSchema
- }>
+ function XH(bb) {
+   for (let Lb = bb; Lb && !tL().isSourceFile(Lb); Lb = Lb.parent)
+     if (tL().isExpressionWithTypeArguments(Lb)) {
+       if (tL().isHeritageClause(Lb.parent) && Lb.parent.token === tL().SyntaxKind.ImplementsKeyword) return !0
+     } else if (tL().isTypeNode(Lb)) return !0;
+   return !1
+ }
```

#### 25. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2933` → after: `L5447-L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5447-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5447-L5591) · [Before (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2933)

```diff
- export type BlockbenchBonesAnimationSchema = Readonly<Record<NodeName, BlockbenchBoneAnimationSchema>>
+ function GH(bb) {
+   var Lb;
+   let Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+     Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+   const Vb = YH(Yb && !Qb),
+     Hb = fH(Qb, Yb);
+   Hb.updateFile(Vb, bb || "\n");
+   const Sb = Hb.getSourceFile(Vb),
+     rb = null === (Lb = Hb.languageService.getProgram()) || void 0 === Lb ? void 0 : Lb.getTypeChecker();
+   if (!Sb || !rb) return [];
+   const fb = new Set,
+     mb = Hb.languageService.getSyntacticDiagnostics(Vb)[0];
+   if (void 0 !== (null === mb || void 0 === mb ? void 0 : mb.start)) {
+     var Ab, Fb;
+     const Lb = Sb.getLineAndCharacterOfPosition(mb.start).line,
+       Qb = null !== (Ab = null === (Fb = bb.split("\n")[Lb]) || void 0 === Fb ? void 0 : Fb.trim()) && void 0 !== Ab ? Ab : "",
+ ... (129 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2935-L2941` → after: `L5593-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5593-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5593-L5595) · [Before (L2935-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2935-L2941)

```diff
- export type BlockbenchBoneAnimationSchema = Readonly<{
- 	rotation?: BlockbenchAnimationTimelineSchema // Blockbench rotations are in degrees.
- 	position?: BlockbenchAnimationTimelineSchema // Blockbench position offsets in mesh-local units; rest pose is (0, 0, 0).
- 	// Multipliers of the node's own scale, clamped to -16..16; (1, 1, 1) leaves it as it is. A number scales every axis
- 	// alike, as Blockbench writes a uniform scale.
- 	scale?: BlockbenchAnimationTimelineSchema<Point | number>
- }>
+ function TH(bb) {
+   return bb.replace(/^Line \d+ /, "")
+ }
```

#### 27. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2943` → after: `L5597-L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5597-L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5597-L5610) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2943)

```diff
- export type MobId = LifeformId
+ function kH(bb) {
+   const Lb = new Map;
+   for (const Vb of bb.split("\n")) {
+     var Qb;
+     const bb = /^(?:async\s+)?function\s*\*?\s*(\w+)\s*\(|^(\w+)\s*=\s*(?:async\s*)?(?:\([^()]*\)\s*=>|function\b|\w+\s*=>)/.exec(Vb),
+       Hb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb[1]) && void 0 !== Qb ? Qb : null === bb || void 0 === bb ? void 0 : bb[2];
+     var Yb;
+     if (Hb) Lb.set(Hb, (null !== (Yb = Lb.get(Hb)) && void 0 !== Yb ? Yb : 0) + 1)
+   }
+   return [...Lb].flatMap((bb => {
+     let [Lb, Qb] = bb;
+     return Qb > 1 ? [`${Lb} is in the code ${Qb} times, so only the last one runs. Put them together in one ${Lb}.`] : []
+   }))
+ }
```

#### 28. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2945` → after: `L5612-L5638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5612-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5612-L5638) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2945)

```diff
- export type MobDbId = string
+ function iH(bb, Lb) {
+   var Qb, Yb, Vb, Hb;
+   const Sb = Lb.after.split("\n"),
+     rb = bb => {
+       var Lb, Qb;
+       const Yb = null !== (Lb = null === (Qb = Sb[bb]) || void 0 === Qb ? void 0 : Qb.trim()) && void 0 !== Lb ? Lb : "";
+       return "" === Yb ? void 0 : {
+         line: bb + 1,
+         text: Yb.length > 50 ? `${Yb.slice(0,47)}...` : Yb
+       }
+     },
+     fb = /^Line (\d+) /.exec(bb);
+   if (fb) return rb(Number(fb[1]) - 1);
+   const mb = /^([\w$]+) is in the code \d+ times\b/.exec(bb);
+   if (mb) {
+     const bb = mb[1].replaceAll("$", "\\$"),
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2947` → after: `L5640-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5640-L5642) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2947)

```diff
- export type BlockName = string
+ function aH(bb) {
+   return /^Line \d+ stops all of this code from running: "/.test(bb)
+ }
```

#### 30. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2949` → after: `L5644-L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5644-L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5644-L5646) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2949)

```diff
- export type BlockId = number
+ function lH(bb) {
+   return /^Line \d+ (?:stops all of this code from running|never runs): "/.test(bb)
+ }
```

#### 31. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2951-L2954` → after: `L5648-L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5648-L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5648-L5682) · [Before (L2951-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2951-L2954)

```diff
- export type WorldBlockChangedInfo = {
- 	cause: WorldBlockChangedCause | null
- 	/** Cause FluidFlow: the cell the fluid flows in from, so a claim can let its own water flow within it */
- 	flowFrom?: readonly [number, number, number]
+ function NH(bb) {
+   return bb.replace(/^Line \d+ (\w)/, ((bb, Lb) => Lb.toUpperCase()))
+ }
+ const sH = new Set([tL().SyntaxKind.EqualsToken, tL().SyntaxKind.QuestionQuestionEqualsToken, tL().SyntaxKind.BarBarEqualsToken]);
+ 
+ function xH(bb) {
+   const Lb = tL().createSourceFile("worldCode.js", bb, tL().ScriptTarget.Latest, !0, tL().ScriptKind.JS),
+     Qb = Lb.statements.flatMap((bb => tL().isVariableStatement(bb) ? bb.declarationList.declarations.filter((bb => tL().isIdentifier(bb.name) && "CONFIG" === bb.name.text)) : [])),
+     Yb = 1 === Qb.length ? Qb[0].initializer : void 0;
+   if (!Yb || !tL().isObjectLiteralExpression(Yb)) return [];
+   const Vb = new Set;
+   for (const fb of Yb.properties) {
+     if (!tL().isPropertyAssignment(fb) && !tL().isShorthandPropertyAssignment(fb) && !tL().isMethodDeclaration(fb)) return [];
+     if (tL().isComputedPropertyName(fb.name)) return [];
+     Vb.add(fb.name.text)
+   }
+ ... (19 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2957` → after: `L5685-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5685-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5685-L5693) · [Before (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2957)

```diff
- export type WorldBlockChangedCause = "Paintball" | "FloorCreator" | "Sapling" | "StemFruit" | "MeltingIce" | "Explosion" | "AutoShape" | "FluidFlow"
+ function zH(bb, Lb) {
+   var Qb;
+   const Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== Lb.path && (0, kb.f)(Lb.path)),
+     Vb = !0 === (null === (Qb = Lb.path) || void 0 === Qb ? void 0 : Qb.endsWith(".ts")),
+     Hb = Lb => [...bb.codeWarnings(Lb, Yb), ...GH(Lb, Yb, Vb), ...kH(Lb), ...xH(Lb)],
+     Sb = new Set(Hb(Lb.before).map(TH));
+   return Hb(Lb.after).filter((bb => !Sb.has(TH(bb))))
+ }
+ const PH = "Looking up";
```

#### 33. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2959-L2961` → after: `L5695-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5695-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5695-L5699) · [Before (L2959-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2959-L2961)

```diff
- export type GameChunk = {
- 	blockData: any
- 	extraInfo: PersistedExtraInfo
+ function gH(bb) {
+   return {
+     ...bb,
+     call: void 0
+   }
```

#### 34. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2963-L4562` → after: `L5701-L17753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L5701-L17753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/111.js#L5701-L17753) · [Before (L2963-L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/111.js#L2963-L4562)

```diff
- 
- export type PersistedExtraInfo = {
- 	specialBlocks: any[]
- 	entities: any[]
- 	// We allow games and plugins to store custom metadata in the chunk,
- 	// but that metadata should be:
- 	// - minimal, to avoid issues where the chunk is too large to store;
- 	// - updated infrequently, to avoid excessive writes to the DB.
- 	customMetadata: any
- }
- 
- export type StairsCorner = (_TypeOf["stairsCorners"])[number]
- 
- export type MobType = (_TypeOf["mobTypes"])[number]
- 
- export type ItemAttributes = {
- ... (1584 more removed lines; see GitHub link above)
+ const JH = 15e3,
+   eH = new Map;
+ const KH = function(bb) {
+     let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "bloxd_worldCodeAi";
+     if ("undefined" === typeof indexedDB) return bb;
+     let Qb = "unknown",
+       Yb = null;
+     const Vb = () => (Yb ??= new Promise(((bb, Qb) => {
+         const Vb = indexedDB.open(Lb, 1);
+         Vb.onupgradeneeded = () => {
+           Vb.result.createObjectStore(vQ)
+         }, Vb.onsuccess = () => {
+           const Lb = Vb.result;
+           Lb.onversionchange = () => {
+             Lb.close(), Yb = null
+           }, Lb.onclose = () => {
+ ... (12037 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (482 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112, 271];
+ export const ids = [112];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L61` → after: `L4-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4-L63) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4-L61)

```diff
-   39621: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ds
-     });
-     var ks = ts(49),
-       os = ts(2347),
-       Es = ts(39625),
-       Ps = ts.n(Es),
-       Os = ts(5982),
-       zs = ts(2295),
-       hs = ts(1762),
-       ps = ts(91),
-       xs = ts(740),
-       Ds = ts(404),
-       qs = ts(1325),
-       fs = ts.n(qs),
- ... (42 more removed lines; see GitHub link above)
+     8501: (bb, Lb, Qb) => {
+       Qb.d(Lb, {
+         d: () => ab
+       });
+       var Yb = Qb(73),
+         Vb = Qb(1811),
+         Hb = Qb(1868),
+         Sb = Qb(2713),
+         rb = Qb(1400),
+         fb = Qb(1821),
+         mb = Qb(1710),
+         Ab = Qb(1729),
+         Fb = Qb(1385),
+         wb = Qb.n(Fb),
+         Xb = Qb(8498),
+         Gb = Qb(1569);
+ ... (44 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L63-L64` → after: `L65-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L65-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L65-L76) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L63-L64)

```diff
-       keyboardSettled() {
-         this.saved && (this.settled = !0, this.putBack())
+       var kb = Qb(1477),
+         ib = Qb(1694);
+ 
+       function ab(bb) {
+         ib.NotificationProvider.showCustomPopup({
+           body: () => (0, Gb.jsx)(lb, {
+             ...bb
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L66-L69` → after: `L78-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L78-L84) · [Before (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L66-L69)

```diff
-       putBack() {
-         if (!this.saved) return;
-         if (this.touchesDown > 0) return void(this.due = !0);
-         this.due = !1;
+ 
+       function lb(bb) {
+         let {
+           schematicId: Lb,
+           canOverride: Qb,
+           onApprovalChanged: Fb
+         } = bb;
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L71-L99` → after: `L86-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L86-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L86-L98) · [Before (L71-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L71-L99)

```diff
-           x: ss,
-           y: Cs,
-           viewportTop: ts,
-           viewportLeft: ks
-         } = this.saved, os = window.visualViewport;
-         if (window.scrollX === ss && window.scrollY === Cs && os.offsetTop === ts && os.offsetLeft === ks || window.scrollTo(ss, Cs), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const ss of Ks) window.removeEventListener(ss, this.countTouches, {
-             capture: !0
-           })
-         }
-       }
-     };
-     bs.c.onRelease((() => {
-       Rs.keyboardSettled()
-     }));
- ... (13 more removed lines; see GitHub link above)
+           t: wb
+         } = (0, kb.F)(), {
+           userContext: Xb
+         } = (0, rb.e)(), ib = (0, Sb.e)(), [ab, lb] = (0, Yb.useState)(null), [Nb, sb] = (0, Yb.useState)(null), [xb, zb] = (0, Yb.useState)(!1), Pb = (0, Yb.useCallback)((() => {
+           sb(null), Hb.c.getGameApprovalInfo(Xb, Lb).then((bb => {
+             ib.current && lb(bb)
+           })).catch((bb => {
+             console.error("Failed to get game approval info", bb), ib.current && sb(wb("studio:approvalLoadFailed"))
+           }))
+         }), [Xb, Lb, ib, wb]);
+         (0, Yb.useEffect)((() => {
+           Pb()
+         }), [Pb]);
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L101-L134` → after: `L100-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L100-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L100-L106) · [Before (L101-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L101-L134)

```diff
-           var Cs;
-           ss.target instanceof Node && null !== (Cs = zs.current) && void 0 !== Cs && Cs.contains(ss.target) || ts(!1)
-         };
-         return document.addEventListener("pointerdown", ss, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", ss, {
-             capture: !0
-           })
-         }
-       }), [Cs]), (0, ks.useEffect)((() => {
-         const ss = os - performance.now();
-         if (!Cs || ss <= 0) return;
-         const ts = setTimeout((() => {
-           Es(0)
- ... (18 more removed lines; see GitHub link above)
+           xb || (zb(!0), Hb.c.setGameApproval(Xb, Lb, bb).then((() => {
+             null === Fb || void 0 === Fb || Fb(), ib.current && Pb()
+           })).catch((bb => {
+             console.error("Failed to set game approval", bb)
+           })).finally((() => {
+             ib.current && zb(!1)
+           })))
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L136-L245` → after: `L108-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L108-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L108-L186) · [Before (L136-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L136-L245)

```diff
-         os();
-         const Es = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(os);
-         null === Es || void 0 === Es || Es.observe(null !== (ss = ks.closest(".Chat")) && void 0 !== ss ? ss : ks);
-         const Ps = (0, Us.v)(os);
-         return () => {
-           null === Es || void 0 === Es || Es.disconnect(), Ps()
-         }
-       }), [Cs]);
-       const xs = os > performance.now();
-       return (0, ys.jsxs)("div", {
-         ref: zs,
-         className: "QuickChat",
-         children: [(0, ys.jsx)("button", {
-           type: "button",
-           className: fs()("QuickChatIconWrapper SmallTextLight", {
-             Open: Cs
- ... (94 more removed lines; see GitHub link above)
+         return (0, Gb.jsxs)("div", {
+           className: "ApprovalInfoPopupBody",
+           children: [(0, Gb.jsx)("h1", {
+             className: "ApprovalInfoPopupTitle",
+             children: wb("studio:approvalTitle")
+           }), !ab && !Nb && (0, Gb.jsx)("div", {
+             className: "ApprovalInfoPopupLoader",
+             children: (0, Gb.jsx)(fb.c, {})
+           }), Nb && (0, Gb.jsx)("div", {
+             className: "ApprovalInfoPopupError",
+             children: Nb
+           }), ab && (0, Gb.jsxs)(Gb.Fragment, {
+             children: [(0, Gb.jsx)(Tb, {
+               info: ab
+             }), Qb && (0, Gb.jsxs)("div", {
+               className: "ApprovalInfoPopupActions",
+ ... (63 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L248` → after: `L189-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L189-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L189-L247) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L248)

```diff
-         Ss.current = !1, As(!1), PC.current.blur()
+         const {
+           t: bb,
+           selectedLanguage: Lb
+         } = (0, Vb.F)();
+         return {
+           statusText: Lb => bb(Hb[Lb]),
+           rowText: Qb => {
+             const Hb = (bb, Qb) => (0, Yb.fb)((0, Vb.p)(Lb.code, bb), 0, Qb),
+               Sb = (Lb, Qb) => null === Qb ? Lb : bb("studio:approvalWithMinDays", {
+                 value: Lb,
+                 days: Qb
+               });
+             switch (Qb.kind) {
+               case "ownerAccountAge": {
+                 const Lb = Qb.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L252-L253` → after: `L251-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L251-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L251-L264) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L252-L253)

```diff
-         tC.current = ss, ms(ss)
-       }
+         return null === bb.manualOverride && bb.rows.some((bb => "reportHold" === bb.kind && !bb.passed))
+       }
+     },
+     8474: (bb, Lb, Qb) => {
+       Qb.d(Lb, {
+         b: () => Fb,
+         e: () => Sb,
+         f: () => rb
+       });
+       Qb(8469);
+       var Yb = Qb(73),
+         Vb = Qb(6780),
+         Hb = Qb(1569);
+       const Sb = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L255-L257` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L266-L267) · [Before (L255-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L255-L257)

```diff
-       function DC() {
-         const ss = PC.current.value;
-         PC.current.value = "", qC(ss)
+       function rb(bb, Lb) {
+         return bb === Lb ? bb : `${bb} (${Lb})`
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L261` → after: `L271-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L271-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L271-L284) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L261)

```diff
-         (0, vs.k)(ss), Us.current = 0, xC(!1)
+         const Lb = [];
+         let Qb = 0;
+         for (const Yb of bb.matchAll(Sb)) {
+           Yb.index > Qb && Lb.push(bb.slice(Qb, Yb.index));
+           const [, Vb, Sb, fb, mb, Ab, Fb] = Yb;
+           void 0 !== Vb ? Lb.push(rb(Vb, Sb)) : void 0 !== fb || void 0 !== mb ? Lb.push((0, Hb.jsx)("strong", {
+             children: null !== fb && void 0 !== fb ? fb : mb
+           }, Yb.index)) : void 0 !== Ab ? Lb.push((0, Hb.jsx)("em", {
+             children: Ab
+           }, Yb.index)) : Lb.push((0, Hb.jsx)("code", {
+             children: Fb
+           }, Yb.index)), Qb = Yb.index + Yb[0].length
+         }
+         return Qb < bb.length && Lb.push(bb.slice(Qb)), Lb
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L265-L269` → after: `L288-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L288-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L288-L297) · [Before (L265-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L265-L269)

```diff
-         0 === Us.current && (Ws.current = PC.current.value);
-         const ts = (0, vs.g)(Us.current + ss, Cs);
-         Us.current = ts.stepsBack, PC.current.value = 0 === ts.stepsBack ? Ws.current : ts.text, setTimeout((() => {
-           PC.current && PC.current.setSelectionRange(-1, -1)
-         }), 0)
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const Yb = bb.map(((bb, Lb) => (0, Hb.jsxs)("li", {
+           children: [fb(bb.text), bb.children.length > 0 && mb(bb.children, !1)]
+         }, Lb)));
+         return Lb ? (0, Hb.jsx)("ol", {
+           start: Qb,
+           children: Yb
+         }) : (0, Hb.jsx)("ul", {
+           children: Yb
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L272-L274` → after: `L300-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L300-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L300-L344) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L272-L274)

```diff
-       function HC() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         is.current && (!ss && tC.current || (is.current.scrollTop = 1e5))
+       function Ab(bb, Lb) {
+         switch (bb.kind) {
+           case "heading":
+             return bb.level <= 2 ? (0, Hb.jsx)("h3", {
+               children: fb(bb.text)
+             }, Lb) : (0, Hb.jsx)("h4", {
+               children: fb(bb.text)
+             }, Lb);
+           case "paragraph":
+             return (0, Hb.jsx)("p", {
+               children: fb(bb.text)
+             }, Lb);
+           case "list":
+             return (0, Hb.jsx)(Yb.Fragment, {
+               children: mb(bb.items, bb.ordered)
+             }, Lb);
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L276-L407` → after: `L346-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L346-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L346-L411) · [Before (L276-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L276-L407)

```diff
-       return (0, Os.e)(!0, qs, "ChatComponent", !0), (0, ks.useEffect)((() => ((0, Zs.i)(qs), () => {
-           (0, Zs.i)(!1)
-         })), [qs]), (0, hs.e)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, Ms.t)() && As(!1)
-         })), (0, ks.useEffect)((() => {
-           PC.current.addEventListener("blur", (ss => {
-             if (null === PC.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((ss => ss.classList.contains("ChatInputChannel") || ss.classList.contains("ChatMsgSelectWrapper"))) || ((0, ps.isMobile)() && Ss.current && "" !== PC.current.value && zC.current(), As(!1))
-           }));
-           const ss = ss => {
-             us.current.contains(ss.target) || (0, Xs.n)(ss.target) || As(!1)
-           };
-           document.addEventListener("touchstart", ss, {
-             capture: !0
-           });
-           const Cs = ss => {
- ... (116 more removed lines; see GitHub link above)
+ 
+       function Fb(bb) {
+         let {
+           markdown: Lb
+         } = bb, Qb = 0;
+         return (0, Hb.jsx)("div", {
+           className: "StudioAiAnswerText",
+           children: (0, Vb.C)(Lb).map(((bb, Lb) => {
+             if ("list" !== bb.kind || !bb.ordered) return Qb = 0, Ab(bb, Lb);
+             const Vb = Qb + 1;
+             return Qb += bb.items.length, (0, Hb.jsx)(Yb.Fragment, {
+               children: mb(bb.items, !0, Vb)
+             }, Lb)
+           }))
+         })
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L409-L416` → after: `L413-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L413-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L413-L418) · [Before (L409-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L409-L416)

```diff
-           }), [ss, Cs])
-         }(us, qs && Cs), (0, ys.jsx)(ys.Fragment, {
-           children: (0, ys.jsxs)("div", {
-             ref: us,
-             className: fs()("Chat", {
-               Chatting: qs
-             }),
-             "data-camera-keeper": qs ? "" : void 0,
+           }(Qb.review)), [fb, mb] = (0, Yb.useState)(""), [Ab, Fb] = (0, Yb.useState)(null), wb = null !== Qb.policyId && null !== Qb.at ? Vb("creatorModeration:bannerTitle", {
+             date: new Date(Qb.at).toLocaleDateString(),
+             policyName: (0, Kb.e)(Vb, Qb.policyId)
+           }) : Vb("creatorModeration:bannerTitleLegacy");
+           return (0, pb.jsxs)("div", {
+             className: "ManageWarningBanner StudioTakedownBanner",
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L418-L425` → after: `L420-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L420-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L420-L424) · [Before (L418-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L418-L425)

```diff
-               ref: is,
-               className: fs()("ChatMessages", {
-                 HideScrollbar: !Ns && !qs,
-                 NoScrolling: !(0, ps.isMobile)() && sC
-               }),
-               children: (0, ys.jsx)(ls.e, {
-                 messages: Ks,
-                 reportedPlayers: Ls
+               className: "StudioTakedownBannerTitle",
+               children: wb
+             }), null !== Qb.reason && (0, pb.jsx)("div", {
+               children: Vb("creatorModeration:moderatorNote", {
+                 reason: Qb.reason
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L427-L445` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L426-L437) · [Before (L427-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L427-L445)

```diff
-             }), (Cs || ts) && !qs && (0, ys.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, ys.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": ss("general:chat"),
-                 ...(0, Gs.i)((() => {
-                   As(!0), OC.current.style.display = "flex", (0, ps.isIOS)() && PC.current.focus()
-                 }), "pointerup"),
-                 children: (0, ys.jsx)(Ts.c, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), Cs && (0, ys.jsx)(rs, {})]
-             }), (0, ys.jsxs)("div", {
-               ref: OC,
- ... (3 more removed lines; see GitHub link above)
+             }), (0, pb.jsx)("div", {
+               children: (0, Kb.d)(Vb, Qb.policyId)
+             }), 1 === Qb.recentStrikeCount && (0, pb.jsx)("div", {
+               children: Vb("creatorModeration:strikeOne")
+             }), Qb.recentStrikeCount > 1 && (0, pb.jsx)("div", {
+               children: Vb("creatorModeration:strikeMany", {
+                 count: Qb.recentStrikeCount
+               })
+             }), "closed" === Sb && (0, pb.jsx)(lb.e, {
+               className: "StudioTakedownBannerAction",
+               onClick: () => {
+                 rb("writing")
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L447-L454` → after: `L439-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L439-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L439-L456) · [Before (L447-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L447-L454)

```diff
-               children: [gs && (0, ys.jsx)("button", {
-                 type: "button",
-                 className: "ChatInputChannel",
-                 style: {
-                   backgroundColor: gs.elementBgColor
-                 },
-                 onClick: ss => {
-                   vs.b.selectNextChannel(), PC.current.focus()
+               children: Vb("creatorModeration:askForReview")
+             }), ("writing" === Sb || "sending" === Sb) && (0, pb.jsxs)("div", {
+               className: "StudioTakedownBannerReview",
+               children: [(0, pb.jsx)(eb.d, {
+                 useTextarea: !0,
+                 placeholderText: Vb("creatorModeration:reviewNotePlaceholder"),
+                 maxLength: Jb.P,
+                 onValueChange: mb,
+                 stopPropagation: !0
+               }), (0, pb.jsx)(lb.e, {
+                 onClick: () => {
+                   rb("sending"), Fb(null), kb.c.askForTakedownReview(Hb, Lb, fb.trim()).then((() => {
+                     rb("sent")
+                   })).catch((bb => {
+                     console.error("Failed to ask for a takedown review", bb);
+                     const Lb = null === bb || void 0 === bb ? void 0 : bb.errorMessageForUser;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L456-L470` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L458-L459) · [Before (L456-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L456-L470)

```diff
-                 children: (0, ys.jsx)("span", {
-                   className: "SmallTextBold",
-                   children: (0, ys.jsx)(zs.c, {
-                     text: gs.elementContent
-                   })
-                 })
-               }), gs && Es && (0, ys.jsx)(Ys, {}), (0, ys.jsx)("input", {
-                 className: "ChatInput",
-                 maxLength: Ds.Bd,
-                 ref: PC,
-                 spellCheck: "false",
-                 autoComplete: "off",
-                 autoCorrect: "off",
-                 "aria-label": ss("general:chat"),
-                 placeholder: gs ? `${gs.channelName} Chat${"touchOnly"===(0,xs.e)()||Es?"":" [Tab]"}` : ""
+                 disabled: "sending" === Sb || "" === fb.trim(),
+                 children: Vb("creatorModeration:sendReview")
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L569-L578` → after: `L469-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L469-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L469-L482) · [Before (L569-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L569-L578)

```diff
-       }), null !== Ks && Ws.push({
-         icon: "flag",
-         text: ys ? "general:reportGameMessage" : "general:report",
-         onClick: () => {
-           Os.j.vx("OpenReportMenu", {
-             playerEId: null,
-             playerName: void 0,
-             zx: {
-               text: (0, Ps.b)(ts.content),
-               hiddenFromReplay: ts.hiddenFromReplay
+         var ob = Qb(1889),
+           jb = Qb(6142),
+           Ib = Qb(4014);
+         const Eb = ["1h", "24h", "7d", "30d"];
+         const Ob = {
+             "1h": 60,
+             "24h": 1440,
+             "7d": 10080,
+             "30d": 43200
+           },
+           Bb = {
+             minute: {
+               stepMinutes: 1,
+               untilMinutes: 20
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L580-L620` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L484-L486) · [Before (L580-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L580-L620)

```diff
-             serverChatMsgId: Ks
-           })
-         }
-       });
-       const is = cs && void 0 !== Fs ? (0, Xs.b)(gs, Fs, Ls) : [];
-       return (0, ns.jsxs)("div", {
-         ref: ls,
-         className: Es()("MessageWrapper", {
-           ChatMsgSelectWrapper: as,
-           Still: Vs
-         }),
-         "data-replay-hidden": ts.hiddenFromReplay ? "" : void 0,
-         onContextMenu: Rs ? ss => {
-           (0, Ts.d)(ls, ss, {
-             ...(0, Hs.l)(as, Fs),
-             showLocation: !1,
- ... (25 more removed lines; see GitHub link above)
+             fiveMinutes: {
+               stepMinutes: 5,
+               untilMinutes: 60
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L622-L754` → after: `L488-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L488-L501) · [Before (L622-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L622-L754)

```diff
-           })), ...is, {
-             icon: "user-plus",
-             text: "socialBar:sendFriendRequest",
-             onPointerDown: ss => {
-               (0, zs.j)(Fs, "chat")
-             },
-             analyticsClick: {
-               id: "social.add_friend",
-               value: "chat"
-             },
-             show: Rs && "blocked" !== gs
-           }]
-         }), (0, ns.jsx)(Ds.c, {
-           text: ts.content,
-           friendBadgeFor: Bs ? Fs : void 0
-         }, ts.clientChatMsgId)]
- ... (117 more removed lines; see GitHub link above)
+           };
+ 
+         function hb(bb, Lb) {
+           const Qb = Qb => bb.percentiles[Lb.indexOf(Qb)];
+           return {
+             count: bb.count,
+             playerCount: bb.playerCount,
+             sum: bb.sum,
+             min: bb.min,
+             max: bb.max,
+             p25: Qb(.25),
+             median: Qb(.5),
+             p75: Qb(.75),
+             p90: Qb(.9)
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L757-L796` → after: `L504-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L504-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L504-L540) · [Before (L757-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L757-L796)

```diff
-       });
-     async function zs() {
-       return null !== await Ps.refresh() ? Ps.get() : null === Ps.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Os.ask(), Ps.get())
-     }
-   },
-   39956: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => os
-     });
-     var ks = ts(39924);
-     class os {
-       constructor(ss, Cs) {
-         this.accept = ss, this.popup = Cs, this.isAsking = !1, this.closePopup = null
-       }
-       async ask() {
-         if (this.isAsking) return !1;
- ... (24 more removed lines; see GitHub link above)
+         var tb = Qb(5640),
+           Cb = Qb(7093),
+           qb = Qb(1710),
+           ub = Qb(7110),
+           cb = Qb(7524),
+           yb = Qb(8399),
+           Wb = Qb(8375),
+           Db = Qb(8393),
+           Ub = Qb(7998),
+           Zb = Qb(8365),
+           nb = Qb(8373),
+           vb = Qb(8332),
+           Rb = Qb(5169),
+           db = Qb(8406),
+           bL = Qb(8295),
+           LL = Qb(8297);
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L897-L935` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L543-L545) · [Before (L897-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L897-L935)

```diff
-     function hs(ss) {
-       return {
-         answer: ss.get(),
-         hasPlayer: null !== ss.getPlayer()
-       }
-     }
- 
-     function ps(ss) {
-       const [Cs, ts] = (0, ks.useState)((() => hs(ss)));
-       return (0, ks.useEffect)((() => {
-         const Cs = ss.subscribe((() => {
-           ts(hs(ss))
-         }));
-         return ss.refresh(), Cs
-       }), [ss]), Cs
-     }
- ... (23 more removed lines; see GitHub link above)
+         function rL(bb, Lb) {
+           const Qb = new Date(bb).toISOString();
+           return "1d" === Lb ? Qb.slice(0, 10) : Qb.replace(/\.\d{3}Z$/, "Z")
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L937-L940` → after: `L547-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L547-L550) · [Before (L937-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L937-L940)

```diff
-       }
-       subscribe(ss) {
-         return this.listeners.add(ss), () => {
-           this.listeners.delete(ss)
+         const fL = /[\\/:*?"<>|\u0000-\u001f]/g;
+ 
+         function mL(bb) {
+           return bb.replace(fL, "").replace(/ {2,}/g, " ").trim()
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L942-L1175` → after: `L552-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L552-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L552-L588) · [Before (L942-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L942-L1175)

```diff
-       }
-     }
- 
-     function Os(ss) {
-       return "boolean" === typeof ss ? ss : null
-     }
-     const zs = new Ps("codeEditorLightMode", !1, Os),
-       hs = new Ps("codeEditorAiHints", !0, Os),
-       ps = new Ps("codeEditorAiKeySafetyCheck", !0, Os, Es.featureFlags.isOwnTopLevelSite);
- 
-     function xs(ss) {
-       const [Cs, ts] = (0, ks.useState)(ss.get);
-       return (0, ks.useEffect)((() => {
-         const Cs = ss.subscribe(ts);
-         return ts(ss.get()), Cs
-       }), [ss]), [Cs, ss.set]
- ... (218 more removed lines; see GitHub link above)
+         var AL = Qb(2169);
+ 
+         function FL(bb) {
+           let {
+             icon: Lb,
+             label: Qb,
+             onClick: Yb,
+             disabled: Vb = !1,
+             active: Hb = !1,
+             small: Sb = !1
+           } = bb;
+           return (0, pb.jsx)(qb.d, {
+             tooltipInner: Qb,
+             placement: "top",
+             delayShow: 0,
+             children: (0, pb.jsxs)(lb.ab, {
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1177-L1223` → after: `L590-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L590-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L590-L606) · [Before (L1177-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1177-L1223)

```diff
-             dir: ts,
-             fileName: ks
-           } = await us(ss, Cs, !1), os = await ts.getFileHandle(ks), Es = await os.getFile();
-           return await Es.text()
-         } catch (ts) {
-           if (ts instanceof DOMException && ("NotFoundError" === ts.name || "NotAllowedError" === ts.name)) return null;
-           throw ts
-         }
-       }(ss, Cs);
-       ks !== ts && await ns(ss, Cs, ts)
-     }
-     async function ls(ss, Cs, ts) {
-       if (!(0, ks.q)(Cs) && !(0, os.c)(Cs)) throw new Error(`Refusing to write non-allowlisted path: ${Cs}`);
-       if ((0, os.c)(Cs)) {
-         if (await Bs(ss, Cs) === Os) throw new Error(`Move the binary schematic ${Cs} outside the linked folder before syncing its placeholder`)
-       }
- ... (31 more removed lines; see GitHub link above)
+             t: Vb
+           } = (0, Gb.F)();
+           return (0, pb.jsx)(FL, {
+             small: !0,
+             icon: "download",
+             label: Vb("Export Data"),
+             disabled: Yb,
+             onClick: () => {
+               const bb = Qb().map((bb => bb.map(SL).join(","))).join("\r\n");
+               (0, AL.downloadBlob)(new Blob([`${wL}${bb}`], {
+                 type: "text/csv;charset=utf-8"
+               }), function(bb) {
+                 const Lb = bb.map(mL).filter((bb => "" !== bb)).join(" - ");
+                 return `${""===Lb?"export":Lb}.csv`
+               }(Lb))
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1225-L1275` → after: `L608-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L608-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L608-L611) · [Before (L1225-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1225-L1275)

```diff
-         await Vs(ss, Cs)
-       }
-     }
-     async function Fs(ss) {
-       if (ss.size > 64) return Os;
-       const Cs = await ss.text();
-       return Array.from(Cs).some((ss => {
-         const Cs = ss.charCodeAt(0);
-         return Cs < 9 || Cs > 13 && Cs < 32 || 65533 === Cs
-       })) ? Os : Cs
-     }
-     async function Bs(ss, Cs) {
-       try {
-         const {
-           dir: ts,
-           fileName: ks
- ... (35 more removed lines; see GitHub link above)
+         const GL = {
+           hour: "2-digit",
+           minute: "2-digit",
+           hourCycle: "h23"
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1277-L1425` → after: `L613-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L613-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L613-L654) · [Before (L1277-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1277-L1425)

```diff
-       Ds();
-       const qs = window.FileSystemObserver;
-       if (qs) try {
-         ps = new qs((() => {
-           xs()
-         })), ps.observe(ss, {
-           recursive: !0
-         })
-       } catch (fs) {
-         console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", fs), ps = null
-       }
-       return ps || (hs = setInterval((() => {
-         xs()
-       }), Ps)), () => {
-         Os = !0, zs && clearTimeout(zs), hs && clearInterval(hs), ps && ps.disconnect()
-       }
- ... (133 more removed lines; see GitHub link above)
+ 
+         function TL(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return new Date(bb).toLocaleDateString(void 0, {
+             day: "numeric",
+             month: "short",
+             timeZone: Lb ? "UTC" : void 0
+           })
+         }
+ 
+         function kL(bb) {
+           return new Date(bb).toLocaleTimeString(void 0, GL)
+         }
+         const iL = 864e5;
+ 
+         function aL(bb, Lb) {
+ ... (26 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1427-L1499` → after: `L656-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L656-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L656-L693) · [Before (L1427-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1427-L1499)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function Gs(ss) {
-       let {
-         covered: Cs
-       } = ss;
-       const {
-         t: ts
-       } = (0, Xs.F)(), ks = (0, zs.i)("useInventory");
-       return (0, Ss.jsxs)("div", {
-         className: Es()("ControlsTutorialDiv", {
-           Covered: Cs
-         }),
- ... (57 more removed lines; see GitHub link above)
+           }) : (0, pb.jsxs)("div", {
+             className: "StudioStatsChartTooltipSub SmallTextLight",
+             children: [Qb, ": ", Sb(Lb.comparisonValue)]
+           })
+         }
+ 
+         function NL(bb, Lb, Qb) {
+           return Qb ? [`${Lb}: ${bb("studio:comparisonPercentile20")}`, `${Lb}: ${bb("studio:comparisonPercentile50")}`, `${Lb}: ${bb("studio:comparisonPercentile80")}`] : [Lb]
+         }
+ 
+         function sL(bb, Lb) {
+           var Qb, Yb, Vb, Hb, Sb, rb;
+           return Lb ? [null !== (Qb = null === (Yb = bb.comparisonBand) || void 0 === Yb ? void 0 : Yb[0]) && void 0 !== Qb ? Qb : null, null !== (Vb = bb.comparisonValue) && void 0 !== Vb ? Vb : null, null !== (Hb = null === (Sb = bb.comparisonBand) || void 0 === Sb ? void 0 : S … [truncated]
+         }
+ 
+         function xL(bb) {
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1501-L1676` → after: `L695-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L695-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L695-L710) · [Before (L1501-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1501-L1676)

```diff
-               const Ps = ks[os].items[Es];
-               if (void 0 !== Ps.currency && ss[Ps.currency] && Ps.cost <= ss[Ps.currency].amount && (null === (Cs = Ps.hidden) || void 0 === Cs || !Cs)) {
-                 ts = !0;
-                 break
-               }
-             }
-             if (ts) break
-           }
-           ts && (As.current = Xs())
-         }
-       })), (0, ks.useEffect)((() => () => {
-         clearTimeout(As.current)
-       }), [Cs]), !Ps || os && !Es ? null : (0, Ss.jsx)("div", {
-         className: "ControlsTutorialDiv",
-         children: ts && !os ? null : (0, Ss.jsx)(as, {
-           header: "Shop",
- ... (160 more removed lines; see GitHub link above)
+               const Yb = null === (Qb = Ab.lineValues) || void 0 === Qb ? void 0 : Qb[Lb];
+               return (0, pb.jsxs)("div", {
+                 className: "StudioStatsChartTooltipLine SmallTextLight",
+                 children: [(0, pb.jsx)("span", {
+                   className: "StudioStatsChartTooltipLineSwatch",
+                   style: {
+                     backgroundColor: bb.colour
+                   }
+                 }), bb.label, ": ", null === Yb || void 0 === Yb ? Sb : Hb(Yb)]
+               }, `StudioStatsChartTooltipLine-${Lb}`)
+             })), void 0 !== rb && (0, pb.jsx)(lL, {
+               point: Ab,
+               label: rb,
+               formatValue: Hb,
+               noDataLabel: Sb
+             })]
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1678-L1768` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L712-L725) · [Before (L1678-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1678-L1768)

```diff
-         }, Cs)))
-       })
-     }));
- 
-     function Ts(ss) {
-       for (const Cs of xs) {
-         if (null === Cs.source || (0, Os.N)(Cs.direction)) continue;
-         const ts = Cs.direction - ss;
-         ts !== Cs.writtenAngle && (Cs.writtenAngle = ts, Cs.N_.style.rotate = `${ts}rad`)
-       }
-     }
-   },
-   10982: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => bs,
-       h: () => Gs,
- ... (75 more removed lines; see GitHub link above)
+         }
+         const zL = .6;
+ 
+         function PL(bb, Lb, Qb, Yb) {
+           if (!bb || 0 === Qb.length || Yb <= 0) return null;
+           const Vb = "1d" === Lb ? function(bb) {
+               const Lb = new Date(bb);
+               return Lb.setUTCHours(0, 0, 0, 0), Lb.getTime()
+             }(bb.dateMs) : bb.dateMs,
+             Hb = (Vb - Qb[0].dateMs) / Yb;
+           return Hb < 0 || Hb > 1 ? null : {
+             dateMs: Vb,
+             label: bb.label,
+             alignLeft: Hb > zL
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1770-L1777` → after: `L727-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L727-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L727-L740) · [Before (L1770-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1770-L1777)

```diff
-         }), [bs]),
-         rs = (0, ks.useCallback)((ss => {
-           if (Date.now() < cs.current) return;
-           const Cs = (0, hs.j)(ss),
-             ts = !!Cs.holdUntilMove,
-             ks = ts ? 600 : Math.ceil(1e3 * Cs.animation.animation_length / hs.d) + 200;
-           cs.current = Date.now() + ks, Ks.current = ss, Ds.gameBridge.send("playEmote", ss), Ds.gameBridge.send("applyTemporaryThirdPerson", ts ? {} : {
-             durationMs: ks
+         }
+ 
+         function gL(bb) {
+           let {
+             viewBox: Lb,
+             text: Qb,
+             alignLeft: Yb
+           } = bb;
+           return void 0 === (null === Lb || void 0 === Lb ? void 0 : Lb.x) || void 0 === Lb.y ? null : (0, pb.jsx)("text", {
+             className: "StudioStatsChartMarkerLabel",
+             x: Lb.x + (Yb ? -5 : 5),
+             y: Lb.y + 10,
+             textAnchor: Yb ? "end" : "start",
+             children: Qb
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1779-L1841` → after: `L742-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L742-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L742-L770) · [Before (L1779-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1779-L1841)

```diff
-         }), []);
-       (0, Ps.e)("requestToggleEmoteWheel", (() => {
-         null === ts ? Fs() && Ws("click") : is()
-       })), (0, Ps.e)("requestEmoteWheelHoldOpen", (() => {
-         null === ts && Fs() && Ws((0, Xs.c)() ? "hold" : "click")
-       })), (0, Ps.e)("requestEmoteWheelPadOpen", (ss => {
-         null !== ts || !Fs() || (0, us.e)() || (0, ns.o)() || Ws("pad", ss)
-       })), (0, Ps.e)("requestEmoteRepeatLast", (() => {
-         if (null !== ts || !Fs() || (0, us.e)() || (0, ns.o)()) return;
-         const ss = Ks.current;
-         null !== ss && Us.includes(ss) ? rs(ss) : Ws("pad", !0)
-       }));
-       const Zs = () => {
-         const ss = as.current,
-           Cs = null !== ss ? Us[ss] : null;
-         null !== Cs && "pad" === ts && Date.now() < cs.current || (is(), null !== Cs && rs(Cs))
- ... (47 more removed lines; see GitHub link above)
+         }
+ 
+         function JL(bb) {
+           const Lb = new Set;
+           return bb.forEach(((Qb, Yb) => {
+             if (null === Qb) return;
+             [bb[Yb - 1], bb[Yb + 1]].some((bb => void 0 !== bb && null !== bb)) || Lb.add(Yb)
+           })), Lb
+         }
+ 
+         function eL(bb) {
+           let {
+             swatchClassName: Lb,
+             colour: Qb,
+             isFill: Yb,
+             label: Vb,
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1843-L1903` → after: `L772-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L772-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L772-L780) · [Before (L1843-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1843-L1903)

```diff
-               Rs.current = {
-                 x: ts,
-                 y: os
-               }, bs(function(ss, Cs, ts, ks) {
-                 if (Math.hypot(ss, Cs) < ts) return null;
-                 const os = (0, As.x)(ss, Cs, ps.p);
-                 return null === ks[os] ? null : os
-               }(ts, os, ks, Us))
-             };
-           return document.addEventListener("mousemove", os), () => {
-             document.removeEventListener("mousemove", os)
-           }
-         }), [ts, Us, bs]), null === ts) return null;
-       const Is = "hold" === ts || "pad" === ts,
-         Ys = null !== Ms ? Us[Ms] : null,
-         ds = null !== Ys ? (0, hs.j)(Ys).displayName : ss("emotes:pickEmote");
- ... (45 more removed lines; see GitHub link above)
+             }), Vb, void 0 !== Hb && (0, pb.jsx)("span", {
+               ...(0, lb.lb)(),
+               className: "StudioStatsChartLegendRemove",
+               title: rb("general:remove"),
+               "aria-label": rb("general:remove"),
+               onClick: Hb,
+               children: (0, pb.jsx)(Nb.b, {
+                 name: "x"
+               })
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1905-L2012` → after: `L782-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L782-L785) · [Before (L1905-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L1905-L2012)

```diff
-           }), Us.map(((ss, Cs) => {
-             const ts = null !== ss,
-               ks = Is && Cs === Ms,
-               os = (0, As.y)(Cs, ps.p),
-               Es = As.c * Math.cos(os),
-               Ps = As.c * Math.sin(os);
-             return (0, ls.jsx)("div", {
-               className: ws()("EmoteWheelSlotIcon", {
-                 EmoteWheelSlotIconHighlighted: ks,
-                 EmoteWheelSlotIconDisabled: !ts
-               }),
-               style: {
-                 left: `calc(50% + ${Es}rem)`,
-                 top: `calc(50% + ${Ps}rem)`,
-                 backgroundImage: ts ? `url(${(0,vs.h)("emote",ss)})` : void 0
-               },
- ... (92 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function KL(bb) {
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2014-L2017` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L787-L791) · [Before (L2014-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2014-L2017)

```diff
-             icon: Cs,
-             text: ts,
-             onPointerDown: ks,
-             analyticsClick: os
+             seriesLabel: Lb,
+             seriesColour: Qb,
+             comparisonLabel: Yb,
+             comparisonIsBand: Vb,
+             lines: Hb
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2020-L2028` → after: `L797-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L797-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L797-L825) · [Before (L2020-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2020-L2028)

```diff
-             className: "FloatingAction",
-             "data-pad-focusable": !0,
-             onPointerUp: ss => {
-               void 0 !== os && (0, xs.reportAnalyticsClick)(os), ks(ss), ws(!1), ss.stopPropagation()
-             },
-             children: [(0, fs.jsx)(hs.c, {
-               name: Cs
-             }), (0, fs.jsx)("div", {
-               children: Ts(ts)
+             className: "StudioStatsChartLegend SmallTextLight",
+             children: [void 0 !== Lb && void 0 !== Qb && (0, pb.jsx)(eL, {
+               colour: Qb,
+               isFill: !0,
+               label: Lb
+             }), null === Hb || void 0 === Hb ? void 0 : Hb.map(((bb, Lb) => (0, pb.jsx)(eL, {
+               colour: bb.colour,
+               isFill: !0,
+               label: bb.label,
+               uZ: bb.uZ
+             }, `StudioChartLegendLine-${Lb}`))), void 0 !== Yb && Vb && (0, pb.jsxs)(pb.Fragment, {
+               children: [(0, pb.jsx)(eL, {
+                 swatchClassName: "StudioStatsChartLegendSwatchComparisonBand",
+                 colour: QL.comparison,
+                 isFill: !1,
+                 label: Sb("studio:comparisonLegendBand", {
+ ... (13 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2131-L2288` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L828) · [Before (L2131-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2131-L2288)

```diff
-         }), Ps ? (0, ps.jsx)(Xs, {
-           task: Cs,
-           close: () => {
-             Cs.claimed = !0, hs(!0), Os(!1)
-           }
-         }) : null]
-       })
-     }
- 
-     function Xs(ss) {
-       let {
-         task: Cs,
-         close: ts
-       } = ss;
-       const [ks, Es] = (0, os.useState)({}), [Ps, Os] = (0, os.useState)("closed");
-       (0, os.useEffect)((() => {
- ... (142 more removed lines; see GitHub link above)
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2290-L2391` → after: `L830-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L830-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L830-L863) · [Before (L2290-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2290-L2391)

```diff
-       function Fs(ss) {
-         const Cs = as(hs.gameBridge.latest("players"));
-         for (let ts = 0; ts < ss.length; ts++)
-           if (ss[ts].name === Cs) return ss[ts].place;
-         return null
-       }
-       const [Bs, bs] = (0, os.useState)(!1), [cs, Ks] = (0, os.useState)(null);
-       (0, os.useEffect)((() => {
-         if (Ds && !Bs) {
-           const ss = Fs(Ds);
-           ss < (ts.lastSeenPlayerPlace || 0) && Ks(ts.lastSeenPlayerPlace - ss), bs(!0)
-         }
-       }), [Ds, ts, Bs]), (0, os.useEffect)((() => () => {
-         Ds && (ts.lastSeenPlayerPlace = Fs(Ds))
-       }), [Ds, ts]);
-       const Rs = (0, os.useRef)(null),
- ... (86 more removed lines; see GitHub link above)
+         function pL(bb) {
+           let {
+             title: Lb,
+             hoverInfo: Qb,
+             anchorId: Yb,
+             status: Vb,
+             hasData: Hb,
+             headerActions: rb,
+             filters: fb,
+             legend: mb,
+             csvExport: Ab,
+             footerActions: Fb,
+             className: wb,
+             cardRef: Xb,
+             children: Tb
+           } = bb;
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2393-L2405` → after: `L865-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L865-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L865-L886) · [Before (L2393-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2393-L2405)

```diff
-             })
-           }) : (0, ps.jsx)("div", {
-             className: "LBIncreaseWrapper",
-             onClick: () => {
-               Ks(null)
-             },
-             children: (0, ps.jsxs)("div", {
-               className: "LBIncreaseDiv",
-               children: [(0, ps.jsx)("div", {
-                 className: "TriangleUp"
-               }), (0, ps.jsx)("div", {
-                 className: "LBIncreaseText",
-                 children: `${cs} Place${cs>1?"s":""}`
+             }), void 0 !== fb && (0, pb.jsx)("div", {
+               className: "StudioStatsChartFilters",
+               children: fb
+             }), "loading" === Vb && (0, pb.jsx)("div", {
+               className: "StudioStatsChartPlaceholder",
+               children: (0, pb.jsx)(sb.c, {})
+             }), "error" === Vb && (0, pb.jsx)("div", {
+               className: "StudioStatsChartPlaceholder SmallTextLight",
+               children: kb("studio:statsUnavailable")
+             }), "ready" === Vb && !Hb && (0, pb.jsx)("div", {
+               className: "StudioStatsChartPlaceholder SmallTextLight",
+               children: kb("studio:noDataForRange")
+             }), "ready" === Vb && Hb && (0, pb.jsx)("div", {
+               className: "StudioStatsChartCanvas",
+               children: Tb
+             }), "ready" === Vb && Hb && (void 0 !== mb || ib) && (0, pb.jsxs)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2407-L2453` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L888) · [Before (L2407-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2407-L2453)

```diff
-             })
-           })
-         })]
-       }) : (0, ps.jsxs)("div", {
-         className: "LBLoginDiv",
-         children: [(0, ps.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "Login to see the leaderboard"
-         }), (0, ps.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "You can login from the top left homescreen"
-         })]
-       })
-     }
-     var Bs = ts(5037),
-       bs = ts(91),
- ... (31 more removed lines; see GitHub link above)
+             })]
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2458-L2509` → after: `L892-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L892-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L892-L1107) · [Before (L2458-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2458-L2509)

```diff
-       function fs() {
-         for (const ss in qs)
-           if (qs[ss].getIsDefined()) return ss;
-         return null
-       }
-       const [Hs, Ts] = (0, os.useState)(fs());
- 
-       function ws() {
-         xs({
-           ...ks
-         }), ts()
-       }(0, os.useEffect)((() => {
-         Hs || Ts(fs())
-       }), [fs()]), (0, Os.b)(!0, Hs && Cs), (0, os.useEffect)((() => {
-         Cs && !Hs && (console.log("CLOSE"), ws())
-       }), [Cs, Hs]);
- ... (36 more removed lines; see GitHub link above)
+         function ML(bb) {
+           let {
+             title: Lb,
+             hoverInfo: Qb,
+             anchorId: Yb,
+             status: Vb,
+             points: Hb,
+             interval: Sb,
+             colour: rb,
+             formatValue: fb,
+             headerActions: mb,
+             markers: Ab,
+             comparisonLabel: Fb,
+             seriesLabel: wb,
+             allowDecimals: Xb = !1,
+             lines: Tb,
+ ... (200 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2511` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1109) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2511)

```diff
-                 })
+                 }, `${bb.dateMs}-${bb.label}`)))]
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2513` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1111) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2513)

```diff
-             })]
+             })
```

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2515-L2549` → after: `L1113-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1113-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1113-L1155) · [Before (L2515-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2515-L2549)

```diff
-         }) : null
-       })
-     }));
- 
-     function gs(ss) {
-       let {
-         selectedCat: Cs,
-         setCategory: ts,
-         menuCategories: ks
-       } = ss;
-       return (0, ps.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(ks).map((ss => ks[ss].getIsDefined() ? (0, ps.jsx)("div", {
-           className: "MenuHeaderCategory " + (ss === Cs ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             ts(ss)
- ... (19 more removed lines; see GitHub link above)
+         }
+ 
+         function oL(bb) {
+           return Array.isArray(bb.labels) && Array.isArray(bb.values)
+         }
+         const jL = 11,
+           IL = 6,
+           EL = 2,
+           OL = 30,
+           BL = 6,
+           hL = 18,
+           tL = 140,
+           CL = 4,
+           qL = {
+             top: 8,
+             right: 8,
+ ... (27 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2551-L2630` → after: `L1157-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1157-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1157-L1163) · [Before (L2551-L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2551-L2630)

```diff
-             }), (0, ps.jsx)("div", {
-               className: "UiCurrencyAmount",
-               children: ts.amount
-             })]
-           }, Cs)
-         }))
-       })
-     }
- 
-     function ys(ss) {
-       let {
-         tasks: Cs
-       } = ss;
-       return (0, ps.jsxs)("a", {
-         className: "MenuDiscordButtonWrapper",
-         href: "https://discord.gg/playbloxd",
- ... (64 more removed lines; see GitHub link above)
+               return `${bb.slice(0,Yb)}\u2026`
+             }(bb, tL, Qb))),
+             Hb = Math.max(0, ...cL(Vb, Qb));
+           return {
+             rotated: !0,
+             texts: Vb,
+             xAxisHeight: Math.max(OL, IL + EL + Hb + CL)
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2632-L2639` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1165-L1168) · [Before (L2632-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2632-L2639)

```diff
-         }, Es("worldSocial:playedWithYou"));
-       const Ds = ss => {
-         zs((Cs => [...Cs, ss])), ks(ss).finally((() => {
-           zs((Cs => Cs.filter((Cs => Cs !== ss))))
-         }))
-       };
-       return (0, ps.jsx)(ps.Fragment, {
-         children: hs.map(((ss, Cs) => {
+         }
+ 
+         function WL(bb) {
+           var Lb, Qb;
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2641-L2642` → after: `L1170-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1170-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1170-L1176) · [Before (L2641-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2641-L2642)

```diff
-             player: ts,
-             status: ks
+             x: Yb = 0,
+             y: Vb = 0,
+             index: Hb = 0,
+             fill: Sb,
+             layout: rb,
+             labels: fb,
+             openedIndex: mb
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2644-L2667` → after: `L1178-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1178-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1178-L1193) · [Before (L2644-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2644-L2667)

```diff
-           return (0, ps.jsx)(xC.c, {
-             zIndex: hs.length - Cs,
-             player: ts,
-             status: ks,
-             onSendFriendRequest: () => {
-               Ds(ts.name)
-             },
-             actions: (0, ps.jsx)(ds.g, {
-               tooltipInner: (0, ps.jsx)(ps.Fragment, {
-                 children: Es("recentPlayers:addFriend")
-               }),
-               delayShow: 0,
-               hoverOnly: !0,
-               children: (0, ps.jsx)(qs.c, {
-                 className: "FriendRequestButton",
-                 disabled: Os.includes(ts.name),
- ... (8 more removed lines; see GitHub link above)
+           const Ab = null !== (Lb = rb.texts[Hb]) && void 0 !== Lb ? Lb : "",
+             Fb = null !== (Qb = fb[Hb]) && void 0 !== Qb ? Qb : "",
+             wb = Hb === mb ? "bold" : void 0,
+             Xb = Ab !== Fb ? (0, pb.jsx)("title", {
+               children: Fb
+             }) : null;
+           return rb.rotated ? (0, pb.jsx)("g", {
+             transform: `translate(${Yb},${Vb})`,
+             children: (0, pb.jsxs)("text", {
+               transform: "rotate(-90)",
+               textAnchor: "end",
+               dominantBaseline: "central",
+               fontSize: jL,
+               fontWeight: wb,
+               fill: Sb,
+               children: [Xb, Ab]
```

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2669-L2817` → after: `L1195-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1195-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1195-L1233) · [Before (L2669-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2669-L2817)

```diff
-           }, `suggestion:${ts.name}`)
-         }))
-       })
-     }
-     var fC = ts(39850),
-       HC = ts(39859),
-       TC = ts(380),
-       MC = ts(1815),
-       wC = ts(2775),
-       XC = ts(881),
-       AC = ts(6053);
-     const SC = ["auto", "auto_existing"];
- 
-     function uC(ss) {
-       return SC.includes(ss)
-     }
- ... (133 more removed lines; see GitHub link above)
+           }) : (0, pb.jsxs)("text", {
+             x: Yb,
+             y: Vb,
+             dy: "0.71em",
+             textAnchor: "middle",
+             fontSize: jL,
+             fontWeight: wb,
+             fill: Sb,
+             children: [Xb, Ab]
+           })
+         }
+ 
+         function DL(bb) {
+           var Lb, Qb;
+           let {
+             points: Vb,
+ ... (23 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2819-L2876` → after: `L1235-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1235-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1235-L1274) · [Before (L2819-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2819-L2876)

```diff
-           }
-         }, lC = async (ss, Cs) => {
-           (0, PC.reportAnalyticsClick)({
-             id: "world_social.add_friend",
-             value: Cs
-           });
-           const ts = await (0, tC.f)(ss, "world_social");
-           return (0, tC.c)(ts, ss, {
-             announceSent: !1
-           }), "failed" !== ts.kind && ("sent" === ts.kind && As((Cs => (0, zC.k)(Cs, ss) ? Cs : [...Cs, ss])), gs && await uC([ss]), !0)
-         };
-       return (0, ps.jsxs)("div", {
-         ref: Os,
-         className: "WorldSocialPopup AnimFadeInScaleUp",
-         tabIndex: -1,
-         onKeyDown: ss => {
- ... (42 more removed lines; see GitHub link above)
+           }), [Tb]);
+           const kb = fb + qL.left + qL.right,
+             ib = kb + Vb.length * hL,
+             ab = Math.max(null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.width) && void 0 !== Lb ? Lb : 0, ib),
+             lb = (0, Yb.useMemo)((() => Vb.map((bb => bb.label))), [Vb]),
+             Nb = (0, Yb.useMemo)((() => null === Xb || null === wb.current ? null : yL(lb, ab - kb, wb.current)), [lb, Xb, ab, kb]),
+             sb = (null !== (Qb = null === Nb || void 0 === Nb ? void 0 : Nb.xAxisHeight) && void 0 !== Qb ? Qb : OL) - OL,
+             xb = null !== Xb && ib > Xb.width,
+             zb = null === Ab ? -1 : Vb.findIndex((bb => bb.raw === Ab)),
+             Pb = (0, Yb.useRef)(null);
+           return (0, Yb.useLayoutEffect)((() => {
+             const bb = wb.current;
+             if (null === bb || !xb || -1 === zb || Pb.current === Fb) return;
+             Pb.current = Fb;
+             const Lb = (ab - kb) / lb.length;
+             bb.scrollLeft = fb + qL.left + (zb + .5) * Lb - bb.clientWidth / 2
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2878-L2955` → after: `L1276-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1276-L1278) · [Before (L2878-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2878-L2955)

```diff
-                   visibility: ss
-                 }))) && await uC(ks)
-               })(ss)
-             }
-           }), Hs.requests.length > 0 && (0, ps.jsxs)("div", {
-             className: "WorldSocialSection",
-             children: [(0, ps.jsx)(es.c, {
-               label: (0, ps.jsxs)(ps.Fragment, {
-                 children: [(0, ps.jsx)(Ts.c, {
-                   name: oC.f
-                 }), " ", Ps("socialBar:requests")]
-               }),
-               meta: (0, ps.jsxs)(ps.Fragment, {
-                 children: [Hs.requests.length, Hs.requests.length === Ys.p && (0, ps.jsx)("span", {
-                   className: "SocialSectionTitleLimit",
-                   children: Ps("socialBar:limitReached")
- ... (62 more removed lines; see GitHub link above)
+                   layout: Nb,
+                   labels: lb,
+                   openedIndex: zb
```

#### 54. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2957-L3023` → after: `L1280-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1280-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1280-L1304) · [Before (L2957-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L2957-L3023)

```diff
-               }, `incoming:${ss.name}`)))
-             })]
-           }), (0, ps.jsxs)("div", {
-             className: "WorldSocialSection",
-             children: [(0, ps.jsx)(es.c, {
-               label: (0, ps.jsxs)(ps.Fragment, {
-                 children: [(0, ps.jsx)(Ts.c, {
-                   name: oC.d
-                 }), " ", Ps("socialBar:friends")]
-               }),
-               meta: Hs.loaded && !Us ? Hs.friends.length : void 0
-             }), (0, ps.jsx)(fC.b, {
-               label: Ps("socialBar:sendRequest"),
-               icon: "user-plus",
-               placeholder: Ps("worldSocial:addFriendPlaceholder"),
-               onSubmit: async ss => await lC(ss, "field") ? {
- ... (51 more removed lines; see GitHub link above)
+               }), (0, pb.jsx)(Db.c, {
+                 stroke: QL.axis,
+                 pF: {
+                   fontSize: jL
+                 },
+                 tickFormatter: bb => Sb(bb),
+                 width: fb,
+                 allowDecimals: rb,
+                 allowDataOverflow: !0,
+                 domain: void 0 === mb ? void 0 : [0, mb[mb.length - 1]],
+                 ticks: mb
+               }), (0, pb.jsx)(Ub.b, {
+                 content: (0, pb.jsx)(UL, {
+                   formatValue: Sb
+                 }),
+                 shared: !1,
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3026-L3226` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1327-L1328) · [Before (L3026-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3026-L3226)

```diff
-           })]
-         }), as && (0, ps.jsxs)(qs.P, {
-           className: "WorldSocialManageLobby SmallTextLight",
-           onClick: () => {
-             (0, FC.i)({
-               page: "players",
-               source: "invite_popup"
-             }), Es()
-           },
-           children: [(0, ps.jsx)(Ts.c, {
-             name: "users-gear"
-           }), " ", Ps("lobbyManageEntry:manageLobby")]
-         })]
-       })
-     }
-     var cC = ts(3884),
- ... (185 more removed lines; see GitHub link above)
+           })
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3228-L3248` → after: `L1330-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1330-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1330-L1347) · [Before (L3228-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3228-L3248)

```diff
-     function st(ss) {
-       return 1.3 * ss
-     }
-     var Ct = ts(2028);
-     const tt = (0, os.memo)((function(ss) {
-         let {
-           show: Cs,
-           onOpen: ts,
-           onClose: ks
-         } = ss;
-         const [Es, Os] = (0, os.useState)(null), [zs, xs] = (0, os.useState)(""), [Ds, fs] = (0, os.useState)(0), [Hs, Ts] = (0, os.useState)(null), [Ms, ws] = (0, os.useState)({
-           text: "",
-           textSize: 0
-         }), Xs = (ss, Cs) => Hs ? (0, JC.q)(ss, Cs, Hs.width, Hs.height) : (0, JC.h)(ss, Cs), As = ss => {
-           xs(Xs(zs, ss)), fs(ss), cs.i.setItem("lastBoardTextSize", ss)
-         }, Ss = () => {
- ... (5 more removed lines; see GitHub link above)
+         function ZL(bb) {
+           if (!(bb.target instanceof Element)) return;
+           const Lb = bb.target.closest(".Dropdown-root");
+           if (!(Lb instanceof HTMLElement)) return;
+           let Qb = 0;
+           const Yb = Lb.closest(".StudioStatsChart");
+           null !== Yb && (Qb = Yb.getBoundingClientRect().left + parseFloat(getComputedStyle(Yb).paddingLeft)), Lb.style.setProperty("--studio-filter-menu-max-width", Lb.getBoundingClientRect().right - Qb + "px")
+         }
+ 
+         function nL(bb) {
+           let {
+             children: Lb
+           } = bb;
+           return (0, pb.jsx)("div", {
+             className: "StudioStatsBarChartFilters",
+             onMouseDownCapture: ZL,
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3250-L3258` → after: `L1349-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1349-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1349-L1365) · [Before (L3250-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3250-L3258)

```diff
-         };
-         (0, Vs.c)("boardEditRequested", (ss => {
-           var os, Es;
-           if (!bs.featureFlags.canSeePlayerWrittenText) return;
-           if (null === ss) return Os(null), void(Cs && ks());
-           const {
-             pos: Ps,
-             noticeboardSpan: zs,
-             text: hs
+         }
+ 
+         function vL(bb) {
+           let {
+             title: Lb,
+             hoverInfo: Qb,
+             anchorId: Vb,
+             status: Hb,
+             filters: Sb,
+             data: rb,
+             colour: fb,
+             formatValue: mb,
+             allowDecimals: Ab = !1,
+             pickedValues: Fb,
+             onPickedValuesChange: wb,
+             openedLabel: Xb = null,
+ ... (1 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3260-L3356` → after: `L1367-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1367-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1367-L1510) · [Before (L3260-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3260-L3356)

```diff
-           Os(Ps), Ts(zs), xs(hs);
-           const ps = null !== (os = null !== (Es = ss.textSize) && void 0 !== Es ? Es : cs.i.getItem("lastBoardTextSize")) && void 0 !== os ? os : 0;
-           fs(ps), ws({
-             text: hs,
-             textSize: ps
-           }), cs.i.setItem("lastBoardTextSize", ps), ts()
-         }));
-         const us = (0, os.useRef)(null);
-         mC(us, Cs), (0, Ct.w)(us, {
-           kind: "sign",
-           submit: Ss
-         });
-         const ns = function(ss, Cs) {
-             const ts = JC.e[ss];
-             if (!Cs) return ts.uiFontSize;
-             const {
- ... (81 more removed lines; see GitHub link above)
+           const {
+             t: kb
+           } = (0, Gb.F)(), [ib, ab] = (0, Yb.useState)(""), lb = (0, Yb.useMemo)((() => Sb.map((bb => function(bb, Lb) {
+             return bb.map((bb => "" === bb.label ? {
+               value: bb.value,
+               label: Lb
+             } : bb))
+           }(bb, kb("general:default"))))), [Sb, kb]), Nb = lb.map(((bb, Lb) => {
+             var Qb;
+             return function(bb, Lb) {
+               var Qb;
+               const Yb = bb.find((bb => bb.value === Lb));
+               return null !== (Qb = null !== Yb && void 0 !== Yb ? Yb : bb[0]) && void 0 !== Qb ? Qb : null
+             }(bb, null !== (Qb = Fb[Lb]) && void 0 !== Qb ? Qb : null)
+           })), sb = [];
+           for (const Yb of Nb) null !== Yb && sb.push(Yb.value);
+ ... (128 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3358-L3367` → after: `L1512-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1512-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1512-L1519) · [Before (L3358-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3358-L3367)

```diff
-               isInputActive: () => Cs,
-               onClose: zs,
-               onChange: ss => {
-                 const Cs = ss.target.value.replaceAll("\n", "");
-                 Os((0, JC.u)(Cs, "nameTag"))
-               },
-               textAreaRef: xs,
-               fontSize: Ds,
-               lineHeight: fs,
-               currText: Es
+               points: gb,
+               colour: fb,
+               formatValue: mb,
+               allowDecimals: Ab,
+               yAxisWidth: Mb,
+               yAxisTicks: Jb,
+               openedLabel: Xb,
+               openedId: Tb
```

#### 60. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3408-L3459` → after: `L1522-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1522-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1522-L1640) · [Before (L3408-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3408-L3459)

```diff
-         },
-         Fs = ss => {
-           Ds && (Hs[zs] = Es, fs(!1)), Os(Hs[ss]), xs(ss)
-         };
-       return (0, ps.jsxs)(Ps.c, {
-         className: "WriteOnBoardBg",
-         close: () => {
-           ks(), Hs[zs] = Es, as()
-         },
-         escDoesExit: !0,
-         show: Cs,
-         togglePointerLock: !1,
-         globallyUniqueKey: "WriteOnBookComp",
-         children: [(0, ps.jsxs)("div", {
-           className: "WriteOnBookWrapper",
-           children: [(0, ps.jsx)("textarea", {
- ... (36 more removed lines; see GitHub link above)
+         }
+         const RL = 48,
+           dL = 22,
+           bQ = 14;
+ 
+         function LQ(bb, Lb) {
+           const Qb = bb.filter((bb => Math.round(bb.position) === Lb)).map((bb => Number.isInteger(bb.position) ? bb.key : `${bb.key} (${bb.position})`));
+           return Qb.length > 0 ? Qb.join("; ") : null
+         }
+ 
+         function QQ(bb) {
+           const Lb = new Map;
+           return null === bb || void 0 === bb || bb.points.forEach((bb => {
+             Lb.set(bb.minute, bb)
+           })), Lb
+         }
+ ... (103 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3461-L3464` → after: `L1642-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1642-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1642-L1846) · [Before (L3461-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3461-L3464)

```diff
-                 const Cs = ss.target.value;
-                 Os((0, JC.u)(Cs, "book")), fs(!0)
-               },
-               readOnly: !Xs
+                 sb((Qb => {
+                   const Yb = [...Qb];
+                   return Yb[Lb] = bb.value, Yb
+                 }))
+               }
+             }, Lb)))
+           }));
+           let Kb = null !== mb && void 0 !== mb ? mb : eb;
+           void 0 !== mb && void 0 !== eb && (Kb = (0, pb.jsxs)(pb.Fragment, {
+             children: [mb, eb]
+           }));
+           const Mb = QL.dropoff,
+             ob = ib.reduce(((bb, Lb) => {
+               var Qb, Yb;
+               return Math.max(bb, null !== (Qb = null === (Yb = Lb.curve) || void 0 === Yb ? void 0 : Yb.maxBucketMinute) && void 0 !== Qb ? Qb : 0)
+             }), null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.maxBucketMinute) && void 0 !== Lb ? Lb : 0),
+ ... (189 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3466-L3472` → after: `L1848-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1848-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1848-L1879) · [Before (L3466-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3466-L3472)

```diff
-           })]
-         }), (0, ps.jsxs)("div", {
-           className: "BookNavigationWrapper",
-           children: [(0, ps.jsx)(qs.c, {
-             disabled: 0 === zs,
-             onClick: () => {
-               Fs(zs - 1)
+           })
+         }
+ 
+         function HQ(bb, Lb) {
+           return "customGamePercentiles" === bb.type || "customGamePercentiles" === Lb.type ? bb.type === Lb.type : bb.gameAnalyticsId === Lb.gameAnalyticsId
+         }
+ 
+         function SQ(bb) {
+           return {
+             p20: null,
+             p50: bb,
+             p80: null
+           }
+         }
+         const rQ = {
+             p20: null,
+ ... (16 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3474-L3483` → after: `L1881-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1881-L1883) · [Before (L3474-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3474-L3483)

```diff
-             className: "BookNavButton",
-             children: "<"
-           }), (0, ps.jsx)("div", {
-             style: {
-               width: "2rem"
-             }
-           }), (0, ps.jsx)(qs.c, {
-             disabled: 9 === zs,
-             onClick: () => {
-               Fs(zs + 1)
+             dropoffCurve: null === Qb ? null : {
+               maxBucketMinute: Qb.maxBucketMinute,
+               survivalPercents: Qb.points.map((bb => SQ(bb.percent)))
```

#### 64. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3485-L3493` → after: `L1885-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1885-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1885-L1917) · [Before (L3485-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3485-L3493)

```diff
-             className: "BookNavButton",
-             children: ">"
-           }), (0, ps.jsx)("div", {
-             style: {
-               width: "2rem"
-             }
-           }), (0, ps.jsx)(qs.c, {
-             onClick: () => {
-               As(!Xs), us(!0)
+             scope: null
+           }
+         }
+ 
+         function AQ(bb) {
+           return {
+             dateMs: bb.dateMs,
+             plays: SQ(bb.plays),
+             uniquePlayers: SQ(bb.uniquePlayers),
+             avgSessionMs: SQ(bb.avgSessionMs),
+             sessionsPerPlayer: SQ(bb.sessionsPerPlayer)
+           }
+         }
+ 
+         function FQ(bb) {
+           const Lb = bb.plays.data.length,
+ ... (17 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3495-L3535` → after: `L1919-L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1919-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1919-L1921) · [Before (L3495-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3495-L3535)

```diff
-             className: "BookNavButton",
-             children: Xs ? "Publish" : "Edit"
-           })]
-         })]
-       })
-     }));
-     var Pt = ts(3873),
-       Ot = ts(10867),
-       zt = ts(1705),
-       ht = ts(2477);
- 
-     function pt(ss) {
-       let {
-         show: Cs,
-         buttons: ts
-       } = ss;
- ... (25 more removed lines; see GitHub link above)
+             dropoffCurve: null === Vb ? null : {
+               maxBucketMinute: Vb.maxBucketMinute,
+               survivalPercents: Vb.survivalPercents
```

#### 66. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3537-L3628` → after: `L1923-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1923-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1923-L1953) · [Before (L3537-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3537-L3628)

```diff
-             ariaLabel: ss.iconOnly ? Cs : void 0,
-             title: ss.iconOnly ? Cs : void 0,
-             children: [ss.icon && (0, ps.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === ss.icon.kind && (0, ps.jsx)(ht.c, {
-                 itemName: ss.icon.name,
-                 amount: 0
-               }), "image" === ss.icon.kind && (0, ps.jsx)("img", {
-                 src: ss.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === ss.icon.kind && (0, ps.jsx)(Ts.c, {
-                 name: ss.icon.name
-               })]
-             }), !ss.iconOnly && Cs]
-           }, ss.id)
- ... (76 more removed lines; see GitHub link above)
+             scope: bb.scope
+           }
+         }
+ 
+         function wQ(bb) {
+           const Lb = (0, VL.e)(bb.ccu.data.length, bb);
+           return bb.ccu.data.map(((bb, Qb) => ({
+             dateMs: Lb[Qb],
+             band: bb
+           })))
+         }
+ 
+         function XQ(bb) {
+           const Lb = (0, VL.e)(bb.ccu.data.length, bb);
+           return bb.ccu.data.map(((bb, Qb) => ({
+             dateMs: Lb[Qb],
+ ... (15 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3630-L3631` → after: `L1955-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1955-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1955-L1957) · [Before (L3630-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3630-L3631)

```diff
-               left: Math.max(os, Math.min(ss.x - Cs.width / 2, Es)),
-               top: Math.max(Ps, Math.min(ss.y - 48 - Cs.height, Os))
+               ...bb,
+               comparisonValue: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.p50) && void 0 !== Lb ? Lb : null,
+               comparisonBand: void 0 === Yb ? null : GQ(Yb)
```

#### 68. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3633-L3650` → after: `L1959-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1959-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1959-L1984) · [Before (L3633-L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3633-L3650)

```diff
-           }({
-             x: Cs.initTouchX,
-             y: Cs.initTouchY
-           }, {
-             width: ss.offsetWidth,
-             height: ss.offsetHeight
-           }, {
-             width: window.innerWidth,
-             height: window.innerHeight
-           }, Ws.c.get("notchSize"));
-         ss.style.left = `${ts}px`, ss.style.top = `${os}px`
-       }), [Cs]), (0, ps.jsxs)("div", {
-         className: "LongHoldSplitInfoUI SmallTextBold",
-         ref: ks,
-         children: [(0, ps.jsx)("div", {
-           className: "LongHoldSplitInfoUIInner",
- ... (2 more removed lines; see GitHub link above)
+           }))
+         }
+ 
+         function kQ(bb, Lb, Qb) {
+           return null === bb ? null : bb.points.slice(Math.max(0, bb.points.length - Lb)).map((bb => ({
+             dateMs: bb.dateMs,
+             band: bb[Qb]
+           })))
+         }
+ 
+         function iQ(bb, Lb) {
+           var Qb;
+           return null !== (Qb = bb.survivalPercents[Lb]) && void 0 !== Qb ? Qb : rQ
+         }
+ 
+         function aQ(bb) {
+ ... (10 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3652-L3709` → after: `L1986-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1986-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L1986-L2202) · [Before (L3652-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3652-L3709)

```diff
-         }), (0, ps.jsxs)("div", {
-           className: "LongHoldSplitInfoUIText",
-           children: [ts.amount, "/", Cs.maxAmount]
-         })]
-       })
-     }
-     var nt = ts(1325),
-       vt = ts.n(nt),
-       lt = ts(831);
-     const Vt = (0, os.memo)((function(ss) {
-       let {
-         show: Cs,
-         onOpen: ts,
-         onClose: ks
-       } = ss;
-       const Es = (0, os.useRef)({
- ... (42 more removed lines; see GitHub link above)
+         }
+ 
+         function lQ(bb, Lb) {
+           const {
+             p20: Qb,
+             p50: Yb,
+             p80: Vb
+           } = Lb;
+           return null === bb || null === Qb || null === Yb || null === Vb ? null : bb >= Vb ? "topFifth" : bb >= Yb ? "aboveMedian" : bb >= Qb ? "belowMedian" : "bottomFifth"
+         }
+         const NQ = {
+             currentPlayers: "studio-current-players",
+             playersOverTime: "studio-players-over-time",
+             ranks: "studio-ranks",
+             rankingMetrics: "studio-ranking-metrics",
+             historicalMetrics: "studio-historical-metrics",
+ ... (201 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3711-L3763` → after: `L2204-L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2204-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2204-L2218) · [Before (L3711-L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3711-L3763)

```diff
-         })
-       })
-     }));
- 
-     function Gt(ss) {
-       let {
-         className: Cs = "",
-         gP: ts,
-         onPasskeyUpdated: ks,
-         confirmText: os,
-         onConfirm: Es
-       } = ss;
-       const {
-         t: Ps
-       } = (0, Ns.F)();
-       return (0, ps.jsxs)("div", {
- ... (37 more removed lines; see GitHub link above)
+         }
+ 
+         function CQ(bb) {
+           let {
+             change: Lb
+           } = bb;
+           const {
+             t: Qb
+           } = (0, Gb.F)();
+           return null === Lb.value ? (0, pb.jsx)("div", {
+             className: "StudioMetricCardChange"
+           }) : "unchanged" === Lb.value.direction ? (0, pb.jsx)("div", {
+             className: "StudioMetricCardChange",
+             children: Qb("studio:metricNoChangeVsPrevious", {
+               days: Lb.comparisonDays
```

#### 71. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3765-L3774` → after: `L2220-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2220-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2220-L2258) · [Before (L3765-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3765-L3774)

```diff
-           }), (0, ps.jsx)("div", {
-             className: "SmallTextBold IronChestPasskeyDigit",
-             children: Cs
-           }), (0, ps.jsx)(qs.h, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               ts(ls.d.mod(Cs - 1, 10))
-             },
-             children: (0, ps.jsx)(Ts.c, {
-               name: "angle-down"
+           }) : (0, pb.jsxs)("div", {
+             className: Sb()("StudioMetricCardChange", {
+               StudioMetricCardChangeUp: "up" === Lb.value.direction,
+               StudioMetricCardChangeDown: "down" === Lb.value.direction
+             }),
+             children: [(0, pb.jsx)(Nb.b, {
+               name: "up" === Lb.value.direction ? "caret-up" : "caret-down"
+             }), Qb("studio:metricChangeVsPrevious", {
+               percent: Lb.value.percent,
+               days: Lb.comparisonDays
+             })]
+           })
+         }
+         const qQ = {
+           topFifth: "studio:comparisonPlacementTopFifth",
+           aboveMedian: "studio:comparisonPlacementAboveMedian",
+ ... (23 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3776-L3804` → after: `L2260-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2260-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2260-L2285) · [Before (L3776-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3776-L3804)

```diff
-           })]
-         })
-       })
-     }
-     var Bt = ts(36519),
-       bt = ts(39865),
-       ct = ts(39604);
- 
-     function Kt(ss) {
-       let {
-         specialItemInfo: Cs,
-         setHovered: ts,
-         pointerDown: ks,
-         pointerUp: Es,
-         enchantingTablePosition: Ps,
-         enchantingTableBlockName: Os
- ... (13 more removed lines; see GitHub link above)
+           }
+           const Vb = Lb.change;
+           if (null === Vb || "unchanged" === Vb.direction) return (0, pb.jsx)("div", {
+             className: "StudioMetricCardComparison",
+             children: Qb("studio:metricVsComparison", {
+               label: Lb.label,
+               value: Lb.formattedValue
+             })
+           });
+           const Hb = "up" === Vb.direction;
+           return (0, pb.jsxs)("div", {
+             className: Sb()("StudioMetricCardComparison", {
+               StudioMetricCardComparisonAhead: Hb,
+               StudioMetricCardComparisonBehind: !Hb
+             }),
+             children: [(0, pb.jsx)(Nb.b, {
+ ... (10 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3806-L3807` → after: `L2287-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2287-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2287-L2295) · [Before (L3806-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3806-L3807)

```diff
-             perks: Es,
-             options: Ps
+             icon: Lb,
+             iconImage: Qb,
+             className: Yb,
+             label: Vb,
+             value: Hb,
+             hoverInfo: rb,
+             change: fb,
+             comparison: mb,
+             isPlaceholder: Ab = !1
```

#### 74. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3809-L3868` → after: `L2297-L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2297-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2297-L2302) · [Before (L3809-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3809-L3868)

```diff
-           if (!ss) return;
-           const Os = {
-             isEnchantable: Es.length > 0,
-             possibleEnchantments: Es,
-             options: Ps.map((ss => {
-               let {
-                 level: Cs,
-                 odds: ts
-               } = ss;
-               return {
-                 level: Cs,
-                 possibilities: Object.fromEntries(ts.map(((ss, Cs) => [`Tier ${Cs+1}`, ss])))
-               }
-             })),
-             isAlreadyEnchanted: Es.length > 0 && void 0 !== (null === (ks = Cs.attributes) || void 0 === ks || null === (os = ks.customAttributes) || void 0 === os ? void 0 : os.enchantmentTier)
-           };
- ... (44 more removed lines; see GitHub link above)
+           return (0, pb.jsxs)("div", {
+             className: Sb()("StudioMetricCard", Yb, {
+               StudioMetricCardPlaceholder: Ab
+             }),
+             children: [void 0 !== mb && (0, pb.jsx)(uQ, {
+               comparison: mb
```

#### 75. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3870-L3885` → after: `L2304-L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2304-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2304-L2311) · [Before (L3870-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3870-L3885)

```diff
-               className: "EnchantmentPossibilities",
-               children: [(0, ps.jsxs)("div", {
-                 className: "EnchantmentPossibilitiesRow",
-                 children: [(0, ps.jsx)("span", {
-                   className: "EnchantmentPossibilitiesTitle",
-                   children: xs("enchantments:tier")
-                 }), Object.entries(ss.possibilities).map((ss => {
-                   let [Cs, ts] = ss;
-                   return 0 === ts ? null : (0, ps.jsx)("span", {
-                     className: "EnchantmentPossibilitiesValue",
-                     style: {
-                       color: ls.Eb[Cs]
-                     },
-                     children: Cs
-                   }, Cs)
-                 }))]
+               className: "StudioMetricCardBody",
+               children: [void 0 !== Qb && (0, pb.jsx)("img", {
+                 className: "StudioMetricCardIcon StudioMetricCardIconImage",
+                 src: Qb,
+                 alt: ""
+               }), void 0 === Qb && (0, pb.jsx)(Nb.b, {
+                 name: Lb,
+                 className: "StudioMetricCardIcon"
```

#### 76. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3887-L3935` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2313) · [Before (L3887-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3887-L3935)

```diff
-                 className: "EnchantmentPossibilitiesRow",
-                 children: [(0, ps.jsx)("span", {
-                   className: "EnchantmentPossibilitiesTitle",
-                   children: xs("enchantments:odds")
-                 }), Object.entries(ss.possibilities).map((ss => {
-                   let [Cs, ts] = ss;
-                   return 0 === ts ? null : (0, ps.jsxs)("span", {
-                     className: "EnchantmentPossibilitiesValue",
-                     style: {
-                       color: ls.Eb[Cs]
-                     },
-                     children: [ts > 0 && ts < .1 ? "<0.1" : ts.toFixed(0 < ts && ts < .95 ? 1 : 0), "%"]
-                   }, Cs)
-                 }))]
-               })]
-             })]
- ... (33 more removed lines; see GitHub link above)
+                 className: "StudioMetricCardText",
```

#### 77. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3937-L3946` → after: `L2315-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2315-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2315-L2318) · [Before (L3937-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3937-L3946)

```diff
-                   className: "PossibleEnchantmentName",
-                   children: [(0, ps.jsx)("div", {
-                     className: "PossibleEnchantmentIcon",
-                     children: (0, ps.jsx)(ht.c, {
-                       itemName: `${ss} Enchantment`,
-                       amount: 1
-                     })
-                   }), (0, ps.jsx)("div", {
-                     className: "PossibleEnchantmentNameText",
-                     children: ss
+                   className: "StudioMetricCardLabel SmallTextLight",
+                   children: [Vb, (0, pb.jsx)(qb.c, {
+                     hoverInfo: rb,
+                     placement: "top"
```

#### 78. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3949-L3950` → after: `L2321-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2321-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2321-L2324) · [Before (L3949-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3949-L3950)

```diff
-                   className: "PossibleEnchantmentDescription",
-                   children: xs((0, Bt.g)(ss).translationKey)
+                   className: "StudioMetricCardValue",
+                   children: Hb
+                 }), void 0 !== fb && (0, pb.jsx)(CQ, {
+                   change: fb
```

#### 79. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3952` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2326) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3952)

```diff
-               }, ss)))]
+               })]
```

#### 80. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L3985-L4042` → after: `L2329-L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2329-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2329-L2480) · [Before (L3985-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L3985-L4042)

```diff
-         } else fs(null)
-       }), [ts, null === ts || void 0 === ts ? void 0 : ts.name, null === ts || void 0 === ts ? void 0 : ts.amount]);
-       const Hs = !!ts && !(null === Ds || void 0 === Ds || !Ds.salvageable) && !(null !== (Cs = Ds.produces) && void 0 !== Cs && Cs.some((ss => {
-         let {
-           amt: Cs
-         } = ss;
-         return Cs < 1
-       })));
-       return (0, ps.jsxs)("div", {
-         className: "SalvagingTable",
-         children: [(0, ps.jsx)("div", {
-           className: "InvenLeftSideHeader SmallTextBold",
-           children: zs("item:salvagingTable")
-         }), (0, ps.jsxs)("div", {
-           className: "SalvagingTableBody",
-           children: [(0, ps.jsx)("div", {
- ... (42 more removed lines; see GitHub link above)
+         }
+ 
+         function yQ(bb) {
+           var Lb, Qb, Vb, Hb, Sb, rb, Ab, Fb, wb, Xb, kb, ib;
+           let {
+             game: ab,
+             comparisonSelection: sb,
+             comparisonStats: xb
+           } = bb;
+           const {
+             t: zb
+           } = (0, Gb.F)(), {
+             userContext: Pb,
+             isUserContextUpdating: gb
+           } = (0, Tb.e)(), Jb = (0, Yb.useContext)(oQ), [eb, Kb] = (0, Yb.useState)({
+             status: "loading"
+ ... (136 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4044-L4045` → after: `L2482-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2482-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2482-L2502) · [Before (L4044-L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4044-L4045)

```diff
-                   className: "SalvageText Error",
-                   children: zs("salvagingTable:notEnoughInventorySpace")
+                   className: "StudioMetricsCharts",
+                   children: (0, pb.jsx)(ML, {
+                     title: zb("studio:chartCcu"),
+                     anchorId: NQ.playersOverTime,
+                     hoverInfo: zb("studio:chartCcuInfo"),
+                     status: SL,
+                     points: Ub,
+                     interval: "1m",
+                     colour: QL.ccu,
+                     formatValue: VL.l,
+                     markers: LL,
+                     seriesLabel: ab.name,
+                     comparisonLabel: null === ub.ccuPoints ? void 0 : TL,
+                     headerActions: Eb.map((bb => (0, pb.jsx)(lb.ab, {
+                       active: Ob === bb,
+                       onClick: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4047-L4048` → after: `L2504-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2504-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2504-L2506) · [Before (L4047-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4047-L4048)

```diff
-               }) : (0, ps.jsxs)("div", {
-                 className: "SalvageButtonText",
+               }), null !== ab.ranks && ab.ranks.length > 0 && (0, pb.jsxs)(tQ, {
+                 title: zb("studio:sectionRanks"),
+                 id: NQ.ranks,
```

#### 83. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4050-L4051` → after: `L2508-L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2508-L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2508-L2513) · [Before (L4050-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4050-L4051)

```diff
-                   className: "SalvageText",
-                   children: zs("salvagingTable:salvage")
+                   className: "StudioMetricsBanner",
+                   children: (0, pb.jsx)("div", {
+                     children: zb("studio:rankingMetricsBanner", {
+                       range: fL
+                     })
+                   })
```

#### 84. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4053-L4054` → after: `L2515-L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2515-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2515-L2516) · [Before (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4053-L4054)

```diff
-                   className: "SalvageIcons",
-                   children: Ds.produces.map(((ss, Cs) => {
+                   className: "StudioMetricsGrid",
+                   children: ab.ranks.map((bb => {
```

#### 85. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4056-L4057` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2518-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2518-L2519) · [Before (L4056-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4056-L4057)

```diff
-                       item: ts,
-                       amt: ks
+                       rankCategory: Lb,
+                       rank: Qb
```

#### 86. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4059-L4064` → after: `L2521-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2521-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2521-L2534) · [Before (L4059-L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4059-L4064)

```diff
-                     return (0, ps.jsx)("div", {
-                       className: "SalvageIcon",
-                       children: (0, ps.jsx)(ht.c, {
-                         itemName: ts,
-                         amount: Math.floor(ks)
-                       })
+                     const Yb = function(bb, Lb) {
+                         return "bloxd" === bb ? Lb("studio:rankCategoryAllGames") : "playerSchematic" === bb ? Lb("studio:rankCategoryCustomGames") : (0, mb.kb)(bb)
+                       }(Lb, zb),
+                       Vb = null === Qb ? void 0 : jQ.e[Qb];
+                     return (0, pb.jsx)(cQ, {
+                       icon: "trophy",
+                       iconImage: Vb,
+                       className: void 0 !== Vb ? `StudioMetricCardTopRank StudioMetricCardTopRank${Qb}` : void 0,
+                       label: Yb,
+                       value: null !== Qb ? `#${(0,fb.N)(Qb)}` : zb("studio:unranked"),
+                       hoverInfo: zb(null !== Qb ? "studio:metricRankInfo" : "studio:metricUnrankedInfo", {
+                         category: Yb
+                       }),
+                       isPlaceholder: null === Qb
```

#### 87. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4068-L4072` → after: `L2538-L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2538-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2538-L2575) · [Before (L4068-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4068-L4072)

```diff
-               }) : (0, ps.jsx)("div", {
-                 className: "SalvageButtonText",
-                 children: (0, ps.jsx)("div", {
-                   className: "SalvageText Error",
-                   children: zs("salvagingTable:unsalvageable")
+               }), (0, pb.jsx)(tQ, {
+                 title: zb("studio:sectionRankingMetrics", {
+                   days: rL
+                 }),
+                 id: NQ.rankingMetrics,
+                 children: (0, pb.jsxs)("div", {
+                   className: "StudioMetricsGrid",
+                   children: [(0, pb.jsx)(cQ, {
+                     icon: "joystick",
+                     label: zb("studio:metricAvgDailyPlays"),
+                     value: db && null !== db.avgDailyPlays ? (0, fb.N)(Math.round(db.avgDailyPlays)) : "-",
+                     hoverInfo: zb("studio:metricAvgDailyPlaysInfo", {
+                       range: fL
+                     }),
+                     change: GL("avgDailyPlays"),
+                     comparison: lL("avgDailyPlays", (bb => (0, fb.N)(Math.round(bb)))),
+ ... (22 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4074-L4354` → after: `L2577-L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2577-L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2577-L2713) · [Before (L4074-L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4074-L4354)

```diff
-               }) : (0, ps.jsx)(ps.Fragment, {})
-             })
-           })]
-         })]
-       })
-     }
-     var gt = ts(110),
-       Ut = ts(11557),
-       yt = ts(4256),
-       Wt = ts(2025),
-       it = ts(10882),
-       rt = ts(10874),
-       Zt = ts(2018),
-       Qt = ts(2328),
-       Jt = ts(1717),
-       It = ts(2562);
- ... (265 more removed lines; see GitHub link above)
+               }), (0, pb.jsxs)(tQ, {
+                 title: zb("studio:sectionHistoricalMetrics"),
+                 id: NQ.historicalMetrics,
+                 children: [(0, pb.jsx)("div", {
+                   className: "StudioMetricsRangeTabs",
+                   children: IQ.map((bb => (0, pb.jsx)(lb.ab, {
+                     active: jb === bb,
+                     onClick: () => {
+                       Ib(bb)
+                     },
+                     children: zb("studio:lastNDays", {
+                       days: bb
+                     })
+                   }, bb)))
+                 }), "error" === eb.status && (0, pb.jsxs)("div", {
+                   className: "StudioMetricsChartsError",
+ ... (121 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4357-L4427` → after: `L2716-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2716-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2716-L2740) · [Before (L4357-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4357-L4427)

```diff
-       }), [Ss]);
-       const Ls = (ss, Cs, ts) => {
-           var ks;
-           if ((0, Nt.d)().has(zs)) return void(ts && clearInterval(gs.current));
-           const os = null !== (ks = null === Hs || void 0 === Hs ? void 0 : Hs.resultStackable) && void 0 !== ks && ks,
-             Es = dt(hs.gameBridge.latest("inventory").player),
-             {
-               kO: Ps,
-               Kz: Os,
-               amountAddedToSlot: ps
-             } = hs.gameBridge.send("craftRecipe", {
-               name: zs,
-               tO: xs,
-               times: Cs || ss && os ? null : 1
-             });
-           if (Ps > 0) {
- ... (55 more removed lines; see GitHub link above)
+         const WQ = "_bloxd",
+           DQ = {
+             eventsPerPlayerPerMinute: 20,
+             positionsPerPlayerPerMinute: 120,
+             maxEventTypeLength: 64,
+             maxEventValueLength: 128,
+             maxGameCategoryIdLength: 128,
+             maxGameCategories: 20,
+             maxEventTypesPerCategory: 20,
+             maxEventValuesPerType: 50,
+             maxGameDistinctPositions: 1e5,
+             maxRoomDistinctPositions: 2e4
+           };
+ 
+         function UQ(bb) {
+           const Lb = 6e4 * bb.bucketMinutes,
+ ... (9 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4431-L4465` → after: `L2743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2743) · [Before (L4431-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4431-L4465)

```diff
-         },
-         gs = (0, os.useRef)(null);
-       (0, os.useEffect)((() => () => {
-         clearInterval(gs.current)
-       }), []);
-       const Us = (ss, Cs) => {
-           Ls(ss, !1, !1), clearInterval(gs.current), Cs && (gs.current = setTimeout((() => {
-             gs.current = setInterval((() => {
-               Ls(ss, !1, !0)
-             }), Cs.intervalMs)
-           }), Cs.initialDelayMs))
-         },
-         ys = () => {
-           clearInterval(gs.current)
-         },
-         Ws = !fs || Vs || Boolean(us),
- ... (19 more removed lines; see GitHub link above)
+           return Qb
```

#### 91. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4467-L4476` → after: `L2745-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2745-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2745-L2793) · [Before (L4467-L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4467-L4476)

```diff
-       });
-       const [Is, Ys] = (0, os.useState)(0), [ds, es] = (0, os.useState)(null);
-       (0, os.useEffect)((() => {
-         if (!0 === Os) {
-           Ys(0);
-           const ss = setInterval((() => {
-             Ys((ss => ss + 1))
-           }), 1e3);
-           return () => {
-             clearInterval(ss)
+ 
+         function ZQ(bb) {
+           const Lb = 6e4 * bb.bucketMinutes,
+             Qb = Math.round(Ob[bb.period] / bb.bucketMinutes);
+           return Array.from({
+             length: Qb
+           }, ((Yb, Vb) => ({
+             minuteMs: bb.eventCountEndBucketMs - (Qb - 1 - Vb) * Lb,
+             eventCount: 0
+           })))
+         }
+ 
+         function nQ(bb, Lb) {
+           let {
+             excludedEventType: Qb,
+             categoryLabelOf: Yb
+ ... (33 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4479-L4564` → after: `L2796-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2796-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2796-L2809) · [Before (L4479-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4479-L4564)

```diff
-         return () => {}
-       }), [Os]);
-       const ms = null === Hs || void 0 === Hs ? void 0 : Hs.ingredientsCraftedFrom,
-         sC = (0, os.useRef)(Ms);
-       (0, os.useEffect)((() => {
-         sC.current = Ms
-       }), [Ms]);
-       const CC = !(null === us || void 0 === us || !us.hideIngredients);
-       (0, os.useEffect)((() => {
-         var ss, Cs;
-         if (!ds) return;
-         if (CC) return es(null), void(null === (Cs = sC.current) || void 0 === Cs || Cs.call(sC, !1));
-         const ts = ds[Is % ds.length];
-         null === (ss = sC.current) || void 0 === ss || ss.call(sC, !0, tk(ts, vs, null === ms || void 0 === ms ? void 0 : ms[ts]))
-       }), [ds, Is, vs, ms, CC]);
-       const tC = !!us,
- ... (70 more removed lines; see GitHub link above)
+ 
+         function vQ(bb, Lb, Qb, Vb) {
+           const [Hb, Sb] = (0, Yb.useState)({
+             status: "loading"
+           });
+           return (0, Yb.useEffect)((() => {
+             if (!Qb) return;
+             let Lb = !1;
+             return Sb({
+               status: "loading"
+             }), bb().then((bb => {
+               Lb || Sb({
+                 status: "loaded",
+                 data: bb
```

#### 93. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4566-L4695` → after: `L2811-L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2811-L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2811-L2816) · [Before (L4566-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4566-L4695)

```diff
-             })]
-           }), (0, ps.jsxs)(jt, {
-             ref: is,
-             className: "DoCraftAllButton",
-             onPointerDown: ss => {
-               Ls((0, qt.D)(ss), !0, !1)
-             },
-             disabled: Ws,
-             children: [(0, ps.jsx)("span", {
-               className: "CraftAllLabel",
-               children: ls("general:craftAll")
-             }), Gs > 0 && (0, ps.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", et(Gs)]
-             })]
-           })]
- ... (114 more removed lines; see GitHub link above)
+             })).catch((bb => {
+               console.error(Vb, bb), Lb || Sb({
+                 status: "error"
+               })
+             })), () => {
+               Lb = !0
```

#### 94. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4697-L4718` → after: `L2818-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2818-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2818-L2872) · [Before (L4697-L4718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4697-L4718)

```diff
-           }), [ss]);
-           const Es = ss && ts,
-             Ps = (0, os.useRef)({
-               station: Cs,
-               at: new Map
-             });
-           return (Ps.current.station !== Cs || !Es && Ps.current.at.size > 0) && (Ps.current = {
-             station: Cs,
-             at: new Map
-           }), Es ? Ps.current.at : null
-         }(Es, xs);
-       let Us = Bs.recipes.filter((ss => {
-         let {
-           listed: Cs
-         } = ss;
-         return Cs
- ... (6 more removed lines; see GitHub link above)
+           }), [Qb, ...Lb]), Hb
+         }
+ 
+         function RQ() {
+           for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
+           return Lb.some((bb => "error" === bb.status)) ? "error" : Lb.some((bb => "loading" === bb.status)) ? "loading" : "ready"
+         }
+         const dQ = .8;
+ 
+         function bY(bb, Lb) {
+           return bb > Lb ? "reached" : bb >= Lb * dQ ? "near" : null
+         }
+ 
+         function LY(bb, Lb) {
+           return "reached" === bb || "reached" === Lb ? "reached" : null !== bb && void 0 !== bb ? bb : Lb
+         }
+ ... (39 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4720` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2874) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4720)

```diff
-                 items: Cs
+                 level: Lb
```

#### 96. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4722-L4727` → after: `L2876-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2876-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2876-L2891) · [Before (L4722-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4722-L4727)

```diff
-               return Cs.flatMap((ss => [ss, pk(ss, bs, qs)]))
-             })),
-             ks = Yt(fs, [Cs.name, pk(Cs.name, bs, qs)], ts);
-           null !== ks && ss.push({
-             item: Cs,
-             rank: ks
+               return null !== Lb
+             }));
+           return (0, pb.jsx)(pb.Fragment, {
+             children: Ab.map((bb => {
+               let {
+                 key: Lb,
+                 level: Yb
+               } = bb;
+               const Vb = "reached" === Yb;
+               return (0, pb.jsxs)("div", {
+                 className: Sb()("StudioMetricsBanner", Vb ? "StudioMetricsBannerError" : "StudioMetricsBannerWarning"),
+                 children: [(0, pb.jsx)(Nb.b, {
+                   name: "triangle-exclamation"
+                 }), Qb(`studioAnalyticsLimits:${Lb}${Vb?"Reached":"Near"}`)]
+               }, Lb)
+             }))
```

#### 97. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4730-L4739` → after: `L2894-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2894-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2894-L2900) · [Before (L4730-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4730-L4739)

```diff
-         ss.sort(((ss, Cs) => ss.rank - Cs.rank)), Us = ss.map((ss => {
-           let {
-             item: Cs
-           } = ss;
-           return Cs
-         }))
-       } else {
-         if (gs && gs.size > 0) {
-           const ss = Bs.recipes.filter((ss => !ss.listed && gs.has(kk(ss))));
-           Us = Us.concat(ss)
+         const YY = "All Game Categories",
+           VY = 120,
+           HY = 200,
+           SY = 500;
+ 
+         function rY(bb) {
+           return JSON.stringify([bb.game_category_id, bb.event_type, bb.event_value])
```

#### 98. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4741-L4783` → after: `L2902-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2902-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2902-L2949) · [Before (L4741-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4741-L4783)

```diff
-         Us = (0, Nt.k)(Us, Ks, Rs, Ls), gs && (Us = (0, Nt.g)(Us, gs, kk))
-       }
-       const Ws = ss => Us.find((Cs => kk(Cs) === ss)),
-         is = `${xs}|${fs}`,
-         [rs, Zs] = (0, os.useState)(null),
-         Qs = (null === rs || void 0 === rs ? void 0 : rs.context) === is ? rs.key : null,
-         Is = zs ? kk(zs) : null,
-         Ys = null !== (ts = null !== (ks = Ws(Is)) && void 0 !== ks ? ks : Ws(Qs)) && void 0 !== ts ? ts : Us[0],
-         ds = Ys ? kk(Ys) : null,
-         es = Ys ? {
-           name: Ys.name,
-           tO: Ys.tO
-         } : null;
-       Es && Fs({
-         station: Gs,
-         recipe: es
- ... (27 more removed lines; see GitHub link above)
+ 
+         function fY(bb, Lb) {
+           const Qb = new Map,
+             Yb = new Map;
+           bb.forEach((bb => {
+             Qb.set(bb, 0), Yb.set(bb, [])
+           })), Lb.forEach((bb => {
+             var Lb, Vb;
+             Qb.set(bb.toKey, (null !== (Lb = Qb.get(bb.toKey)) && void 0 !== Lb ? Lb : 0) + 1), null === (Vb = Yb.get(bb.fromKey)) || void 0 === Vb || Vb.push(bb.toKey)
+           }));
+           const Vb = bb.filter((bb => 0 === Qb.get(bb))),
+             Hb = [];
+           for (let rb = 0; rb < Vb.length; rb++) {
+             var Sb;
+             const bb = Vb[rb];
+             Hb.push(bb), null === (Sb = Yb.get(bb)) || void 0 === Sb || Sb.forEach((bb => {
+ ... (32 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4785-L4802` → after: `L2951-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2951-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2951-L2953) · [Before (L4785-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4785-L4802)

```diff
-             choose: () => {
-               Os(Cs), (0, Ot.o)(Ss.current)
-             },
-             craft: () => {
-               var ss, ts;
-               return Os(Cs), kk(Cs) !== kk(Ys) ? (kC.current = {
-                 key: kk(Cs),
-                 hO: !0,
-                 afterRender: oC.current
-               }, !0) : null !== (ss = null === (ts = tC()) || void 0 === ts ? void 0 : ts.press("primary")) && void 0 !== ss && ss
-             },
-             stopCraft: () => {
-               var ss, Cs;
-               kC.current ? kC.current.hO = !1 : null === (ss = tC()) || void 0 === ss || null === (Cs = ss.release) || void 0 === Cs || Cs.call(ss)
-             },
-             refuse: () => {
- ... (2 more removed lines; see GitHub link above)
+             game_category_id: bb.game_category_id,
+             event_type: bb.event_type,
+             event_value: bb.event_value
```

#### 100. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4908-L4960` → after: `L2956-L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2956-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2956-L2969) · [Before (L4908-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4908-L4960)

```diff
-       }
-       type(ss) {
-         this.pending = ss, clearTimeout(this.timer), this.hO || this.defers() ? this.hO || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
-       }
-       getTyped(ss) {
-         var Cs;
-         return null !== (Cs = this.pending) && void 0 !== Cs ? Cs : ss
-       }
-       isHeld() {
-         return this.hO
-       }
-       setHeld(ss) {
-         this.hO = ss, ss || this.flush()
-       }
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+ 
+         function lY(bb) {
+           return "" === bb.event_value ? bb.event_type : `${bb.event_type}: ${bb.event_value}`
+         }
+ 
+         function NY(bb) {
+           var Lb;
+           return null !== (Lb = bb.alias) && void 0 !== Lb ? Lb : lY(bb)
+         }
+ 
+         function sY(bb, Lb) {
+           return null === fY(bb, Lb)
+         }
+         const xY = {
```

#### 101. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4962` → after: `L2971-L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2971-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2971-L2972) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4962)

```diff
-               translationKey: Cs
+               fontSize: 12,
+               fontWeight: 700
```

#### 102. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4964-L5010` → after: `L2974-L2976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2974-L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2974-L2976) · [Before (L4964-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L4964-L5010)

```diff
-             desc: ""
-           })
-         },
-         onPointerLeave: () => {
-           os(!1)
-         },
-         children: Es
-       })
-     }
- 
-     function uk(ss) {
-       let {
-         categories: Cs,
-         selectedCategory: ts,
-         onSelect: ks
-       } = ss;
- ... (31 more removed lines; see GitHub link above)
+             detail: {
+               fontSize: 11,
+               fontWeight: 400
```

#### 103. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5012-L5175` → after: `L2978-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2978-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2978-L2981) · [Before (L5012-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5012-L5175)

```diff
-             children: [(0, ps.jsx)("div", {
-               className: "CreativeCategoryIcon",
-               children: (0, ps.jsx)(Ak, {
-                 category: ss
-               })
-             }), (0, ps.jsx)("span", {
-               children: Es(Xk(ss))
-             })]
-           }, null !== ss && void 0 !== ss ? ss : "all")))
-         })]
-       })
-     }
-     const nk = (0, os.memo)((function(ss) {
-       let {
-         creativeScrollDiv: Cs,
-         playerInvenNumSlots: ts,
- ... (148 more removed lines; see GitHub link above)
+             value: {
+               fontSize: 11,
+               fontWeight: 400
+             }
```

#### 104. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5177-L5623` → after: `L2983-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2983-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L2983-L3017) · [Before (L5177-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5177-L5623)

```diff
-           children: bs.map((ss => (0, ps.jsx)(Sk, {
-             labelKey: Xk(ss),
-             isSelected: ls === ss,
-             onSelect: () => {
-               Bs(ss)
-             },
-             setHovered: Fs,
-             children: (0, ps.jsx)(Ak, {
-               category: ss
-             })
-           }, null !== ss && void 0 !== ss ? ss : "all")))
-         }), (0, ps.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, ps.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [Ys, !Ks && (0, ps.jsx)(uk, {
- ... (431 more removed lines; see GitHub link above)
+           zY = 3,
+           PY = 10,
+           gY = 8,
+           JY = 64,
+           eY = 200,
+           KY = 11,
+           pY = 700,
+           MY = 6,
+           oY = 18,
+           jY = 3,
+           IY = 2,
+           EY = 14,
+           OY = 3,
+           BY = 8,
+           hY = 2 * OY + 2,
+           tY = 8,
+ ... (19 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5625-L5676` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3019) · [Before (L5625-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5625-L5676)

```diff
-                 for (let Os = ts - 1; Os >= Cs; Os--)
-                   if (null === ss(Os)) {
-                     Es.push({
-                       start: Os,
-                       end: Os + 1,
-                       amount: Ps
-                     });
-                     break
-                   } return Es
-               })(ss, 10, Hs, xs, lt.f.maxItemStackSize)) ps(Cs.start, Cs.end, os, Cs.amount)
-           };
-         if (!Os || "Enchanting Table" !== zs && "Salvaging Table" !== zs) {
-           const ts = (0, ls.Yb)(Cs.name),
-             ks = ts ? (0, ls.Ub)(ts) : null;
-           if (!Rk.b.includes(ts) || os !== ks && (0, qt.r)(Ds, ss.itemInfo, ks, os))
-             if (fs)
- ... (36 more removed lines; see GitHub link above)
+                 "" !== Vb && Yb.push(Vb);
```

#### 106. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5678-L5912` → after: `L3021-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3021-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3021-L3024) · [Before (L5678-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5678-L5912)

```diff
-                 ts && (ss -= Es.current.amount), os.current = ts && 0 === ss ? null : {
-                   idx: os.current.idx,
-                   name: Ps.name,
-                   attributes: Ps.attributes,
-                   amount: ss
-                 }
-               } else hs()
-             }
-           }
-         else Ps(Cs, 1)
-       }(ss, ts, ks, os) : function(ss, Cs, ts, ks) {
-         var os;
-         const {
-           draggedInfoRef: Es,
-           specialItemRef: Ps
-         } = ss;
- ... (219 more removed lines; see GitHub link above)
+                 for (; Qb(Sb.join("")) > Lb;) {
+                   let bb = 1;
+                   for (; bb < Sb.length && Qb(Sb.slice(0, bb + 1).join("")) <= Lb;) bb++;
+                   Yb.push(Sb.slice(0, bb).join("")), Sb = Sb.slice(bb)
```

#### 107. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5915-L5941` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3028-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3028-L3032) · [Before (L5915-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5915-L5941)

```diff
-               bs(Cs, ss)
-             }
-           else ss === Ht.b && (0, qt.t)(Cs) && ts()
-         }), [vs, bs, Ps, ts, Ss]),
-         Qs = (0, os.useCallback)((ss => ss => {
-           if (is(ss.pointerId)) return;
-           const Cs = (0, qt.x)(ss);
-           if (rs(ss), !Ws()) {
-             if (Cs && Ts.current && ss.timeStamp - cs.current > 150) {
-               const Cs = document.elementFromPoint(ss.clientX, ss.clientY);
-               if (null !== Cs) {
-                 const ts = Cs.getAttribute("data-inven-idx");
-                 null !== ts ? bs(ss, parseInt(ts)) : Cs.classList.contains("InventoryBackgroundScreen") && bs(ss, -1)
-               }
-             }
-             vs(ss.pageX, ss.pageY)
- ... (11 more removed lines; see GitHub link above)
+               return Yb.push(Vb), Yb
+             }(bb, eY, (bb => Qb(bb, Yb, Vb))).map((bb => ({
+               text: bb,
+               kind: Lb
+             })))
```

#### 108. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L5943-L6190` → after: `L3034-L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3034-L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3034-L3037) · [Before (L5943-L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L5943-L6190)

```diff
-         if (Cs) {
-           for (const ss of ts) document.addEventListener(ss, ks, !0);
-           if (!ys.current.isTouch) {
-             const ss = Us.current;
-             vs(ss.x, ss.y)
-           }
-           ss = ss => {
-             ss.preventDefault(), is(ss.pointerId) || (rs(ss), vs(ss.pageX, ss.pageY), Rs.current && ss.pointerId === Ls.current && (ss => {
-               if (!Ts.current) return Rs.current = null, void Ss();
-               const {
-                 initTouchX: Cs,
-                 maxAmount: ts
-               } = Rs.current, ks = (ss.pageX - Cs) * Rs.current.maxAmount / 160, os = Math.ceil(ts / 2) + Math.ceil(ks);
-               Ts.current.amount = Math.min(ts, Math.max(1, os)), Ss()
-             })(ss))
-           }, document.addEventListener("pointermove", ss, !0)
- ... (232 more removed lines; see GitHub link above)
+           return [...Yb(NY(bb), "name"), ...void 0 === bb.alias ? [] : Yb(lY(bb), "detail"), ..."" === bb.game_category_id ? [] : Yb(bb.game_category_id, "detail"), {
+             text: Lb,
+             kind: "value"
+           }]
```

#### 109. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6192-L6210` → after: `L3039-L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3039-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3039-L3042) · [Before (L6192-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6192-L6210)

```diff
-       };
-       (0, Vs.c)("inventoryDropRequested", (ss => {
-         ts && Qs !== Ht.d && OC(Qs, ss)
-       }));
-       const zC = (ss, Cs) => {
-         let ts = Cs;
-         if (Cs === Ht.d) {
-           if (!is.current) return;
-           ts = is.current.idx
-         }
-         const ks = sC(ss, ts);
-         if (ks && ys.current && (ys.current.idx === ts ? ys.current.idx = ss : ys.current.idx === ss && (ys.current.idx = ts)), ks && Cs === Ht.d) {
-           const ss = (0, qt.n)(hs.gameBridge.latest("inventory"), ts);
-           is.current = ss ? {
-             idx: ts,
-             name: ss.name,
- ... (3 more removed lines; see GitHub link above)
+ 
+         function WY(bb) {
+           if (0 === bb.length) return 0;
+           return bb.reduce(((bb, Lb) => bb + Lb), 0) + hY * (bb.length - 1)
```

#### 110. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6212-L6300` → after: `L3044-L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3044-L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3044-L3141) · [Before (L6212-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6212-L6300)

```diff
-         ds()
-       };
-       (0, Vs.c)("numberKeyPressed", (ss => {
-         null !== Qs && ts && zC(ss - 1, Qs)
-       })), (0, os.useEffect)((() => {
-         ts || (is.current = null, es(), oC(null))
-       }), [ts, es, oC, is]);
-       const hC = is.current;
-       (0, os.useEffect)((() => {
-         Qs === Ht.d && kC(Ht.d)(!0)
-       }), [hC, Qs, kC]);
-       const pC = () => {
-         Ns(), ms(), ds()
-       };
-       (0, Vs.c)("chestRefreshed", pC), (0, Vs.c)("inventorySynced", pC);
-       const [xC, DC] = (0, os.useState)(new Map), qC = null !== (Cs = xC.get(Os)) && void 0 !== Cs ? Cs : null, fC = (ss, Cs) => {
- ... (73 more removed lines; see GitHub link above)
+ 
+         function DY(bb, Lb, Qb, Yb) {
+           const Vb = (bb + Qb) / 2;
+           return ` C ${Vb} ${Lb} ${Vb} ${Yb} ${Qb} ${Yb}`
+         }
+ 
+         function UY(bb) {
+           const {
+             tipX: Lb,
+             tipY: Qb
+           } = bb, Yb = Lb - BY, Vb = bb.strokeWidth / 2 + OY;
+           return `${Lb},${Qb} ${Yb},${Qb-Vb} ${Yb},${Qb+Vb}`
+         }
+ 
+         function ZY(bb) {
+           var Lb, Qb;
+ ... (82 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6302-L6307` → after: `L3143-L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3143-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3143-L3264) · [Before (L6302-L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6302-L6307)

```diff
-                   moveFollowerTo: ks,
-                   getSetHovering: os
-                 } = Cs.current;
-                 ks(ts.clientX, ts.clientY), os(null !== ss && void 0 !== ss ? ss : void 0)(null !== ss, void 0, {
-                   pageX: ts.clientX,
-                   pageY: ts.clientY
+                   fontSize: Yb
+                 } = xY[Qb], Vb = Sb + Yb / 2;
+                 return Sb += Yb + zY, {
+                   text: Lb,
+                   kind: Qb,
+                   offsetY: Vb
+                 }
+               })),
+               fb = WY(wb(Ab(Lb))),
+               mb = WY(wb(Fb(Lb))),
+               Tb = {
+                 key: Lb,
+                 node: bb,
+                 textLines: rb,
+                 centreX: 0,
+                 centreY: 0,
+ ... (106 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6309-L6314` → after: `L3266-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3266-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3266-L3285) · [Before (L6309-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6309-L6314)

```diff
-               },
-               moveTo: ss => {
-                 Cs.current.moveFollowerTo(ss.clientX, ss.clientY)
-               },
-               close: () => {
-                 Cs.current.close()
+               }));
+               const Gb = Fb.centreX - Fb.width / 2,
+                 kb = gb[Lb];
+               return Xb.push({
+                 x1: Fb.centreX - zb(Fb.centreX) - BY,
+                 x2: Gb - BY + .5,
+                 y: kb
+               }), {
+                 edge: Sb,
+                 fromKey: fb,
+                 toKey: mb,
+                 strokeWidth: rb[Lb],
+                 runs: Xb,
+                 tipX: Gb,
+                 tipY: kb,
+                 labelText: Tb[Lb],
+ ... (4 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6317-L6399` → after: `L3322-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3322-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3322-L3367) · [Before (L6317-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6317-L6399)

```diff
-           return (0, Ot.m)(ks)
-         }), [ss.show])
-       })({
-         show: ts,
-         close: Bs,
-         draggedInfoRef: ys,
-         specialItemRef: is,
-         getPointerDownForIdx: CC,
-         getPointerUpForIdx: tC,
-         getSetHovering: kC,
-         moveFollowerTo: EC,
-         removeDraggedInfoRef: es,
-         dropFromIdx: OC,
-         swapWithHotbar: zC
-       }), (0, os.useEffect)((() => {
-         fs.j.vx("inventoryDraggedItemUpdated", {
- ... (67 more removed lines; see GitHub link above)
+           return (0, pb.jsxs)("g", {
+             transform: `translate(${Qb.x} ${Qb.y}) scale(${Qb.scale})`,
+             children: [Lb.edges.map(((bb, Lb) => {
+               const Qb = Fb(bb, Lb),
+                 Vb = function(bb) {
+                   let Lb = "";
+                   return bb.forEach(((Qb, Yb) => {
+                     const Vb = bb[Yb - 1];
+                     Lb += void 0 === Vb ? `M ${Qb.x1} ${Qb.y}` : DY(Vb.x2, Vb.y, Qb.x1, Qb.y), Lb += ` H ${Qb.x2}`
+                   })), Lb
+                 }(bb.runs);
+               return (0, pb.jsxs)("g", {
+                 "data-edge-index": Lb,
+                 className: Sb()("StudioEventGraphEdge", {
+                   StudioEventGraphEdgeHighlighted: Qb,
+                   StudioEventGraphEdgeDimmed: null !== Yb && !Qb,
+ ... (30 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6401-L6471` → after: `L3369-L3372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3369-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3369-L3372) · [Before (L6401-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6401-L6471)

```diff
-               children: [(0, ps.jsx)("div", {
-                 className: "InventoryFiller"
-               }), (0, ps.jsx)(pt, {
-                 show: ts,
-                 buttons: Hs
-               }), (0, ps.jsxs)("div", {
-                 className: "InvenBody",
-                 children: [(0, ps.jsx)(Kk, {
-                   variation: Os,
-                   canCraft: cs,
-                   show: ts,
-                   creativeMounted: As,
-                   specialItemRef: is,
-                   draggedInfo: ys.current,
-                   getSetHovering: kC,
-                   getPointerDownForIdx: CC,
- ... (55 more removed lines; see GitHub link above)
+               onPointerEnter: () => {
+                 mb({
+                   kind: "edge",
+                   edgeIndex: Lb
```

#### 115. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6522-L6529` → after: `L3375-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3375-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3375-L3411) · [Before (L6522-L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6522-L6529)

```diff
-               children: (0, ps.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Go Fullscreen"
-               })
-             }), (0, ps.jsx)(qs.H, {
-               className: "CantCtrlCrouchButtonWrapper",
-               onClick: () => {
-                 zs()
+               onPointerLeave: Ab,
+               children: [void 0 !== bb.edge.tooltip && (0, pb.jsx)("title", {
+                 children: bb.edge.tooltip
+               }), (0, pb.jsx)("rect", {
+                 x: bb.labelCentreX - bb.labelWidth / 2,
+                 y: bb.labelCentreY - bb.labelHeight / 2,
+                 width: bb.labelWidth,
+                 height: bb.labelHeight
+               }), (0, pb.jsx)("text", {
+                 x: bb.labelCentreX,
+                 y: bb.labelCentreY,
+                 fontSize: KY,
+                 fontWeight: pY,
+                 textAnchor: "middle",
+                 dominantBaseline: "central",
+                 children: bb.labelText
+ ... (21 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6531-L6604` → after: `L3413-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3413-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3413-L3431) · [Before (L6531-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6531-L6604)

```diff
-               children: (0, ps.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Nevermind"
-               })
-             })]
-           })]
-         })
-       })
-     }));
-     var po = ts(4297),
-       xo = ts(4322),
-       Do = ts(1636),
-       qo = ts(5516),
-       fo = ts(1645),
-       Ho = ts(4333),
-       To = ts(5527),
- ... (58 more removed lines; see GitHub link above)
+               onPointerLeave: Ab,
+               children: [void 0 !== bb.node.tooltip && (0, pb.jsx)("title", {
+                 children: bb.node.tooltip
+               }), (0, pb.jsx)("rect", {
+                 x: bb.centreX - bb.width / 2,
+                 y: bb.centreY - bb.height / 2,
+                 width: bb.width,
+                 height: bb.height
+               }), bb.textLines.map(((Lb, Qb) => (0, pb.jsx)("text", {
+                 className: nY[Lb.kind],
+                 x: bb.centreX,
+                 y: bb.centreY + Lb.offsetY,
+                 fontSize: xY[Lb.kind].fontSize,
+                 fontWeight: xY[Lb.kind].fontWeight,
+                 textAnchor: "middle",
+                 dominantBaseline: "central",
+ ... (3 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6607-L6618` → after: `L3434-L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3434-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3434-L3447) · [Before (L6607-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6607-L6618)

```diff
-       }, ws = {
-         kind: "player",
-         shownPlayerName: (0, EC.e)(Es, Ts),
-         onSubmit: (ss, Cs) => {
-           ks(), (0, xo.b)({
-             playerId: zs,
-             playerName: Es,
-             chatMsgId: fs,
-             policyId: ss,
-             details: Cs,
-             onAccepted: wo(Es, Ts)
-           })
+ 
+         function RY(bb) {
+           let {
+             isFullscreen: Lb,
+             onClick: Qb
+           } = bb;
+           const {
+             t: Yb
+           } = (0, Gb.F)();
+           return (0, wY.i)() ? (0, pb.jsx)(FL, {
+             icon: Lb ? "compress" : "expand",
+             label: Yb(Lb ? "Exit Fullscreen" : "Fullscreen"),
+             onClick: Qb
+           }) : null
```

#### 118. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6620-L6770` → after: `L3449-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3449-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3449-L3539) · [Before (L6620-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6620-L6770)

```diff
-       };
-       return (0, vs.e)("OpenReportMenu", (ss => {
-         let {
-           playerEId: Cs,
-           playerName: ks,
-           zx: os,
-           serverChatMsgId: Es
-         } = ss;
-         xs(Cs), Os(ks), qs(os), Hs(Es), ts()
-       })), (0, ps.jsx)(Ps.c, {
-         show: Cs,
-         close: ks,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         escDoesExit: !0,
-         className: "ReportBackgroundScreen",
- ... (135 more removed lines; see GitHub link above)
+ 
+         function dY(bb, Lb, Qb) {
+           return bb + (Lb - bb) * Qb
+         }
+ 
+         function bV(bb, Lb, Qb) {
+           const Yb = Lb.nodes.map((Lb => {
+               var Yb;
+               const Vb = null !== (Yb = bb.nodesByKey.get(Lb.key)) && void 0 !== Yb ? Yb : Lb;
+               return {
+                 ...Lb,
+                 centreX: dY(Vb.centreX, Lb.centreX, Qb),
+                 centreY: dY(Vb.centreY, Lb.centreY, Qb),
+                 width: dY(Vb.width, Lb.width, Qb),
+                 height: dY(Vb.height, Lb.height, Qb)
+               }
+ ... (75 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6772-L6780` → after: `L3541-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3541-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3541-L3552) · [Before (L6772-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6772-L6780)

```diff
-         },
-         "game:bridge": {
-           "customLobbyBlock:bridgeSpawns": {
-             blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
-             tooltip: "customLobbyBlock:bridgeSpawnsDescription"
-           },
-           "customLobbyBlock:bridgeGoals": {
-             blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
-             tooltip: "customLobbyBlock:bridgeGoalsDescription"
+         }
+         const LV = 12,
+           QV = 4,
+           YV = 500;
+ 
+         function VV(bb, Lb, Qb, Yb, Vb) {
+           const Hb = Math.min(QV, Math.max(Vb, bb.scale * Lb)),
+             Sb = Hb / bb.scale;
+           return {
+             x: Qb - (Qb - bb.x) * Sb,
+             y: Yb - (Yb - bb.y) * Sb,
+             scale: Hb
```

#### 120. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6782-L6786` → after: `L3554-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3554-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3554-L3559) · [Before (L6782-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6782-L6786)

```diff
-         },
-         "game:rocketSpleef": {
-           "customLobbyBlock:rocketSpleefSpawns": {
-             blocks: ["Spawn Block (White)", "Drop Location Block"],
-             tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
+         }
+ 
+         function HV(bb, Lb) {
+           return {
+             x: (bb.x - Lb.x) / Lb.scale,
+             y: (bb.y - Lb.y) / Lb.scale
```

#### 121. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6788-L6792` → after: `L3561-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3561-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3561-L3639) · [Before (L6788-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6788-L6792)

```diff
-         },
-         "game:rocketObby": {
-           "customLobbyBlock:rocketObbyBlocks": {
-             blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
-             tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
+         }
+ 
+         function SV(bb, Lb) {
+           const [Qb, Vb] = (0, Yb.useState)(null), [Hb, Sb] = (0, Yb.useState)(null), [rb, fb] = (0, Yb.useState)(1), mb = (0, Yb.useRef)(null), Ab = (0, Yb.useRef)({
+             layout: null,
+             view: null
+           });
+           (0, Yb.useLayoutEffect)((() => {
+             const Lb = Ab.current,
+               Qb = mb.current;
+             if (mb.current = null, null === Lb.layout || null === Lb.view || null === bb || ! function(bb, Lb) {
+                 return Lb.nodes.some((Lb => bb.nodesByKey.has(Lb.key)))
+               }(Lb.layout, bb)) return Vb(null), void Sb(null);
+             const Yb = null === Qb ? void 0 : Lb.layout.nodesByKey.get(Qb),
+               Hb = null === Qb ? void 0 : bb.nodesByKey.get(Qb);
+             let rb = Lb.view;
+ ... (63 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6795-L6805` → after: `L3642-L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3642-L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3642-L3646) · [Before (L6795-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6795-L6805)

```diff
-       },
-       Go = (0, os.memo)((function(ss) {
-         let {
-           show: Cs,
-           onOpen: ts,
-           onClose: ks
-         } = ss;
-         const [Es, Os] = (0, os.useState)(null), zs = (0, os.useRef)(0), xs = (0, os.useRef)(null), {
-           t: Ds
-         } = (0, Ns.F)();
-         (0, vs.e)("EditCustomLobbyBlock", (ss => {
+         const rV = .002,
+           fV = 4;
+ 
+         function mV(bb) {
+           var Lb;
```

#### 123. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6807` → after: `L3648-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3648-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3648-L3654) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6807)

```diff
-             pos: Cs
+             layout: Qb,
+             viewState: Vb,
+             svgElement: Hb,
+             isEditing: Sb,
+             onAddEdge: rb,
+             onRemoveEdge: fb,
+             onRemoveNode: mb
```

#### 124. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6809-L6828` → after: `L3656-L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3656-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3656-L3693) · [Before (L6809-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6809-L6828)

```diff
-           Os(Cs), null !== Cs && ts(), xs.current.scrollTo(0, zs.current)
-         }));
-         const qs = ss => {
-           hs.gameBridge.send("setCustomLobbyBlock", {
-             pos: Es,
-             blockName: ss
-           }), ks()
-         };
-         return (0, ps.jsx)(Ps.c, {
-           className: "CustomLobbyBlockEditorOuter",
-           close: ks,
-           escDoesExit: !0,
-           show: Cs,
-           togglePointerLock: !1,
-           globallyUniqueKey: "CustomLobbyBlockEditor",
-           children: (0, ps.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+           const {
+             view: Ab,
+             minScale: Fb,
+             drawnLayout: wb,
+             drawnView: Xb,
+             moveView: Gb,
+             editAnchorKey: Tb
+           } = Vb, [kb, ib] = (0, Yb.useState)(null), [ab, lb] = (0, Yb.useState)(!1), [Nb, sb] = (0, Yb.useState)(null), xb = (0, Yb.useRef)(new Map), zb = (0, Yb.useRef)(null), Pb = (0, Yb.useRef)(null), gb = Sb && void 0 !== rb, Jb = Sb && void 0 !== fb, eb = Sb && void 0 !== m … [truncated]
+             sb(null), zb.current = null, Pb.current = null
+           };
+           (0, Yb.useLayoutEffect)((() => {
+             ib(null), sb(null), zb.current = null, Pb.current = null
+           }), [Qb]);
+           const pb = (0, Yb.useRef)(Ab);
+           pb.current = Ab;
+           const Mb = (0, Yb.useRef)(Fb);
+ ... (22 more added lines; see GitHub link above)
```
