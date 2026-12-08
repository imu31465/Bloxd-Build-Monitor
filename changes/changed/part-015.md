# Changed — Bundle Modifications Report (Part 015 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `15 / 82` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 7. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L354-L767` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/242.js#L66-L68) · [Before (L354-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/242.js#L354-L767)

```diff
-       (0, Zx.useEffect)((() => {
-         var xx, px;
-         Vx.e.get("isTouchScreen") || (null === (xx = Fx.current) || void 0 === xx || xx.focus(), null === (px = Fx.current) || void 0 === px || px.select())
-       }), []);
-       const Dx = () => {
-           (0, ax.n)(vx.current), xx()
-         },
-         Jx = (xx, px) => {
-           var gx, Zx;
-           if (Tx.current === xx) return vx.current = null !== (gx = null === (Zx = Hx.current) || void 0 === Zx ? void 0 : Zx.outcome) && void 0 !== gx ? gx : "gs", void Dx();
-           Tx.current = xx, wx(px)
-         },
-         Qx = xx => "refused" === xx.outcome ? xx.message : px((0, Mx.h)(xx.failure)),
-         Kx = xx => !(xx.length >= Ox.l) && (wx({
-           kind: "error",
-           message: px("homePage:changeNameMinLengthError", {
- ... (398 more removed lines; see GitHub link above)
+     AP.B && lP.setHost(wP), (0, fP.M)((() => {
+       lP.setHost(wP)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L4-L6)

```diff
-   36823: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => fx
+   39979: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       isMoreOptionsInFooter: () => MP,
+       isOnboardingShort: () => UP,
+       showOnboardingPopup: () => tP
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L12` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L10-L31) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L8-L12)

```diff
-     var Zx = gx(5864),
-       Px = gx(1429),
-       Ux = gx(4719),
-       bx = gx(1770),
-       Fx = gx(1526);
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(1523),
+       lP = RP(1658),
+       wP = RP(2691),
+       IP = RP(1784),
+       gP = RP(1219),
+       jP = RP(5875),
+       vP = RP(1918),
+       yP = RP(457),
+       zP = RP(1909),
+       pP = RP(2951),
+       xP = RP(1364),
+       LP = RP(37227),
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L16-L17` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L35-L36) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L16-L17)

```diff
-         text: px,
-         shareLabel: gx
+         open: JP,
+         onToggle: RP
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L21-L40` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L40-L50) · [Before (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L21-L40)

```diff
-       } = (0, Px.D)(), [zx, kx] = (0, Ux.f)(), sx = void 0 !== gx && (0, Ux.d)();
-       return (0, Fx.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, Fx.jsx)("div", {
-           className: "CopyTextRowText",
-           children: px
-         }), (0, Fx.jsx)(bx.g, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             sx ? (0, Ux.e)(px, {
-               useShareSheet: !0,
-               onOutcome: xx => {
-                 "copied" === xx && kx()
-               }
-             }) : ((0, Zx.c)(px).catch((xx => {
-               console.error("Failed to copy text:", xx)
- ... (4 more removed lines; see GitHub link above)
+       } = (0, SP.A)();
+       return (0, TP.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": JP,
+         "aria-controls": JP ? hP : void 0,
+         onClick: () => {
+           JP || (0, jP.i)("more"), RP()
+         },
+         children: [AP("homePage:onboardingMoreOptions"), (0, TP.jsx)(DP.b, {
+           name: JP ? "caret-up" : "caret-down"
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L44-L270` → after: `L54-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L54-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L54-L68) · [Before (L44-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L44-L270)

```diff
-   },
-   37123: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       DevPhoneTestOverlay: () => mx
-     });
-     var Zx = gx(74),
-       Px = (xx => (xx[xx.Border = -1] = "Border", xx[xx.Data = 0] = "Data", xx[xx.Function = 1] = "Function", xx[xx.Position = 2] = "Position", xx[xx.Timing = 3] = "Timing", xx[xx.Alignment = 4] = "Alignment", xx))(Px || {});
-     const Ux = [1, 0],
-       bx = [2, 3],
-       Fx = [3, 2],
-       fx = {
-         L: [0, 1],
-         M: Ux,
-         Q: bx,
-         H: Fx
-       },
- ... (211 more removed lines; see GitHub link above)
+     const YP = Object.entries(vP.c).filter((PP => {
+       let [, JP] = PP;
+       return "default" === JP.cosmeticPack
+     }));
+ 
+     function iP(PP) {
+       return zP.e.default.colourGroups[PP].colours.map(((PP, JP) => {
+         let {
+           rbg: RP,
+           order: AP
+         } = PP;
+         return {
+           rbg: RP,
+           order: AP,
+           index: JP
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L272-L283` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L70) · [Before (L272-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L272-L283)

```diff
-       }
-       finderPenaltyCountPatterns(xx) {
-         const px = xx[1],
-           gx = px > 0 && xx[2] === px && xx[3] === 3 * px && xx[4] === px && xx[5] === px;
-         return (gx && xx[0] >= 4 * px && xx[6] >= px ? 1 : 0) + (gx && xx[6] >= 4 * px && xx[0] >= px ? 1 : 0)
-       }
-       finderPenaltyTerminateAndCount(xx, px, gx) {
-         return xx && (this.finderPenaltyAddHistory(px, gx), px = 0), px += this.size, this.finderPenaltyAddHistory(px, gx), this.finderPenaltyCountPatterns(gx)
-       }
-       finderPenaltyAddHistory(xx, px) {
-         0 === px[0] && (xx += this.size), px.pop(), px.unshift(xx)
-       }
+       })).sort(((PP, JP) => PP.order - JP.order))
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L286-L288` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L75-L79) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L286-L288)

```diff
-     function cx(xx, px, gx) {
-       if (px < 0 || px > 31 || xx >>> px !== 0) throw new RangeError("Value out of range");
-       for (let Zx = px - 1; Zx >= 0; Zx--) gx.push(xx >>> Zx & 1)
+     function OP(PP, JP) {
+       var RP;
+       if (void 0 === JP || "default" !== (null === (RP = (0, pP.j)(PP, JP)) || void 0 === RP ? void 0 : RP.cosmeticPack)) return null;
+       const AP = (0, pP.g)(JP);
+       return AP && [AP[0], Number(AP[1])]
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L291-L292` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L82-L83) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L291-L292)

```diff
-     function vx(xx, px) {
-       return 0 !== (xx >>> px & 1)
+     function rP(PP, JP, RP) {
+       return `${PP}_${JP}_${RP}`
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L294-L301` → after: `L85-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L85-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L85-L129) · [Before (L294-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L294-L301)

```diff
-     class dx {
-       constructor(xx, px, gx) {
-         if (this.mode = xx, this.numChars = px, this.bitData = gx, px < 0) throw new RangeError("Invalid argument");
-         this.bitData = gx.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function XP(PP) {
+       let {
+         label: JP,
+         colours: RP,
+         picked: AP,
+         onPick: fP
+       } = PP;
+       const {
+         t: GP
+       } = (0, SP.A)();
+       return (0, TP.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, TP.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: JP
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L307-L308` → after: `L132-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L132-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L132-L272) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L307-L308)

```diff
-     function nx(xx, px) {
-       return xx[Math.floor((px + 7) / 17) + 1]
+     function oP(PP) {
+       let {
+         moreOptions: JP,
+         onToggleMoreOptions: RP,
+         moreOptionsBelowPresets: fP
+       } = PP;
+       const {
+         t: GP
+       } = (0, SP.A)(), {
+         userContext: lP,
+         isUserContextUpdating: wP
+       } = (0, nP.e)(), [, IP] = (0, AP.useReducer)((PP => PP + 1), 0), gP = (0, AP.useRef)({}), vP = (0, AP.useRef)(null), zP = (0, AP.useRef)({}), pP = (0, ZP.d)(), DP = {
+         ...lP.getPlayerCosmetics(),
+         ...vP.current
+       }, iP = (0, AP.useRef)(null);
+       (0, AP.useEffect)((() => {
+ ... (125 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L312-L314` → after: `L279-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L279-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L279-L296) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L312-L314)

```diff
-       const px = [];
-       for (const gx of xx) cx(gx, 8, px);
-       return new dx(hx, xx.length, px)
+       let {
+         disabled: JP,
+         loading: RP,
+         onPress: AP,
+         withIcon: fP
+       } = PP;
+       const {
+         t: sP
+       } = (0, SP.A)();
+       return (0, TP.jsxs)(IP.c, {
+         className: "OnboardingSignInButton",
+         disabled: JP,
+         loading: RP,
+         onClick: AP,
+         children: [fP && (0, TP.jsx)(DP.b, {
+           name: "user"
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L318-L324` → after: `L300-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L300-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L300-L320) · [Before (L318-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L318-L324)

```diff
-       if (!Cx(xx)) throw new RangeError("String contains non-numeric characters");
-       const px = [];
-       for (let gx = 0; gx < xx.length;) {
-         const Zx = Math.min(xx.length - gx, 3);
-         cx(Number.parseInt(xx.substring(gx, gx + Zx), 10), 3 * Zx + 1, px), gx += Zx
-       }
-       return new dx(Yx, xx.length, px)
+       const {
+         t: JP
+       } = (0, SP.A)();
+       return (0, TP.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, TP.jsx)(DP.b, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, TP.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, TP.jsx)("span", {
+             children: JP("appPrompts:signInTitle")
+           }), (0, TP.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: JP("appPrompts:optional")
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L328-L333` → after: `L329-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L329-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L329-L484) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L328-L333)

```diff
-       if (!Hx(xx)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const px = [];
-       let gx;
-       for (gx = 0; gx + 2 <= xx.length; gx += 2) {
-         let Zx = 45 * sx.indexOf(xx.charAt(gx));
-         Zx += sx.indexOf(xx.charAt(gx + 1)), cx(Zx, 11, px)
+       const {
+         t: JP
+       } = (0, SP.A)(), {
+         userContext: RP,
+         isUserContextUpdating: fP
+       } = (0, nP.e)(), sP = fP ? null : RP.getPlayerName(), GP = (0, AP.useRef)(null), [lP, wP] = (0, AP.useState)((() => null === sP ? (0, eP.g)() : null)), [gP, vP] = (0, AP.useState)(null), [yP, zP] = (0, AP.useState)(!1), [pP, xP] = (0, AP.useState)(!1), LP = (0, AP.useRef)(" … [truncated]
+         GP.current && (GP.current.value = PP), wP(PP)
+       }, OP = (0, AP.useRef)(!1);
+       (0, AP.useEffect)((() => {
+         var PP, JP;
+         !pP && OP.current && (OP.current = !1, null === (PP = GP.current) || void 0 === PP || PP.focus(), null === (JP = GP.current) || void 0 === JP || JP.select())
+       }), [pP]);
+       const rP = (0, AP.useRef)(null);
+       (0, AP.useEffect)((() => {
+         var PP;
+         null !== gP && (null === (PP = rP.current) || void 0 === PP || PP.scrollIntoView({
+ ... (140 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L339` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L489) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L339)

```diff
-       return zx.test(xx)
+       return PP < 500
```

#### 15. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L343` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L493) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L343)

```diff
-       return kx.test(xx)
+       return PP < 320
```

#### 16. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L346-L353` → after: `L496-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L496-L522) · [Before (L346-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L346-L353)

```diff
-     function Bx(xx, px) {
-       let gx = 0;
-       for (const Zx of xx) {
-         const xx = nx(Zx.mode, px);
-         if (Zx.numChars >= 1 << xx) return Number.POSITIVE_INFINITY;
-         gx += 4 + xx + Zx.bitData.length
-       }
-       return gx
+     function tP() {
+       const PP = {
+           finished: !1,
+           signIn: !1
+         },
+         JP = {
+           press: null
+         };
+       return lP.NotificationProvider.showCustomPopup({
+         body: RP => (0, TP.jsx)(bP, {
+           onFinish: JP => {
+             PP.finished || ((0, jP.g)(), JP && (0, jP.t)(), PP.finished = !0, PP.signIn = JP, RP())
+           },
+           doneRef: JP
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L357-L360` → after: `L526-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L526-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L526-L633) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L357-L360)

```diff
-       xx = encodeURI(xx);
-       const px = [];
-       for (let gx = 0; gx < xx.length; gx++) "%" !== xx.charAt(gx) ? px.push(xx.charCodeAt(gx)) : (px.push(Number.parseInt(xx.substring(gx + 1, gx + 3), 16)), gx += 2);
-       return px
+       let {
+         onFinish: JP,
+         doneRef: RP
+       } = PP;
+       const {
+         t: fP
+       } = (0, SP.A)(), [lP, wP] = (0, AP.useState)(!1), vP = (0, AP.useRef)(!1), yP = CP((() => {
+         JP(vP.current)
+       })), zP = PP => {
+         vP.current = PP, wP(PP), yP.submit()
+       };
+       (0, AP.useEffect)((() => {
+         !yP.busy && lP && wP(!1)
+       }), [yP.busy, lP]);
+       const pP = yP.busy ? lP ? "signIn" : "done" : null,
+         xP = PP => ({
+ ... (92 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L362-L368` → after: `L635-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L635-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L635-L644) · [Before (L362-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L362-L368)

```diff
- 
-     function Xx(xx) {
-       if (xx < ax || xx > wx) throw new RangeError("Version number out of range");
-       let px = (16 * xx + 128) * xx + 64;
-       if (xx >= 2) {
-         const gx = Math.floor(xx / 7) + 2;
-         px -= (25 * gx - 10) * gx - 55, xx >= 7 && (px -= 36)
+   },
+   37227: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(2404),
+       fP = RP(1843);
+     const sP = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 19. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L370-L371` → after: `L646-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L646-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L646-L672) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L370-L371)

```diff
-       return px
-     }
+       save(PP, JP) {
+         PP !== this.userContext && this.sendHeld(), this.userContext = PP;
+         for (const [AP, fP] of JP) this.pending.set(AP, fP);
+         if (null !== this.timer) return;
+         const RP = this.lastSentAt + 1100 - Date.now();
+         RP <= 0 ? this.send(PP) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), RP), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(PP) {
+         const JP = Array.from(this.pending, (PP => {
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L374` → after: `L675-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L675-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L675-L681) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L374)

```diff
-       return Math.floor(Xx(xx) / 8) - Nx[px[0]][xx] * lx[px[0]][xx]
+       for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
+       if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
+       else
+         for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
+           YA: RP,
+           iA: fP
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L377-L383` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L703-L704) · [Before (L377-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L377-L383)

```diff
-     function Dx(xx, px) {
-       const gx = px.map((xx => 0));
-       for (const Zx of xx) {
-         const xx = Zx ^ gx.shift();
-         gx.push(0), px.forEach(((px, Zx) => gx[Zx] ^= Jx(px, xx)))
-       }
-       return gx
+     function wP(PP) {
+       return lP[PP]
```

#### 22. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L386-L390` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L707-L708) · [Before (L386-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L386-L390)

```diff
-     function Jx(xx, px) {
-       if (xx >>> 8 !== 0 || px >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let gx = 0;
-       for (let Zx = 7; Zx >= 0; Zx--) gx = gx << 1 ^ 285 * (gx >>> 7), gx ^= (px >>> Zx & 1) * xx;
-       return gx
+     function IP(PP) {
+       return (0, GP.e)(PP) ? "outdated" : PP instanceof AP.d ? 429 === PP.httpCode ? "busy" : "server" : "offline"
```

#### 23. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L393-L464` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L711-L717) · [Before (L393-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L393-L464)

```diff
-     function Qx(xx, px) {
-       const {
-         ecc: gx = "L",
-         boostEcc: Zx = !1,
-         minVersion: zx = 1,
-         maxVersion: kx = 40,
-         maskPattern: sx = -1,
-         border: Nx = 1
-       } = px || {}, lx = "string" === typeof xx ? "" === (vx = xx) ? [] : Cx(vx) ? [Lx(vx)] : Hx(vx) ? [Tx(vx)] : [ox(ex(vx))] : Array.isArray(xx) ? [ox(xx)] : void 0;
-       var vx;
-       if (!lx) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof xx);
-       const dx = function(xx, px) {
-           let gx, Zx, Px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             zx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             kx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
- ... (56 more removed lines; see GitHub link above)
+     function gP(PP, JP, RP) {
+       return (0, SP.postJsonWithMetricsCookiesAndJsonResponse)(`${sP.clientSideServerUrls.indexUrl}${JP}`, RP, {
+         retries: 3
+       }, PP.getMetricsCookies()).catch((PP => (console.error("Bad response from the server when trying to change name:", JP, PP), {
+         outcome: "failed",
+         failure: IP(PP)
+       })))
```

#### 24. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L476-L499` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L720-L721) · [Before (L476-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L476-L499)

```diff
-     function ix() {
-       const [xx, px] = (0, Zx.useState)((() => (0, Gx.j)(window.location.hostname, (0, Mx.m)()) ? window.location.href : void 0));
-       return (0, Zx.useEffect)((() => {
-         if (void 0 !== xx) return;
-         let gx = !0;
-         return async function() {
-           if ((0, Kx.g)(Wx.b.localDomain)) return Wx.b.localDomain;
-           try {
-             const xx = await fetch(Kx.b, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: px
-               } = await xx.json();
-             return Array.isArray(px) && "string" === typeof px[0] ? px[0] : null
-           } catch (xx) {
- ... (8 more removed lines; see GitHub link above)
+     function jP(PP) {
+       return "outcome" in PP && "failed" === PP.outcome
```

#### 25. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L503-L526` → after: `L725-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L725-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L725-L734) · [Before (L503-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L503-L526)

```diff
-       let {
-         text: px
-       } = xx;
-       const {
-         data: gx,
-         size: Px
-       } = (0, Zx.useMemo)((() => Qx(px, {
-         ecc: "M",
-         border: 4
-       })), [px]), Ux = gx.flatMap(((xx, px) => xx.map(((xx, gx) => xx ? `M${gx} ${px}h1v1h-1z` : "")))).join("");
-       return (0, Sx.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${Px} ${Px}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": px,
- ... (8 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", PP), {
+         outcome: "refused",
+         message: PP
+       }
+     }
+     async function yP(PP) {
+       const JP = await gP(PP, "/index/name/random", {});
+       return jP(JP) ? JP : "err" in JP ? vP(JP.err) : (PP.setPlayerName(JP.name), {
+         outcome: "changed",
+         name: JP.name
```

#### 26. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L529-L571` → after: `L737-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L737-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/243.js#L737-L745) · [Before (L529-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/243.js#L529-L571)

```diff
- 
-     function mx(xx) {
-       let {
-         onDismiss: px
-       } = xx;
-       const gx = ix(),
-         Px = (0, Zx.useRef)({
-           run: 0,
-           at: -1 / 0
-         });
-       (0, Ox.f)("skipped"), (0, Zx.useEffect)((() => ((0, Vx.u)(ux, {
-         overridesPause: !0
-       }), () => {
-         (0, Vx.q)(ux)
-       })), []);
-       return (0, Sx.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+     async function zP(PP, JP) {
+       const RP = await gP(PP, "/index/name/update", {
+         name: JP
+       });
+       return jP(RP) ? RP : "err" in RP ? vP(RP.err) : RP.nameExists ? {
+         outcome: "taken"
+       } : (PP.setPlayerName(JP), {
+         outcome: "changed",
+         name: JP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   36846: (xx, px, gx) => {
+   36971: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L6-L16)

```diff
-       b: () => pp,
-       c: () => np,
-       g: () => Kp,
-       i: () => Qp,
-       k: () => tp,
-       o: () => vp,
-       p: () => qp,
-       s: () => hp,
-       t: () => Lp,
-       u: () => Wp,
-       v: () => op
+       b: () => lP
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L18-L54` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L8-L12) · [Before (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L18-L54)

```diff
-     var Zx = gx(959),
-       Px = gx(24),
-       Ux = gx(110),
-       bx = gx(1980),
-       Fx = gx(5990),
-       fx = gx(5004),
-       zx = gx(5008),
-       kx = gx(5098),
-       sx = gx(5091),
-       ax = gx(47);
-     const {
-       windows: wx,
-       target: Nx,
-       stepDown: lx,
-       stepUp: Ix,
-       noGain: cx,
- ... (21 more removed lines; see GitHub link above)
+     var AP = RP(5934),
+       fP = RP(1442),
+       sP = RP(4801),
+       SP = RP(1784),
+       GP = RP(1536);
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L56-L61` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L14-L17) · [Before (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L56-L61)

```diff
-     function Lx(xx, px, gx) {
-       const {
-         fast: Zx,
-         masked: Px,
-         longFrame: Ux,
-         paced: bx
+     function lP(PP) {
+       let {
+         text: JP,
+         shareLabel: RP
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L63` → after: `L19-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L19-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L19-L42) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L63)

```diff
-       return !Ux && (Zx && !bx || px) ? Px && !gx ? "hold" : "rise" : Px ? xx.dropping ? "break" : "hold" : (Ux ? Zx || px : Zx && !gx) ? "hold" : "break"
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
+             gP ? (0, sP.g)(JP, {
+               useShareSheet: !0,
+               onOutcome: PP => {
+                 "copied" === PP && IP()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L65-L72` → after: `L44-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L44-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L44-L76) · [Before (L65-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L65-L72)

```diff
-     const Tx = wx.windowMs,
-       Cx = wx.settleMs,
-       Hx = wx.graceMs,
-       Bx = wx.minIntervals,
-       ex = 1e3 * Bx / Tx,
-       Xx = Math.floor(1e4 / Tx),
-       yx = cx.backoffMs,
-       Dx = cx.maxMs;
+   },
+   37313: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       DevPhoneTestOverlay: () => tP
+     });
+     var AP = RP(71),
+       fP = (PP => (PP[PP.Border = -1] = "Border", PP[PP.Data = 0] = "Data", PP[PP.Function = 1] = "Function", PP[PP.Position = 2] = "Position", PP[PP.Timing = 3] = "Timing", PP[PP.Alignment = 4] = "Alignment", PP))(fP || {});
+     const sP = [1, 0],
+       SP = [2, 3],
+       GP = [3, 2],
+       lP = {
+         L: [0, 1],
+         M: sP,
+         Q: SP,
+         H: GP
+       },
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L74-L213` → after: `L78-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L78-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L78-L93) · [Before (L74-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L74-L213)

```diff
-       constructor(xx, px) {
-         let {
-           lowest: gx,
-           startStep: Zx = 0,
-           noGain: Px = null,
-           storesNoGain: Ux = !0,
-           upWait: bx = null,
-           probeShare: Fx = 0,
-           fpsCap: fx = null
-         } = px;
-         this.hooks = xx, this.step = void 0, this.lowest = void 0, this.phase = {
-           kind: "watch"
-         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
-         const zx = gx + 1;
-         this.downUntilMs = new Array(zx).fill(0), this.downBackoffMs = new Array(zx).fill(0), this.noGainFps = new Array(zx).fill(0), this.noGainFps[0] = null === this.noGain ? 0 : this.noGain.fps, this.keptFps = new Array(zx).fill(0), this.lenientUpFps = new Array(zx).fill(0), t … [truncated]
-       }
- ... (124 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP) {
+         if (this.version = PP, this.ecc = JP, PP < jP || PP > vP) throw new RangeError("Version value out of range");
+         if (AP < -1 || AP > 7) throw new RangeError("Mask value out of range");
+         this.size = 4 * PP + 17;
+         const fP = Array.from({
+           length: this.size
+         }).fill(!1);
+         for (let SP = 0; SP < this.size; SP++) this.modules.push(fP.slice()), this.types.push(fP.map((() => 0)));
+         this.drawFunctionPatterns();
+         const sP = this.addEccAndInterleave(RP);
+         if (this.drawCodewords(sP), -1 === AP) {
+           let PP = 1e9;
+           for (let JP = 0; JP < 8; JP++) {
+             this.applyMask(JP), this.drawFormatBits(JP);
+             const RP = this.getPenaltyScore();
+             RP < PP && (AP = JP, PP = RP), this.applyMask(JP)
```

#### 8. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L216-L237` → after: `L96-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L96-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L96-L135) · [Before (L216-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L216-L237)

```diff
-       }
-       watch(xx, px, gx, Zx, Px, Ux) {
-         const bx = this.climbed;
-         null !== bx && !Zx && !Px && ++bx.heldWindows >= Ix.heldWindows && (this.climbed = null, this.record(Ux, xx, "vk"), this.hooks.vk(this.step)), Zx ? (this.dropRun += px, this.dropRunFpsSum += xx * px, this.dropRunMasked ||= Px, Px || (this.dropRunClean += px, this.dropRunC … [truncated]
-         const Fx = null !== this.climbed ? Ix : lx;
-         if (this.dropRun >= (this.dropRunMasked ? Fx.maskedWindows : Fx.dropWindows)) {
-           const px = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
-             gx = this.dropRunClean >= lx.dropWindows && px < this.noGainFps[this.step] * cx.heavierShare;
-           this.resetDropRun();
-           const Zx = this.climbed;
-           return void(null !== Zx ? (this.failUp(this.step, Zx.from, xx, Ux), this.climbed = Zx.below) : this.step < this.lowest && (gx || this.waitOver(Ux)) && (this.climbing = !1, this.phase = {
-             kind: "down",
-             from: this.step,
-             fromFps: px,
-             early: !this.waitOver(Ux),
-             judged: 0,
- ... (6 more removed lines; see GitHub link above)
+         this.mask = AP, this.applyMask(AP), this.drawFormatBits(AP)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(PP, JP) {
+         return PP >= 0 && PP < this.size && JP >= 0 && JP < this.size && this.modules[JP][PP]
+       }
+       drawFunctionPatterns() {
+         for (let RP = 0; RP < this.size; RP++) this.setFunctionModule(6, RP, RP % 2 === 0, fP.Timing), this.setFunctionModule(RP, 6, RP % 2 === 0, fP.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const PP = this.getAlignmentPatternPositions(),
+           JP = PP.length;
+         for (let RP = 0; RP < JP; RP++)
+           for (let AP = 0; AP < JP; AP++) 0 === RP && 0 === AP || 0 === RP && AP === JP - 1 || RP === JP - 1 && 0 === AP || this.drawAlignmentPattern(PP[RP], PP[AP]);
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L258-L300` → after: `L138-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L138-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L138-L145) · [Before (L258-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L258-L300)

```diff
-       probeBarMet(xx, px) {
-         return 0 === this.probeShare || 0 === px || xx >= Math.min(px, this.lastTargetFps) * this.probeShare
-       }
-       baseMedian() {
-         const xx = Array.from(this.baseFps.subarray(0, this.baseCount)).sort(((xx, px) => xx - px)),
-           px = xx.length >> 1;
-         return 0 === xx.length ? 0 : xx.length % 2 === 1 ? xx[px] : (xx[px - 1] + xx[px]) / 2
-       }
-       waitOver(xx) {
-         return !(0 === this.step && null !== this.noGain && xx < this.noGain.untilMs) && xx >= this.downUntilMs[this.step]
-       }
-       keptAfterDip(xx) {
-         return this.keptFps[xx] > 0
-       }
-       keepDown(xx, px, gx, Zx, Px) {
-         this.watchAt(this.step), this.keptFps[this.step] = Zx;
- ... (27 more removed lines; see GitHub link above)
+       drawFinderPattern(PP, JP) {
+         for (let RP = -4; RP <= 4; RP++)
+           for (let AP = -4; AP <= 4; AP++) {
+             const sP = Math.max(Math.abs(AP), Math.abs(RP)),
+               SP = PP + AP,
+               GP = JP + RP;
+             SP >= 0 && SP < this.size && GP >= 0 && GP < this.size && this.setFunctionModule(SP, GP, 2 !== sP && 4 !== sP, fP.Position)
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L302-L303` → after: `L147-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L147-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L147-L200) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L302-L303)

```diff
-       failUp(xx, px, gx, Zx) {
-         this.failTrial(xx, Zx), this.watchAt(px), this.setStep(px, gx, Zx, "up_failed")
+       drawAlignmentPattern(PP, JP) {
+         for (let RP = -2; RP <= 2; RP++)
+           for (let AP = -2; AP <= 2; AP++) this.setFunctionModule(PP + AP, JP + RP, 1 !== Math.max(Math.abs(AP), Math.abs(RP)), fP.Alignment)
+       }
+       setFunctionModule(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.Function;
+         this.modules[JP][PP] = RP, this.types[JP][PP] = AP
+       }
+       addEccAndInterleave(PP) {
+         const JP = this.version,
+           RP = this.ecc;
+         if (PP.length !== XP(JP, RP)) throw new RangeError("Invalid argument");
+         const AP = zP[RP[0]][JP],
+           fP = yP[RP[0]][JP],
+           sP = Math.floor(rP(JP) / 8),
+           SP = AP - sP % AP,
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L305-L308` → after: `L202-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L202-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L202-L235) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L305-L308)

```diff
-       failTrial(xx, px) {
-         this.climbing = !1, this.lenientUpFps[xx] = 0;
-         const gx = Ix.failWaitsMs;
-         this.upUntilMs[xx] = px + gx[Math.min(++this.upFailures[xx], gx.length) - 1], this.hooks.upFailed(xx)
+       applyMask(PP) {
+         if (PP < 0 || PP > 7) throw new RangeError("Mask value out of range");
+         for (let JP = 0; JP < this.size; JP++)
+           for (let RP = 0; RP < this.size; RP++) {
+             let AP;
+             switch (PP) {
+               case 0:
+                 AP = (RP + JP) % 2 === 0;
+                 break;
+               case 1:
+                 AP = JP % 2 === 0;
+                 break;
+               case 2:
+                 AP = RP % 3 === 0;
+                 break;
+               case 3:
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L310-L313` → after: `L237-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L237-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L237-L271) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L310-L313)

```diff
-       watchAt(xx) {
-         this.phase = {
-           kind: "watch"
-         }, this.climbed = xx === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
+       getPenaltyScore() {
+         let PP = 0;
+         for (let AP = 0; AP < this.size; AP++) {
+           let JP = !1,
+             RP = 0;
+           const fP = [0, 0, 0, 0, 0, 0, 0];
+           for (let sP = 0; sP < this.size; sP++) this.modules[AP][sP] === JP ? (RP++, 5 === RP ? PP += 3 : RP > 5 && PP++) : (this.finderPenaltyAddHistory(RP, fP), JP || (PP += 40 * this.finderPenaltyCountPatterns(fP)), JP = this.modules[AP][sP], RP = 1);
+           PP += 40 * this.finderPenaltyTerminateAndCount(JP, RP, fP)
+         }
+         for (let AP = 0; AP < this.size; AP++) {
+           let JP = !1,
+             RP = 0;
+           const fP = [0, 0, 0, 0, 0, 0, 0];
+           for (let sP = 0; sP < this.size; sP++) this.modules[sP][AP] === JP ? (RP++, 5 === RP ? PP += 3 : RP > 5 && PP++) : (this.finderPenaltyAddHistory(RP, fP), JP || (PP += 40 * this.finderPenaltyCountPatterns(fP)), JP = this.modules[sP][AP], RP = 1);
+           PP += 40 * this.finderPenaltyTerminateAndCount(JP, RP, fP)
+         }
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L315-L316` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L273-L276) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L315-L316)

```diff
-       resetDropRun() {
-         this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
+       finderPenaltyCountPatterns(PP) {
+         const JP = PP[1],
+           RP = JP > 0 && PP[2] === JP && PP[3] === 3 * JP && PP[4] === JP && PP[5] === JP;
+         return (RP && PP[0] >= 4 * JP && PP[6] >= JP ? 1 : 0) + (RP && PP[6] >= 4 * JP && PP[0] >= JP ? 1 : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L318-L320` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L278-L279) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L318-L320)

```diff
-       setStep(xx, px, gx, Zx) {
-         const Px = xx !== this.step;
-         Px && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = xx, this.record(gx, px, Zx), Px && (this.slowStartMs = -1, this.resized(gx), this.hooks.changed(xx))
+       finderPenaltyTerminateAndCount(PP, JP, RP) {
+         return PP && (this.finderPenaltyAddHistory(JP, RP), JP = 0), JP += this.size, this.finderPenaltyAddHistory(JP, RP), this.finderPenaltyCountPatterns(RP)
```

#### 15. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L322-L329` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L281-L282) · [Before (L322-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L322-L329)

```diff
-       record(xx, px, gx) {
-         64 === this.log.length && this.log.shift(), this.log.push({
-           atMs: xx,
-           step: this.step,
-           fps: Math.round(10 * px) / 10,
-           targetFps: Math.round(10 * this.lastTargetFps) / 10,
-           why: gx
-         })
+       finderPenaltyAddHistory(PP, JP) {
+         0 === JP[0] && (PP += this.size), JP.pop(), JP.unshift(PP)
```

#### 16. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L341-L342` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L286-L288) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L341-L342)

```diff
-     function Sx() {
-       return (0, fx.J)(Px.e.get("clientEscMenuOptions").pixelScale) * (0, fx.C)()
+     function xP(PP, JP, RP) {
+       if (JP < 0 || JP > 31 || PP >>> JP !== 0) throw new RangeError("Value out of range");
+       for (let AP = JP - 1; AP >= 0; AP--) RP.push(PP >>> AP & 1)
```

#### 17. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L345-L351` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L291-L292) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L345-L351)

```diff
-     function ux() {
-       const xx = Sx(),
-         px = (0, fx.o)(xx);
-       return (0, sx.b)() ? function(xx, px) {
-         const gx = zp(xx, px) + 1;
-         return xx.slice(gx < xx.length ? gx : 0)
-       }(px, xx) : null === (0, sx.d)() ? px : px.slice(zp(px, xx))
+     function LP(PP, JP) {
+       return 0 !== (PP >>> JP & 1)
```

#### 18. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L353-L373` → after: `L294-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L294-L300) · [Before (L353-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L353-L373)

```diff
-     let ix = null;
- 
-     function rx() {
-       if (null === ix) {
-         const xx = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: px,
-             weakKeepShare: gx
-           } = zx.e.probe;
-         if (null === xx) ix = {
-           share: (0, kx.c)() ? gx : 0,
-           byUrl: !1
-         };
-         else {
-           const Zx = Number(xx),
-             Px = 1 === Zx ? (0, Kx.g)() ? gx : px : Zx > .5 && Zx < 1 ? Zx : 0;
- ... (5 more removed lines; see GitHub link above)
+     class HP {
+       constructor(PP, JP, RP) {
+         if (this.mode = PP, this.numChars = JP, this.bitData = RP, JP < 0) throw new RangeError("Invalid argument");
+         this.bitData = RP.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 19. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L382-L383` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L307-L308) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L382-L383)

```diff
-     function Ex() {
-       return rx().byUrl ? Vx : Ox
+     function TP(PP, JP) {
+       return PP[Math.floor((JP + 7) / 17) + 1]
```

#### 20. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L386-L388` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L311-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L311-L314) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L386-L388)

```diff
-     function jx() {
-       const xx = ax.e.getItem(Ex());
-       return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
+     function hP(PP) {
+       const JP = [];
+       for (const RP of PP) xP(RP, 8, JP);
+       return new HP(DP, PP.length, JP)
```

#### 21. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L392-L395` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L318-L322) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L392-L395)

```diff
-       return {
-         untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
-         backoffMs: xx.backoffMs,
-         fps: xx.fps
+       if (!iP(PP)) throw new RangeError("String contains non-numeric characters");
+       const JP = [];
+       for (let RP = 0; RP < PP.length;) {
+         const AP = Math.min(PP.length - RP, 3);
+         xP(Number.parseInt(PP.substring(RP, RP + AP), 10), 3 * AP + 1, JP), RP += AP
```

#### 22. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L400-L403` → after: `L328-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L328-L333) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L400-L403)

```diff
-       return void 0 === xx || "number" !== typeof xx.fps ? null : {
-         untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
-         backoffMs: xx.backoffMs,
-         fps: xx.fps
+       if (!WP(PP)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const JP = [];
+       let RP;
+       for (RP = 0; RP + 2 <= PP.length; RP += 2) {
+         let AP = 45 * gP.indexOf(PP.charAt(RP));
+         AP += gP.indexOf(PP.charAt(RP + 1)), xP(AP, 11, JP)
```

#### 23. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L408-L413` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L338-L339) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L408-L413)

```diff
-     function pp() {
-       if (null === xp) {
-         const xx = new URLSearchParams(window.location.search).get("msaa");
-         xp = Px.e.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, Fx.d)("antiAliasing") && (0, Kx.g)())
-       }
-       return xp
+     function iP(PP) {
+       return wP.test(PP)
```

#### 24. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L417-L418` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L343) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L417-L418)

```diff
-       const px = "number" === typeof xx ? Date.now() - xx : -1;
-       return px >= 0 && px < Mx
+       return IP.test(PP)
```

#### 25. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L422-L423` → after: `L346-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L346-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L346-L353) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L422-L423)

```diff
-     function Pp() {
-       return Zp ??= (0, Ux.getDeviceDefaultPixelScale)(), Up(Zp)
+     function mP(PP, JP) {
+       let RP = 0;
+       for (const AP of PP) {
+         const PP = TP(AP.mode, JP);
+         if (AP.numChars >= 1 << PP) return Number.POSITIVE_INFINITY;
+         RP += 4 + PP + AP.bitData.length
+       }
+       return RP
```

#### 26. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L427-L428` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L357-L360) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L427-L428)

```diff
-       const px = Px.e.get("clientEscMenuOptions");
-       return px.pixelSmoothing && !(0, Fx.d)("pixelScale") && px.pixelScale === xx
+       PP = encodeURI(PP);
+       const JP = [];
+       for (let RP = 0; RP < PP.length; RP++) "%" !== PP.charAt(RP) ? JP.push(PP.charCodeAt(RP)) : (JP.push(Number.parseInt(PP.substring(RP + 1, RP + 3), 16)), RP += 2);
+       return JP
```

#### 27. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L433-L445` → after: `L363-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L363-L368) · [Before (L433-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L433-L445)

```diff
-     function fp() {
-       if (null === bp || Fp !== Sx()) {
-         var xx;
-         Fp = Sx();
-         const px = Number(null !== (xx = new URLSearchParams(window.location.search).get(Gx)) && void 0 !== xx ? xx : ""),
-           gx = ux();
-         if (px > 0 && px <= 1) bp = (0, fx.x)(gx, gx[0] / px);
-         else {
-           const xx = jx(),
-             px = zp(gx, Sx()),
-             Zx = !(0, Kx.p)() && gp(null === xx || void 0 === xx ? void 0 : xx.heldAt) && (null === xx || void 0 === xx ? void 0 : xx.heldTarget) === Sx() ? null === xx || void 0 === xx ? void 0 : xx.heldN : void 0;
-           bp = "number" === typeof Zx ? Math.min(px, (0, fx.x)(gx, Zx)) : px
-         }
+     function rP(PP) {
+       if (PP < jP || PP > vP) throw new RangeError("Version number out of range");
+       let JP = (16 * PP + 128) * PP + 64;
+       if (PP >= 2) {
+         const RP = Math.floor(PP / 7) + 2;
+         JP -= (25 * RP - 10) * RP - 55, PP >= 7 && (JP -= 36)
```

#### 28. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L451-L456` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L374) · [Before (L451-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L451-L456)

```diff
-       return (0, fx.x)(xx, (0, fx.A)(px))
-     }
- 
-     function kp(xx, px, gx) {
-       const Zx = xx.length - 1;
-       return !(0, Ux.isMobile)() || mx() > 0 && ((0, Kx.g)() || (0, kx.c)()) ? Zx : Math.min(Zx, Math.max(gx, zp(xx, px) + zx.e.pixels.mobileRungsBelowStart))
+       return Math.floor(rP(PP) / 8) - yP[JP[0]][PP] * zP[JP[0]][PP]
```

#### 29. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L460-L514` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L378-L381) · [Before (L460-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L460-L514)

```diff
-       var gx;
-       const Zx = px.indexOf(null !== (gx = xx.failedUpN) && void 0 !== gx ? gx : -1);
-       return Zx >= 0 && gp(xx.failedUpAt) ? {
-         step: Zx,
-         untilMs: performance.now() + zx.e.stepUp.failWaitsMs[0]
-       } : null
-     }
-     let ap = null,
-       wp = !1,
-       Np = "";
-     const lp = new Set;
- 
-     function Ip() {
-       for (const xx of lp) xx()
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+       const RP = JP.map((PP => 0));
+       for (const AP of PP) {
+         const PP = AP ^ RP.shift();
+         RP.push(0), JP.forEach(((JP, AP) => RP[AP] ^= NP(JP, PP)))
```

#### 30. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L518-L531` → after: `L386-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L386-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L386-L390) · [Before (L518-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L518-L531)

```diff
-     function Lp(xx, px, gx) {
-       var Px;
-       if (null !== ap || wp || (0, Kx.p)()) return;
-       const Ux = (0, Qx.c)(xx, px, gx);
-       null !== Ux && ((0, Kx.s)(Ux.vendor), "" !== Ux.renderer && (0, Zx.C)(Ux.vendor, Ux.renderer)), Np = `${xx}:${(null===Ux||void 0===Ux?void 0:Ux.renderer)||(null===Ux||void 0===Ux?void 0:Ux.vendor)||""}`, (null === (Px = jx()) || void 0 === Px ? void 0 : Px.gpu) !== Np && (a … [truncated]
-         gpu: Np
-       }), bp = null), Hp(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var xx;
-           null === (xx = ap) || void 0 === xx || xx.hidden()
-         } catch (px) {
-           Wp(), console.error("The quality steps stopped", px)
-         }
-       }))
+     function NP(PP, JP) {
+       if (PP >>> 8 !== 0 || JP >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let RP = 0;
+       for (let AP = 7; AP >= 0; AP--) RP = RP << 1 ^ 285 * (RP >>> 7), RP ^= (JP >>> AP & 1) * PP;
+       return RP
```

#### 31. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L536` → after: `L393-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L393-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L393-L401) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L536)

```diff
-     function Hp() {
+     function cP(PP, JP) {
+       const {
+         ecc: RP = "L",
+         boostEcc: AP = !1,
+         minVersion: wP = 1,
+         maxVersion: IP = 40,
+         maskPattern: gP = -1,
+         border: yP = 1
+       } = JP || {}, zP = "string" === typeof PP ? "" === (LP = PP) ? [] : iP(LP) ? [aP(LP)] : WP(LP) ? [YP(LP)] : [hP(OP(LP))] : Array.isArray(PP) ? [hP(PP)] : void 0;
```

#### 32. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L538-L570` → after: `L403-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L403-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L403-L417) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L538-L570)

```diff
-       const px = null !== (xx = jx()) && void 0 !== xx ? xx : {
-           gpu: Np
-         },
-         gx = ux();
-       Tp = Sx();
-       const Zx = fp();
-       Cp = gx[0] === (0, fx.o)(Tp)[0] && null === (0, sx.d)(), ap = new Jx({
-           changed: Ip,
-           gs: () => {
-             ep({
-               heldN: void 0
-             })
-           },
-           vk: xx => {
-             var px;
-             const gx = ux()[xx],
- ... (17 more removed lines; see GitHub link above)
+       if (!zP) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof PP);
+       const HP = function(PP, JP) {
+           let RP, AP, fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             lP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             wP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             IP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(jP <= fP && fP <= lP && lP <= vP) || wP < -1 || wP > 7) throw new RangeError("Invalid value");
+           for (RP = fP;; RP++) {
+             const fP = 8 * XP(RP, JP),
+               sP = mP(PP, RP);
+             if (sP <= fP) {
+               AP = sP;
+               break
+             }
+             if (RP >= lP) throw new RangeError("Data too long")
```

#### 33. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L572-L608` → after: `L419-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L419-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L419-L474) · [Before (L572-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L572-L608)

```diff
-         }, {
-           lowest: kp(gx, Tp, Zx),
-           startStep: Zx,
-           noGain: Cp ? Ax(px.noGain) : null,
-           storesNoGain: Cp,
-           upWait: sp(px, gx),
-           probeShare: mx(),
-           fpsCap: (0, sx.d)()
-         }),
-         function(xx) {
-           const px = {
-             get step() {
-               return xx.currentStep()
-             },
-             get n() {
-               var xx;
- ... (21 more removed lines; see GitHub link above)
+           for (const jP of [sP, SP, GP]) IP && AP <= 8 * XP(RP, jP) && (JP = jP);
+           const gP = [];
+           for (const sP of PP) {
+             xP(sP.mode[0], 4, gP), xP(sP.numChars, TP(sP.mode, RP), gP);
+             for (const PP of sP.getData()) gP.push(PP)
+           }
+           const yP = 8 * XP(RP, JP);
+           xP(0, Math.min(4, yP - gP.length), gP), xP(0, (8 - gP.length % 8) % 8, gP);
+           for (let sP = 236; gP.length < yP; sP ^= 253) xP(sP, 8, gP);
+           const zP = Array.from({
+             length: Math.ceil(gP.length / 8)
+           }, (() => 0));
+           return gP.forEach(((PP, JP) => zP[JP >>> 3] |= PP << 7 - (7 & JP))), new pP(RP, JP, zP, wP)
+         }(zP, lP[RP], wP, IP, gP, AP),
+         ZP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (40 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L611` → after: `L477-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L477-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L477-L499) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L611)

```diff
-       null !== ap && Sx() !== Tp && (bp = null, Hp())
+       const [PP, JP] = (0, AP.useState)((() => (0, BP.j)(window.location.hostname, (0, KP.n)()) ? window.location.href : void 0));
+       return (0, AP.useEffect)((() => {
+         if (void 0 !== PP) return;
+         let RP = !0;
+         return async function() {
+           if ((0, FP.g)(kP.b.localDomain)) return kP.b.localDomain;
+           try {
+             const PP = await fetch(FP.b, {
+                 cache: "no-store"
+               }),
+               {
+                 addresses: JP
+               } = await PP.json();
+             return Array.isArray(JP) && "string" === typeof JP[0] ? JP[0] : null
+           } catch (PP) {
+             return console.warn("The dev server gave no LAN address for the phone link", PP), null
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L615-L618` → after: `L503-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L503-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L503-L526) · [Before (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L615-L618)

```diff
-       ax.e.setItem(Ex(), {
-         ...jx(),
-         ...xx,
-         gpu: Np
+       let {
+         text: JP
+       } = PP;
+       const {
+         data: RP,
+         size: fP
+       } = (0, AP.useMemo)((() => cP(JP, {
+         ecc: "M",
+         border: 4
+       })), [JP]), sP = RP.flatMap(((PP, JP) => PP.map(((PP, RP) => PP ? `M${RP} ${JP}h1v1h-1z` : "")))).join("");
+       return (0, QP.jsxs)("svg", {
+         className: "DevPhoneTestQr",
+         viewBox: `0 0 ${fP} ${fP}`,
+         shapeRendering: "crispEdges",
+         role: "img",
+         "aria-label": JP,
+ ... (8 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L630-L682` → after: `L530-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L530-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/244.js#L530-L572) · [Before (L630-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/244.js#L630-L682)

```diff
-     function Kp(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       Bp(), null !== ap && (xx - Dp >= 1e3 && (Jp = Xp - yp > zx.e.sceneChange.meshesPerSecond, yp = Xp, Dp = xx), tx.d.isHeld() || Wx.d.isHeld() ? ap.paused(xx) : ap.frame(xx, px, gx && !document.hidden && Pp(), Jp || Zx > 0 || (0, bx.r)()))
-     }
- 
-     function Wp() {
-       if (!wp) {
-         wp = !0, null !== ap && (ap = null, Cp && ep({
-           noGain: void 0
-         }));
-         try {
-           Ip()
-         } catch (xx) {
-           console.error("The quality steps' resize to the player's n failed", xx)
-         }
-       }
- ... (37 more removed lines; see GitHub link above)
+     function tP(PP) {
+       let {
+         onDismiss: JP
+       } = PP;
+       const RP = MP(),
+         fP = (0, AP.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, eP.f)("skipped"), (0, AP.useEffect)((() => ((0, dP.q)(CP, {
+         overridesPause: !0
+       }), () => {
+         (0, dP.p)(CP)
+       })), []);
+       return (0, QP.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L29` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L4-L16) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L4-L29)

```diff
-   36951: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       MAX_BLOCK_ID: () => Zx,
-       armourReductionOf: () => Vx,
-       clipSizeOf: () => Ox,
-       creativeAltNames: () => bp,
-       creativeCategoryOf: () => Rx,
-       creativeItemCategories: () => Fx,
-       creativeItemCategoryIcons: () => fx,
-       creativeItemIds: () => jx,
-       descriptionOf: () => Kx,
-       displayNameOf: () => Qx,
-       dropsNothing: () => Sx,
-       enchantmentPerksOf: () => mx,
-       gunTypeOf: () => Gx,
-       harvestsNullLevelOf: () => ux,
- ... (10 more removed lines; see GitHub link above)
+   37009: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => JJ,
+       d: () => TJ,
+       g: () => FJ,
+       k: () => cJ,
+       m: () => qJ,
+       p: () => LJ,
+       r: () => nJ,
+       s: () => DJ,
+       t: () => aJ,
+       x: () => kJ,
+       z: () => hJ
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L31-L57` → after: `L18-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L18-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L18-L52) · [Before (L31-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L31-L57)

```diff
-     const Zx = 8646,
-       Px = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Ux = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       bx = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       Fx = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       fx = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (11 more removed lines; see GitHub link above)
+     var AP = RP(940),
+       fP = RP(16),
+       sP = RP(115),
+       SP = RP(1993),
+       GP = RP(6056),
+       lP = RP(5123),
+       wP = RP(5126),
+       IP = RP(5210),
+       gP = RP(5207),
+       jP = RP(36);
+     const {
+       windows: vP,
+       target: yP,
+       stepDown: zP,
+       stepUp: pP,
+       noGain: xP,
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L62-L67` → after: `L57-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L57-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L57-L329) · [Before (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L62-L67)

```diff
-       const Zx = ax(xx);
-       let Px = null,
-         Ux = [];
-       return xx => {
-         const bx = Zx(xx);
-         if (0 !== bx) return null === Px && (Px = px.split(kx.t), Ux = new Array(Px.length)), Ux[bx - 1] ??= gx(Px[bx - 1])
+       const {
+         fast: AP,
+         masked: fP,
+         longFrame: sP,
+         paced: SP
+       } = PP;
+       return !sP && (AP && !SP || JP) ? fP && !RP ? "hold" : "rise" : fP ? PP.dropping ? "break" : "hold" : (sP ? AP || JP : AP && !RP) ? "hold" : "break"
+     }
+     const YP = vP.windowMs,
+       iP = vP.settleMs,
+       WP = vP.graceMs,
+       mP = vP.minIntervals,
+       OP = 1e3 * mP / YP,
+       rP = Math.floor(1e4 / YP),
+       XP = xP.backoffMs,
+       oP = xP.maxMs;
+ ... (257 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L71-L72` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L341-L342) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L71-L72)

```diff
-     function Nx(xx) {
-       return xx
+     function QP() {
+       return (0, lP.P)(fP.e.get("clientEscMenuOptions").pixelScale) * (0, lP.M)()
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L75-L76` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L345-L351) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L75-L76)

```diff
-     function lx(xx) {
-       return xx === kx.f ? null : (0, kx.A)(xx)
+     function CP() {
+       const PP = QP(),
+         JP = (0, lP.w)(PP);
+       return (0, gP.e)() ? function(PP, JP) {
+         const RP = wJ(PP, JP) + 1;
+         return PP.slice(RP < PP.length ? RP : 0)
+       }(JP, PP) : null === (0, gP.h)() ? JP : JP.slice(wJ(JP, PP))
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L78-L82` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L353) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L78-L82)

```diff
-     const Ix = wx("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       cx = wx("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
-       vx = new Map,
-       dx = new Map;
-     let Yx = -1;
+     let MP = null;
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L84-L101` → after: `L355-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L355-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L355-L376) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L84-L101)

```diff
-     function qx(xx, px, gx) {
-       Yx !== (0, zx.j)() && (Yx = (0, zx.j)(), vx.clear(), dx.clear());
-       let Zx = xx.get(px);
-       return void 0 === Zx && (Zx = gx(), void 0 !== Zx && xx.set(px, Zx)), Zx
-     }
-     const hx = wx("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       nx = wx("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       ox = wx(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       Lx = wx("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       Tx = wx(">O`+#%#)$)%9$", "none|sniper", Nx),
-       Cx = wx("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", Nx),
-       Hx = ax("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       Bx = ax("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
-       ex = wx("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (xx => "" === xx ? null : Number(xx))),
-       Xx = wx("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       yx = wx(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+     function UP() {
+       if (null === MP) {
+         const PP = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: JP,
+             weakKeepShare: RP
+           } = wP.b.probe;
+         if (null === PP) MP = {
+           share: (0, IP.e)() ? RP : 0,
+           byUrl: !1
+         };
+         else {
+           const AP = Number(PP),
+             fP = 1 === AP ? (0, FP.i)() ? RP : JP : AP > .5 && AP < 1 ? AP : 0;
+           0 !== AP && 0 === fP && console.warn(`?stepProbe=${PP} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), MP = {
+             share: fP,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L103-L108` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L378-L379) · [Before (L103-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L103-L108)

```diff
-     function Qx(xx) {
-       const px = Ix(xx);
-       return null !== px ? px : qx(vx, xx, (() => {
-         const px = (0, zx.g)(xx);
-         return void 0 === px ? void 0 : (0, kx.F)(px)
-       }))
+     function tP() {
+       return UP().share
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L111-L116` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L382-L383) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L111-L116)

```diff
-     function Kx(xx) {
-       const px = cx(xx);
-       return null !== px ? px : qx(dx, xx, (() => {
-         var px;
-         return null !== (px = (0, kx.B)(Qx(xx))) && void 0 !== px ? px : void 0
-       }))
+     function bP() {
+       return UP().byUrl ? dP : eP
```

#### 10. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L119-L120` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L386-L388) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L119-L120)

```diff
-     function Wx(xx) {
-       return hx(xx)
+     function VP() {
+       const PP = jP.h.getItem(bP());
+       return "object" !== typeof PP || null === PP || "string" !== typeof PP.gpu ? null : PP
```

#### 11. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L124` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L392-L396) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L124)

```diff
-       return nx(xx)
+       return {
+         untilEpochMs: Date.now() + (PP.untilMs - performance.now()),
+         backoffMs: PP.backoffMs,
+         fps: PP.fps
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L128` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L400-L404) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L128)

```diff
-       return ox(xx)
+       return void 0 === PP || "number" !== typeof PP.fps ? null : {
+         untilMs: performance.now() + (PP.untilEpochMs - Date.now()),
+         backoffMs: PP.backoffMs,
+         fps: PP.fps
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L131-L132` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L408-L413) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L131-L132)

```diff
-     function Vx(xx) {
-       return Lx(xx)
+     function JJ() {
+       if (null === PJ) {
+         const PP = new URLSearchParams(window.location.search).get("msaa");
+         PJ = fP.e.get("clientEscMenuOptions").antiAliasing && ("0" === PP || "1" !== PP && !(0, GP.g)("antiAliasing") && (0, FP.i)())
+       }
+       return PJ
```

#### 14. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L136` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L417-L418) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L136)

```diff
-       return Tx(xx)
+       const JP = "number" === typeof PP ? Date.now() - PP : -1;
+       return JP >= 0 && JP < KP
```

#### 15. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L139-L140` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L422-L423) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L139-L140)

```diff
-     function Gx(xx) {
-       return Cx(xx)
+     function fJ() {
+       return AJ ??= (0, sP.getDeviceDefaultPixelScale)(), sJ(AJ)
```

#### 16. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L144` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L427-L428) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L144)

```diff
-       return 0 !== Bx(xx)
+       const JP = fP.e.get("clientEscMenuOptions");
+       return JP.pixelSmoothing && !(0, GP.g)("pixelScale") && JP.pixelScale === PP
```

#### 17. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L147-L148` → after: `L433-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L433-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L433-L447) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L147-L148)

```diff
-     function ux(xx) {
-       return ex(xx)
+     function lJ() {
+       if (null === SJ || GJ !== QP()) {
+         var PP;
+         GJ = QP();
+         const JP = Number(null !== (PP = new URLSearchParams(window.location.search).get(BP)) && void 0 !== PP ? PP : ""),
+           RP = CP();
+         if (JP > 0 && JP <= 1) SJ = (0, lP.G)(RP, RP[0] / JP);
+         else {
+           const PP = VP(),
+             JP = wJ(RP, QP()),
+             AP = !(0, FP.s)() && RJ(null === PP || void 0 === PP ? void 0 : PP.heldAt) && (null === PP || void 0 === PP ? void 0 : PP.heldTarget) === QP() ? null === PP || void 0 === PP ? void 0 : PP.heldN : void 0;
+           SJ = "number" === typeof AP ? Math.min(JP, (0, lP.G)(RP, AP)) : JP
+         }
+       }
+       return SJ
```

#### 18. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L151-L152` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L450-L451) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L151-L152)

```diff
-     function ix(xx) {
-       return 0 !== Hx(xx)
+     function wJ(PP, JP) {
+       return (0, lP.G)(PP, (0, lP.I)(JP))
```

#### 19. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L155-L159` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L454-L456) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L155-L159)

```diff
-     function rx(xx) {
-       const px = Xx(xx);
-       if (void 0 === px || px.startsWith(kx.r)) return null === px || void 0 === px ? void 0 : px.slice(kx.r.length);
-       const gx = (0, zx.g)(xx);
-       return void 0 === gx ? void 0 : `${gx}${kx.t}${px}`
+     function IJ(PP, JP, RP) {
+       const AP = PP.length - 1;
+       return !(0, sP.isMobile)() || tP() > 0 && ((0, FP.i)() || (0, IP.e)()) ? AP : Math.min(AP, Math.max(RP, wJ(PP, JP) + wP.b.pixels.mobileRungsBelowStart))
```

#### 20. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L162` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L459) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L162)

```diff
-     function mx(xx) {
+     function gJ(PP, JP) {
```

#### 21. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L164` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L461-L465) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L164)

```diff
-       return null !== (px = yx(xx)) && void 0 !== px ? px : sx
+       const AP = JP.indexOf(null !== (RP = PP.failedUpN) && void 0 !== RP ? RP : -1);
+       return AP >= 0 && RJ(PP.failedUpAt) ? {
+         step: AP,
+         untilMs: performance.now() + wP.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 22. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L166` → after: `L467-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L467-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L467-L470) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L166)

```diff
-     let Ex = null;
+     let jJ = null,
+       vJ = !1,
+       yJ = "";
+     const zJ = new Set;
```

#### 23. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L169-L176` → after: `L473-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L473-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L473-L509) · [Before (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L169-L176)

```diff
-       if (null === Ex) {
-         const xx = [],
-           px = new kx.v(Px);
-         let gx = 0;
-         for (; !px.done;) gx += (0, kx.G)(px.next()), xx.push(gx);
-         Ex = Object.freeze(xx)
-       }
-       return Ex
+       for (const PP of zJ) PP()
+     }
+ 
+     function xJ() {
+       return vJ ? null : (mJ(), null === jJ ? (null !== AJ || null !== (0, sP.peekGpuVendor)() ? fJ() : sJ(1)) ? lJ() : null : fJ() ? jJ.currentStep() : null)
+     }
+ 
+     function LJ() {
+       const PP = xJ();
+       if (null === PP) return null;
+       const JP = CP(),
+         RP = JP[Math.min(PP, JP.length - 1)];
+       return RP === HJ() ? null : RP
+     }
+ 
+     function HJ() {
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L180` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L513-L515) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L180)

```diff
-       return Dx(xx)
+       return zJ.add(PP), () => {
+         zJ.delete(PP)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L183` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L518) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L183)

```diff
-     function Ax(xx, px) {
+     function aJ(PP, JP, RP) {
```

#### 26. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L185` → after: `L520-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L520-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L520-L531) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L185)

```diff
-       return 0 !== ((null !== (gx = Jx(xx)) && void 0 !== gx ? gx : 0) & px)
+       if (null !== jJ || vJ || (0, FP.s)()) return;
+       const sP = (0, cP.c)(PP, JP, RP);
+       null !== sP && ((0, FP.u)(sP.vendor), "" !== sP.renderer && (0, AP.s)(sP.vendor, sP.renderer)), yJ = `${PP}:${(null===sP||void 0===sP?void 0:sP.renderer)||(null===sP||void 0===sP?void 0:sP.vendor)||""}`, (null === (fP = VP()) || void 0 === fP ? void 0 : fP.gpu) !== yJ && (j … [truncated]
+         gpu: yJ
+       }), SJ = null), WJ(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var PP;
+           null === (PP = jJ) || void 0 === PP || PP.hidden()
+         } catch (JP) {
+           kJ(), console.error("The quality steps stopped", JP)
+         }
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L188-L189` → after: `L536-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L536-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L536-L607) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L188-L189)

```diff
-     function xp(xx) {
-       return Ax(xx, kx.d.OnlyInSearch)
+     function WJ() {
+       var PP;
+       const JP = null !== (PP = VP()) && void 0 !== PP ? PP : {
+           gpu: yJ
+         },
+         RP = CP();
+       YJ = QP();
+       const AP = lJ();
+       iJ = RP[0] === (0, lP.w)(YJ)[0] && null === (0, gP.h)(), jJ = new NP({
+           changed: pJ,
+           jg: () => {
+             OJ({
+               heldN: void 0
+             })
+           },
+           held: PP => {
+ ... (56 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L192-L193` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L610-L611) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L192-L193)

```diff
-     function pp(xx) {
-       return Ax(xx, kx.d.OnlyInCategory)
+     function mJ() {
+       null !== jJ && QP() !== YJ && (SJ = null, WJ())
```

#### 29. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L197` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L615-L619) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L197)

```diff
-       return Ax(xx, kx.d.DevOnly)
+       jP.h.setItem(bP(), {
+         ...VP(),
+         ...PP,
+         gpu: yJ
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L200-L201` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L626-L627) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L200-L201)

```diff
-     function Zp(xx) {
-       return !Ax(xx, kx.d.HiddenByDefault) && void 0
+     function cJ() {
+       rJ++
```

#### 31. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L204-L207` → after: `L630-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L630-L632) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L204-L207)

```diff
-     function Pp(xx, px, gx, Zx) {
-       var Px;
-       const Ux = null !== (Px = Jx(xx)) && void 0 !== Px ? Px : 0;
-       return 0 !== (Ux & kx.d.DisabledInPublicLobbies) && px || 0 !== (Ux & kx.d.DisabledInProduction) && !0 || !gx || !Zx && 0 !== (Ux & kx.d.DevOnly)
+     function FJ(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       mJ(), null !== jJ && (PP - oJ >= 1e3 && (NJ = rJ - XJ > wP.b.sceneChange.meshesPerSecond, XJ = rJ, oJ = PP), qP.d.isHeld() || kP.e.isHeld() ? jJ.paused(PP) : jJ.frame(PP, JP, RP && !document.hidden && fJ(), NJ || AP > 0 || (0, SP.n)()))
```

#### 32. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L212-L221` → after: `L636-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L636-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L636-L643) · [Before (L212-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L212-L221)

```diff
-       if (null === Up) {
-         const xx = bx.split(kx.t),
-           px = new Map,
-           gx = new kx.v(Ux);
-         let Zx = 0,
-           Px = 0;
-         for (; !gx.done;) {
-           Zx += (0, kx.G)(gx.next());
-           const Ux = gx.next();
-           px.set(Zx, Object.freeze(xx.slice(Px, Px + Ux))), Px += Ux
+       if (!vJ) {
+         vJ = !0, null !== jJ && (jJ = null, iJ && OJ({
+           noGain: void 0
+         }));
+         try {
+           pJ()
+         } catch (PP) {
+           console.error("The quality steps' resize to the player's n failed", PP)
```

#### 33. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L225` → after: `L646-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L646-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/245.js#L646-L682) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/245.js#L225)

```diff
-       return Up
+     }
+ 
+     function qJ() {
+       var PP;
+       null === (PP = jJ) || void 0 === PP || PP.resized(performance.now())
+     }
+   },
+   37015: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => sP
+     });
+     var AP = RP(115),
+       fP = RP(825);
+ 
+     function sP(PP, JP, RP) {
+       if ("webgpu" === PP) return RP ? ((0, AP.seedGpuVendor)(RP), {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4-L29` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L4-L29)

```diff
-   36970: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1526);
- 
-     function bx(xx) {
-       let {
-         owned: px,
-         total: gx
-       } = xx;
-       return gx <= 1 ? null : (0, Ux.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
- ... (10 more removed lines; see GitHub link above)
+   37124: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L31` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L6-L29) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L31)

```diff
-       default: () => sg
+       MAX_BLOCK_ID: () => AP,
+       armourReductionOf: () => dP,
+       clipSizeOf: () => eP,
+       creativeAltNames: () => SJ,
+       creativeCategoryOf: () => EP,
+       creativeItemCategories: () => GP,
+       creativeItemCategoryIcons: () => lP,
+       creativeItemIds: () => VP,
+       descriptionOf: () => FP,
+       displayNameOf: () => cP,
+       dropsNothing: () => QP,
+       enchantmentPerksOf: () => tP,
+       gunTypeOf: () => BP,
+       harvestsNullLevelOf: () => CP,
+       isDevOnlyItem: () => RJ,
+       itemIsDisabled: () => fJ,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L33-L337` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L31-L35) · [Before (L33-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L33-L337)

```diff
-     var Zx = gx(74);
-     var Px = gx(24),
-       Ux = gx(2547),
-       bx = gx(32),
-       Fx = gx(3903),
-       fx = gx(1352),
-       zx = gx.n(fx),
-       kx = gx(1764),
-       sx = gx(1429),
-       ax = gx(6090),
-       wx = gx(1785),
-       Nx = gx(1770),
-       lx = gx(2556),
-       Ix = gx(1662),
-       cx = gx(2357),
-       vx = gx(2473),
- ... (289 more removed lines; see GitHub link above)
+     const AP = 8646,
+       fP = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       sP = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       SP = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       GP = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L339-L658` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L37-L47) · [Before (L339-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L339-L658)

```diff
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       Mx = {
-         codexContained: `${Lx}:codexContainedBadge`,
-         codexEncountered: `${Lx}:codexEncounteredBadge`,
-         codexUnidentified: `${Lx}:codexUnidentifiedBadge`
-       },
-       Gx = ["94%", "81%", "88%", "46%", "72%"];
- 
-     function Sx(xx) {
-       let {
-         entry: px
-       } = xx;
-       const {
- ... (304 more removed lines; see GitHub link above)
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+         worldTools: "Code Block"
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L660-L702` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L49-L51) · [Before (L660-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L660-L702)

```diff
-       const bx = "loadoutUnlock" === Zx;
-       if (bx && 0 !== Px || "loadoutUpgrade" === Zx && (0 === Px || Px >= gx.loadoutOptionTiers.length) || "loadoutUnequip" === Zx) return null;
-       const Fx = gx.loadoutOptionTiers[Px].loadoutTierCost;
-       if (!gp(xx, Fx)) return null;
-       const fx = {
-           ...gx,
-           loadoutOptionOwnedTier: Px + 1
-         },
-         zx = bx ? gx.loadoutOptionId : px.loadoutSlotEquippedId;
-       return {
-         board: zp(sp(xx, Fx), px, zx, fx),
-         notice: bx ? ap("loadoutNoticeUnlocked", Ux) : ap("loadoutNoticeUpgraded", Ux, Px + 1)
-       }
-     }
- 
-     function fp(xx, px, gx, Zx) {
- ... (27 more removed lines; see GitHub link above)
+     var wP = RP(5441),
+       IP = RP(5448);
+     const gP = Object.freeze([]);
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L704-L768` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L53-L55) · [Before (L704-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L704-L768)

```diff
-     function kp(xx, px) {
-       return {
-         ...xx,
-         loadoutPerks: xx.loadoutPerks.map((xx => xx.loadoutPerkId === px.loadoutPerkId ? px : xx))
-       }
-     }
- 
-     function sp(xx, px) {
-       return {
-         ...xx,
-         loadoutCoins: xx.loadoutCoins - px.loadoutCostCoins,
-         loadoutHeldParts: xx.loadoutHeldParts.map((xx => {
-           const gx = px.loadoutCostParts.find((px => px.loadoutPartCurrency === xx.loadoutHeldPartCurrency));
-           return gx ? {
-             ...xx,
-             loadoutHeldPartAmount: xx.loadoutHeldPartAmount - gx.loadoutPartAmount
- ... (49 more removed lines; see GitHub link above)
+     function jP(PP) {
+       let JP = null;
+       return RP => {
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L770-L819` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L57) · [Before (L770-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L770-L819)

```diff
-         const px = xx.loadoutPerks;
-         return (null !== (gx = px.find((xx => xx.loadoutPerkEquipped))) && void 0 !== gx ? gx : px[0]).loadoutPerkId
-       }
-       return Pp(xx, px).loadoutSlotEquippedId
-     }
-     const Ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
-     var cp = gx(40446),
-       vp = gx(1511);
-     const dp = {
-         loadoutPrimary: `${Lx}:loadoutSlotPrimary`,
-         loadoutSecondary: `${Lx}:loadoutSlotSecondary`,
-         loadoutOffensive: `${Lx}:loadoutSlotOffensive`,
-         loadoutSelfHelp: `${Lx}:loadoutSlotSelfHelp`,
-         loadoutArmour: `${Lx}:loadoutSlotArmour`,
-         loadoutPerks: `${Lx}:loadoutSlotPerks`
-       },
- ... (34 more removed lines; see GitHub link above)
+         return JP ??= (0, IP.A)(PP, 10218), null !== (AP = JP[RP]) && void 0 !== AP ? AP : 0
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L823-L851` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L61-L62) · [Before (L823-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L823-L851)

```diff
-     function op(xx, px, gx, Zx) {
-       const [Px, Ux] = xx(`${Lx}:${px}`, {
-         [gx]: "\x01"
-       }).split("\x01");
-       return (0, ox.jsxs)(ox.Fragment, {
-         children: [Px, (0, ox.jsx)("span", {
-           className: "LoadoutWalkthroughName",
-           children: Zx
-         }), Ux]
-       })
-     }
- 
-     function Lp(xx) {
-       let {
-         view: px,
-         onDismiss: gx,
- ... (13 more removed lines; see GitHub link above)
+     function vP(PP, JP, RP) {
+       const AP = jP(PP);
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L853-L868` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L64-L67) · [Before (L853-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L853-L868)

```diff
-         zx = null;
-       if (void 0 !== Fx) {
-         const {
-           target: xx,
-           info: gx
-         } = Fx;
-         px.slot !== xx.loadoutTargetSection ? (fx = {
-           kind: "section",
-           id: xx.loadoutTargetSection
-         }, zx = op(Ux, "loadoutWalkthroughSection", "section", Ux(dp[xx.loadoutTargetSection]))) : px.selectedId !== xx.loadoutTargetId ? (fx = {
-           kind: "Cw",
-           id: xx.loadoutTargetId
-         }, zx = op(Ux, "loadoutWalkthroughPick", "name", gx.name)) : (fx = {
-           kind: "act",
-           id: xx.loadoutTargetId
-         }, zx = op(Ux, gx.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", gx.name))
+         sP = [];
+       return PP => {
+         const SP = AP(PP);
+         if (0 !== SP) return null === fP && (fP = JP.split(IP.t), sP = new Array(fP.length)), sP[SP - 1] ??= RP(fP[SP - 1])
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L896-L929` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L72) · [Before (L896-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L896-L929)

```diff
-       let {
-         target: px,
-         placement: gx,
-         onDismiss: Px,
-         children: Ux
-       } = xx;
-       const {
-         t: bx
-       } = (0, sx.D)(), Fx = (0, Zx.useRef)(px);
-       return Fx.current = px, (0, vp.s)("popup", Fx, Px), (0, ox.jsxs)(cp.f, {
-         target: px,
-         placement: gx,
-         className: "LoadoutWalkthroughStep",
-         spotlightMargin: 10,
-         children: [(0, ox.jsxs)("div", {
-           className: "LoadoutWalkthroughHeader",
- ... (18 more removed lines; see GitHub link above)
+       return PP
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L934-L958` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L76) · [Before (L934-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L934-L958)

```diff
-       let {
-         cost: px,
-         loadout: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)();
-       return px.loadoutCostCoins <= 0 && 0 === px.loadoutCostParts.length ? (0, ox.jsx)("span", {
-         className: "LoadoutCost",
-         children: Zx(`${Lx}:loadoutFree`)
-       }) : (0, ox.jsxs)("span", {
-         className: "LoadoutCost",
-         children: [px.loadoutCostCoins > 0 && (0, ox.jsx)(ex, {
-           itemName: Tx,
-           amount: px.loadoutCostCoins,
-           vk: gx.loadoutCoins
- ... (9 more removed lines; see GitHub link above)
+       return PP === IP.e ? null : (0, IP.C)(PP)
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L960-L964` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L78-L82) · [Before (L960-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L960-L964)

```diff
-     const Bp = {
-       loadoutStatFireRate: `${Lx}:loadoutUnitPerMinute`,
-       loadoutStatReload: `${Lx}:loadoutUnitSeconds`,
-       loadoutStatResupply: `${Lx}:loadoutUnitSeconds`
-     };
+     const pP = vP("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       xP = vP("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
+       LP = new Map,
+       HP = new Map;
+     let ZP = -1;
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L966-L967` → after: `L84-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L84-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L84-L116) · [Before (L966-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L966-L967)

```diff
-     function ep(xx) {
-       return "loadoutStatPotency" === xx.loadoutStatKind ? (0, Ax.O)(xx.loadoutStatValue) : String(xx.loadoutStatValue)
+     function nP(PP, JP, RP) {
+       ZP !== (0, wP.g)() && (ZP = (0, wP.g)(), LP.clear(), HP.clear());
+       let AP = PP.get(JP);
+       return void 0 === AP && (AP = RP(), void 0 !== AP && PP.set(JP, AP)), AP
+     }
+     const DP = vP("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       TP = vP("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       hP = vP(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       aP = vP("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       YP = vP(">O`+#%#)$)%9$", "none|sniper", yP),
+       iP = vP("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", yP),
+       WP = jP("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       mP = jP("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       OP = vP("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (PP => "" === PP ? null : Number(PP))),
+       rP = vP("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       XP = vP(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L971-L1031` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L120) · [Before (L971-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L971-L1031)

```diff
-       var px;
-       let {
-         option: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), Px = gx.loadoutOptionTiers, Ux = null === (px = Px[0]) || void 0 === px ? void 0 : px.loadoutTierStats.map((xx => xx.loadoutStatKind));
-       if (!Ux || 0 === Ux.length) return null;
-       const bx = gx.loadoutOptionOwnedTier,
-         Fx = (xx, px) => {
-           var gx;
-           return null === (gx = Px[xx]) || void 0 === gx ? void 0 : gx.loadoutTierStats.find((xx => xx.loadoutStatKind === px))
-         };
-       return (0, ox.jsxs)("table", {
-         className: "LoadoutTierTable",
-         children: [(0, ox.jsx)("thead", {
- ... (45 more removed lines; see GitHub link above)
+       return DP(PP)
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1035-L1086` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L124) · [Before (L1035-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1035-L1086)

```diff
-       let {
-         view: px,
-         controller: gx,
-         slot: Zx,
-         option: Px
-       } = xx;
-       const {
-         t: Ux
-       } = (0, sx.D)(), bx = px.loadout, Fx = Px.loadoutOptionOwnedTier, fx = Px.loadoutOptionTiers.length, zx = Zx.loadoutSlotEquippedId === Px.loadoutOptionId, kx = Fx < fx ? Px.loadoutOptionTiers[Fx].loadoutTierCost : null, ax = null !== kx && gp(bx, kx), wx = Px.loadoutOptionI … [truncated]
-       return (0, ox.jsxs)(ox.Fragment, {
-         children: [(0, ox.jsx)(Jp, {
-           icon: Px.loadoutOptionIcon,
-           name: Px.loadoutOptionName,
-           status: 0 === Fx ? Ux(`${Lx}:loadoutLocked`) : fx > 1 ? Ux(`${Lx}:loadoutTier`, {
-             tier: (0, Ax.O)(Fx)
-           }) : null,
- ... (36 more removed lines; see GitHub link above)
+       return TP(PP)
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1090-L1140` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L128) · [Before (L1090-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1090-L1140)

```diff
-       let {
-         view: px,
-         controller: gx,
-         perk: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, sx.D)(), Ux = px.loadout, bx = Up(Ux), Fx = Zx.loadoutPerkId, fx = hp();
-       return (0, ox.jsxs)(ox.Fragment, {
-         children: [(0, ox.jsx)(Jp, {
-           icon: Zx.loadoutPerkIcon,
-           name: Zx.loadoutPerkName,
-           status: Zx.loadoutPerkOwned ? null : Px(`${Lx}:loadoutLocked`),
-           locked: !Zx.loadoutPerkOwned,
-           equipped: Zx.loadoutPerkEquipped
-         }), (0, ox.jsx)("p", {
- ... (35 more removed lines; see GitHub link above)
+       return hP(PP)
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1144-L1168` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L132) · [Before (L1144-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1144-L1168)

```diff
-       let {
-         icon: px,
-         name: gx,
-         status: Zx,
-         locked: Px,
-         equipped: Ux
-       } = xx;
-       const {
-         t: bx
-       } = (0, sx.D)();
-       return (0, ox.jsxs)(Jx, {
-         icon: (0, ox.jsx)(Hx, {
-           itemName: px
-         }),
-         name: gx,
-         children: [null !== Zx && (0, ox.jsx)("span", {
- ... (9 more removed lines; see GitHub link above)
+       return aP(PP)
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1172-L1198` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L136) · [Before (L1172-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1172-L1198)

```diff
-       let {
-         view: px,
-         controller: gx
-       } = xx;
-       const Zx = px.loadout;
-       if ("loadoutPerks" === px.slot) {
-         const xx = Zx.loadoutPerks.find((xx => xx.loadoutPerkId === px.selectedId));
-         return (0, ox.jsx)("section", {
-           className: "BoardDetail",
-           children: xx && (0, ox.jsx)(Dp, {
-             view: px,
-             controller: gx,
-             perk: xx
-           })
-         })
-       }
- ... (11 more removed lines; see GitHub link above)
+       return YP(PP)
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1202-L1249` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L140) · [Before (L1202-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1202-L1249)

```diff
-       let {
-         view: px,
-         controller: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), Px = px.loadout, Ux = hp();
-       return (0, ox.jsxs)("nav", {
-         className: "LoadoutKit",
-         "aria-label": Zx(`${Lx}:loadoutKit`),
-         children: [Px.loadoutSlots.map((xx => {
-           const Px = xx.loadoutSlotOptions.find((px => px.loadoutOptionId === xx.loadoutSlotEquippedId));
-           return (0, ox.jsxs)("button", {
-             ref: Ux("section", xx.loadoutSlotKind),
-             type: "button",
-             className: zx()("LoadoutKitSlot", {
- ... (32 more removed lines; see GitHub link above)
+       return iP(PP)
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1253-L1304` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L144) · [Before (L1253-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1253-L1304)

```diff
-       let {
-         view: px,
-         controller: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, sx.D)(), Px = px.loadout, Ux = Px.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)), bx = hp();
-       return (0, ox.jsxs)("button", {
-         ref: bx("section", "loadoutPerks"),
-         type: "button",
-         className: zx()("LoadoutKitSlot", "LoadoutPerks", {
-           Selected: "loadoutPerks" === px.slot
-         }),
-         onClick: () => {
-           gx.selectSlot("loadoutPerks")
-         },
- ... (36 more removed lines; see GitHub link above)
+       return 0 !== mP(PP)
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1308-L1341` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L148) · [Before (L1308-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1308-L1341)

```diff
-       let {
-         icon: px,
-         name: gx,
-         selected: Zx,
-         equipped: Px,
-         locked: Ux,
-         ownedTier: bx,
-         tiers: Fx,
-         buttonRef: fx,
-         onSelect: zx
-       } = xx;
-       const {
-         t: kx
-       } = (0, sx.D)();
-       return (0, ox.jsxs)(Dx, {
-         icon: (0, ox.jsx)(Hx, {
- ... (18 more removed lines; see GitHub link above)
+       return OP(PP)
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1345-L1383` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L152) · [Before (L1345-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1345-L1383)

```diff
-       let {
-         view: px,
-         controller: gx
-       } = xx;
-       const Zx = px.loadout,
-         Px = hp();
-       if ("loadoutPerks" === px.slot) return (0, ox.jsx)("div", {
-         className: "BoardTiles",
-         children: Zx.loadoutPerks.map((xx => (0, ox.jsx)(tp, {
-           icon: xx.loadoutPerkIcon,
-           name: xx.loadoutPerkName,
-           selected: px.selectedId === xx.loadoutPerkId,
-           equipped: xx.loadoutPerkEquipped,
-           locked: !xx.loadoutPerkOwned,
-           ownedTier: 0,
-           tiers: 0,
- ... (23 more removed lines; see GitHub link above)
+       return 0 !== WP(PP)
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1387-L1396` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L156-L159) · [Before (L1387-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1387-L1396)

```diff
-       let {
-         loadout: px
-       } = xx;
-       return (0, ox.jsx)(Qx, {
-         coins: px.loadoutCoins,
-         children: px.loadoutHeldParts.filter((xx => xx.loadoutHeldPartAmount > 0)).map((xx => (0, ox.jsx)(ex, {
-           itemName: xx.loadoutHeldPartItem,
-           amount: xx.loadoutHeldPartAmount
-         }, xx.loadoutHeldPartCurrency)))
-       })
+       const JP = rP(PP);
+       if (void 0 === JP || JP.startsWith(IP.p)) return null === JP || void 0 === JP ? void 0 : JP.slice(IP.p.length);
+       const RP = (0, wP.f)(PP);
+       return void 0 === RP ? void 0 : `${RP}${IP.t}${JP}`
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1400-L1524` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L163-L164) · [Before (L1400-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1400-L1524)

```diff
-       let {
-         controller: px
-       } = xx;
-       const gx = (0, kx.h)(wp, px.getSnapshot()),
-         {
-           t: Zx
-         } = (0, sx.D)();
-       if (null === gx.loadout) return null;
-       const Px = gx.notice;
-       return (0, ox.jsx)(Lp, {
-         view: gx,
-         onDismiss: px.dismiss,
-         children: (0, ox.jsxs)(Cx, {
-           open: gx.open,
-           onDismiss: px.dismiss,
-           title: Zx(`${Lx}:loadoutTitle`),
- ... (109 more removed lines; see GitHub link above)
+       var JP;
+       return null !== (JP = XP(PP)) && void 0 !== JP ? JP : gP
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1526-L1535` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L166) · [Before (L1526-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1526-L1535)

```diff
-     const Ep = {
-         locatorContained: `${Lx}:locatorFlavourContained`,
-         locatorEncountered: `${Lx}:locatorFlavourEncountered`,
-         locatorUnseen: `${Lx}:locatorFlavourUnseen`
-       },
-       jp = {
-         codexAnyDifficulty: null,
-         codexNormalOnly: `${Lx}:locatorAttunedNormal`,
-         codexHardOnly: `${Lx}:locatorAttunedHard`
-       };
+     let bP = null;
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1538-L1549` → after: `L169-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L169-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L169-L176) · [Before (L1538-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1538-L1549)

```diff
-       return (0, ox.jsx)(ox.Fragment, {
-         children: Array.from({
-           length: 5
-         }, ((xx, px) => (0, ox.jsx)("span", {
-           className: "LocatorFly",
-           children: (0, ox.jsx)("img", {
-             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
-             alt: "",
-             draggable: !1
-           })
-         }, px)))
-       })
+       if (null === bP) {
+         const PP = [],
+           JP = new IP.w(fP);
+         let RP = 0;
+         for (; !JP.done;) RP += (0, IP.L)(JP.next()), PP.push(RP);
+         bP = Object.freeze(PP)
+       }
+       return bP
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1553-L1565` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L180) · [Before (L1553-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1553-L1565)

```diff
-       let {
-         entry: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, sx.D)();
-       return px.locatorEntryArmed ? (0, ox.jsx)("span", {
-         className: "BoardBadge Armed",
-         children: gx(`${Lx}:locatorArmedBadge`)
-       }) : px.locatorEntryOwned ? (0, ox.jsx)("span", {
-         className: "BoardBadge",
-         children: gx(`${Lx}:locatorOwnedBadge`)
-       }) : null
+       return oP(PP)
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1568-L1579` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L183-L185) · [Before (L1568-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1568-L1579)

```diff
-     function xg(xx) {
-       let {
-         entry: px,
-         coins: gx,
-         inTile: Zx = !1
-       } = xx;
-       return (0, ox.jsx)(ex, {
-         itemName: Tx,
-         amount: px.locatorEntryPrice,
-         vk: gx,
-         inTile: Zx
-       })
+     function uP(PP, JP) {
+       var RP;
+       return 0 !== ((null !== (RP = NP(PP)) && void 0 !== RP ? RP : 0) & JP)
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1583-L1623` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L189) · [Before (L1583-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1583-L1623)

```diff
-       let {
-         view: px,
-         controller: gx,
-         entry: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, sx.D)(), Ux = Zx.locatorEntryId, bx = px.locators.locatorEntries.find((xx => xx.locatorEntryArmed && xx !== Zx));
-       return (0, ox.jsxs)("div", {
-         className: "BoardActions",
-         children: [Zx.locatorEntryArmed && (0, ox.jsx)(Nx.S, {
-           disabled: px.pending,
-           onClick: () => {
-             gx.act("locatorDisarm", Ux)
-           },
-           children: Px(`${Lx}:locatorDisarm`)
- ... (25 more removed lines; see GitHub link above)
+       return uP(PP, IP.b.OnlyInSearch)
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1627-L1635` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L193) · [Before (L1627-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1627-L1635)

```diff
-       let {
-         entry: px
-       } = xx;
-       return "locatorUnseen" === px.locatorEntryStanding ? (0, ox.jsx)(Hx, {
-         itemName: "Compass"
-       }) : (0, ox.jsx)(Bx, {
-         anomalyId: px.locatorEntryId,
-         caught: "locatorContained" === px.locatorEntryStanding
-       })
+       return uP(PP, IP.b.OnlyInCategory)
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1639-L1678` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L197) · [Before (L1639-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1639-L1678)

```diff
-       let {
-         view: px,
-         controller: gx,
-         entry: Zx
-       } = xx;
-       const {
-         t: Px
-       } = (0, sx.D)(), Ux = jp[Zx.locatorEntryDifficulty];
-       return (0, ox.jsxs)("section", {
-         className: "BoardDetail",
-         children: [(0, ox.jsxs)("div", {
-           className: zx()("LocatorLabel", {
-             Armed: Zx.locatorEntryArmed
-           }),
-           children: [(0, ox.jsx)(Jx, {
-             icon: (0, ox.jsx)(gg, {
- ... (24 more removed lines; see GitHub link above)
+       return uP(PP, IP.b.DevOnly)
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1682-L1739` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L201) · [Before (L1682-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1682-L1739)

```diff
-       let {
-         controller: px
-       } = xx;
-       const gx = (0, kx.h)(rp, px.getSnapshot()),
-         {
-           t: Zx
-         } = (0, sx.D)(),
-         Px = gx.locators;
-       if (null === Px) return null;
-       const Ux = Px.locatorEntries.find((xx => xx.locatorEntryId === gx.selectedId)),
-         bx = gx.notice;
-       return (0, ox.jsxs)(Cx, {
-         open: gx.open,
-         onDismiss: px.dismiss,
-         title: Zx(`${Lx}:locatorTitle`),
-         className: "ContainmentLocatorPanel",
- ... (42 more removed lines; see GitHub link above)
+       return !uP(PP, IP.b.HiddenByDefault) && void 0
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1742-L1784` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L204-L207) · [Before (L1742-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1742-L1784)

```diff
-     function Ug(xx) {
-       let {
-         loadout: px,
-         codex: gx,
-         locator: Zx
-       } = xx;
-       return (0, ox.jsxs)(ox.Fragment, {
-         children: [(0, ox.jsx)(Mp, {
-           controller: px
-         }), (0, ox.jsx)(Rx, {
-           controller: gx
-         }), (0, ox.jsx)(Pg, {
-           controller: Zx
-         })]
-       })
-     }
- ... (27 more removed lines; see GitHub link above)
+     function fJ(PP, JP, RP, AP) {
+       var fP;
+       const sP = null !== (fP = NP(PP)) && void 0 !== fP ? fP : 0;
+       return 0 !== (sP & IP.b.DisabledInPublicLobbies) && JP || 0 !== (sP & IP.b.DisabledInProduction) && !0 || !RP || !AP && 0 !== (sP & IP.b.DevOnly)
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1786-L1790` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L209) · [Before (L1786-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1786-L1790)

```diff
-     var fg = gx(42237);
-     const zg = new Map([
-       ["npc_general", Ip],
-       ["npc_tentacle_guy", fg]
-     ]);
+     let sJ = null;
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L1792-L1846` → after: `L211-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L211-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/246.js#L211-L221) · [Before (L1792-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/246.js#L1792-L1846)

```diff
-     function kg(xx) {
-       const px = zg.get(xx);
-       if (void 0 === px) return null;
-       const gx = document.createElement("img");
-       return gx.src = px, gx.alt = "", gx.draggable = !1, gx.style.imageRendering = "pixelated", gx
-     }
-     const sg = function() {
-       let xx, px = !1,
-         gx = null,
-         fx = null;
-       const zx = [],
-         kx = xx => {
-           for (const px of zx) px !== xx && px.close();
-           (0, Fx.G)()
-         },
-         sx = xx => {
- ... (39 more removed lines; see GitHub link above)
+     function SJ() {
+       if (null === sJ) {
+         const PP = SP.split(IP.t),
+           JP = new Map,
+           RP = new IP.w(sP);
+         let AP = 0,
+           fP = 0;
+         for (; !RP.done;) {
+           AP += (0, IP.L)(RP.next());
+           const sP = RP.next();
+           JP.set(AP, Object.freeze(PP.slice(fP, fP + sP))), fP += sP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (157 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L44` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L4-L27) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L4-L44)

```diff
-   36974: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Px,
-       f: () => bx,
-       h: () => Ux
-     });
-     var Zx = gx(74);
-     const Px = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(xx) {
-         var px;
-         return null !== (px = this.inFlight.get(xx)) && void 0 !== px ? px : 0
-       }
-       setInFlight(xx, px) {
- ... (25 more removed lines; see GitHub link above)
+   43463: (PP, JP, RP) => {
+     var AP = {
+       "./breach-zero-uncaught.webp": 43472,
+       "./breach-zero.webp": 43474,
+       "./brood-father-uncaught.webp": 43478,
+       "./brood-father.webp": 43487,
+       "./carousel-uncaught.webp": 43489,
+       "./carousel.webp": 43494,
+       "./deadlock-uncaught.webp": 43498,
+       "./deadlock.webp": 43502,
+       "./doom-warlord-uncaught.webp": 43509,
+       "./doom-warlord.webp": 43515,
+       "./frost-revenant-uncaught.webp": 43524,
+       "./frost-revenant.webp": 43528,
+       "./hollow-choir-uncaught.webp": 43533,
+       "./hollow-choir.webp": 43542,
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L47-L54` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L30-L32) · [Before (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L47-L54)

```diff
-     function Ux(xx, px) {
-       const [gx, Ux] = (0, Zx.useState)((() => Px.getInFlight(xx)));
-       return (0, Zx.useLayoutEffect)((() => {
-         const px = () => {
-           Ux(Px.getInFlight(xx))
-         };
-         return px(), Px.subscribe(px)
-       }), [xx]), Math.max(0, px - gx)
+     function fP(PP) {
+       var JP = sP(PP);
+       return RP(JP)
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L57-L73` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L35-L40) · [Before (L57-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L57-L73)

```diff
-     function bx(xx, px) {
-       let gx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       (0, Zx.useLayoutEffect)((() => {
-         if (gx) return Px.addLanding(xx, px.current)
-       }), [xx, px, gx])
-     }
-   },
-   43321: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Px
-     });
-     var Zx = gx(43326);
-     async function Px() {
-       const {
-         averageColors: xx
-       } = await gx.e(262).then((() => gx(37166)));
- ... (1 more removed lines; see GitHub link above)
+     function sP(PP) {
+       if (!RP.o(AP, PP)) {
+         var JP = new Error("Cannot find module '" + PP + "'");
+         throw JP.code = "MODULE_NOT_FOUND", JP
+       }
+       return AP[PP]
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L76` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L46) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L76)

```diff
-   43290: (xx, px, gx) => {
+   37160: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L78` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L48) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L78)

```diff
-       c: () => fx
+       d: () => SP
```

#### 6. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L80-L183` → after: `L50-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L50-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L50-L68) · [Before (L80-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L80-L183)

```diff
-     var Zx = gx(40249),
-       Px = gx(1429),
-       Ux = gx(1480),
-       bx = gx(42150),
-       Fx = gx(42211);
-     class fx {
-       constructor(xx, px) {
-         var gx;
-         this.classes = xx, this.distanceKey = px, this.markers = new Map, this.refs = new Map, this.viewport = {
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.render = null, this.DN = !1, this.wq = () => {
-           this.viewport = {
-             width: window.innerWidth,
-             height: window.innerHeight
-           }
- ... (88 more removed lines; see GitHub link above)
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1536);
+ 
+     function SP(PP) {
+       let {
+         owned: JP,
+         total: RP
+       } = PP;
+       return RP <= 1 ? null : (0, sP.jsx)("span", {
+         className: "TierPips",
+         children: Array.from({
+           length: RP
+         }, ((PP, RP) => (0, sP.jsx)("span", {
+           className: fP()("TierPip", {
+             Filled: RP < JP
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L186` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L71) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L186)

```diff
-   43301: (xx, px, gx) => {
+   43459: (PP, JP, RP) => {
```

#### 8. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L190-L289` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L75-L80) · [Before (L190-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L190-L289)

```diff
-     const Zx = ["market", "demolition", "mining", "woodcutting", "farming"];
-     var Px = gx(74),
-       Ux = gx(32),
-       bx = gx(42369),
-       Fx = gx(3911),
-       fx = gx(3903),
-       zx = gx(43290),
-       kx = gx(4473);
-     const sx = "greenvilleBackpackView";
-     class ax {
-       constructor(xx, px) {
-         this.Ak = xx, this.onCentredBurst = px, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
-       }
-       getView() {
-         return this.view
-       }
- ... (84 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     var fP = RP(16),
+       sP = RP(2532),
+       SP = RP(23),
+       GP = RP(3902),
+       lP = RP(1337),
```

#### 9. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L291-L349` → after: `L82-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L82-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L82-L94) · [Before (L291-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L291-L349)

```diff
-       lx = gx(40193),
-       Ix = gx(2556),
-       cx = gx(4667),
-       vx = gx(1764);
-     const dx = gx.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
-     const Yx = gx.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
-     var qx = gx(1526);
-     const hx = {
-         rucksack: {
-           className: "Rucksack",
-           back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4 … [truncated]
-           front: null
-         },
-         basket: {
-           className: "Basket",
-           back: dx,
- ... (43 more removed lines; see GitHub link above)
+       IP = RP(1781),
+       gP = RP(1442),
+       jP = RP(6166),
+       vP = RP(1800),
+       yP = RP(1784),
+       zP = RP(2537),
+       pP = RP(1673),
+       xP = RP(2359),
+       LP = RP(2460),
+       HP = RP(151);
+     const ZP = RP(43463),
+       nP = Object.fromEntries(ZP.keys().map((PP => [PP.replace(/^\.\/(.*)\.webp$/, "$1"), ZP(PP)]))),
+       DP = new Set;
```

#### 10. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L351-L362` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L96-L99) · [Before (L351-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L351-L362)

```diff
-     function Lx() {
-       for (const {
-           back: xx,
-           front: px
-         }
-         of Object.values(hx))
-         for (const gx of null === px ? [xx] : [xx, px]) {
-           const xx = new Image;
-           xx.src = gx, xx.decode().catch((xx => {
-             console.error("[greenville] bag art failed to load", gx, xx)
-           }))
-         }
+     function TP(PP, JP) {
+       const RP = JP ? PP : `${PP}-uncaught`,
+         AP = (0, HP.b)(nP, RP);
+       return void 0 !== AP || DP.has(RP) || (DP.add(RP), console.warn(`Containment Breach has no mugshot ${RP}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), AP
```

#### 11. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L367-L368` → after: `L107-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L107-L115) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L367-L368)

```diff
-         contents: px,
-         capacity: gx
+         open: JP,
+         onDismiss: RP,
+         title: AP,
+         className: fP,
+         decor: sP,
+         headerExtra: SP,
+         status: GP,
+         statusRefused: lP = !1,
+         children: IP
```

#### 12. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L370-L386` → after: `L117-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L117-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L117-L150) · [Before (L370-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L370-L386)

```diff
-       const Zx = [...px].sort(((xx, px) => {
-         let [gx] = xx, [Zx] = px;
-         return gx.localeCompare(Zx)
-       }));
-       let Px = 0;
-       return (0, qx.jsx)("div", {
-         className: "GreenvilleBackpackWindow",
-         children: Zx.map((xx => {
-           let [px, Zx] = xx;
-           const Ux = Math.min(1 - Px, Zx / gx),
-             bx = (0, qx.jsx)(Hx, {
-               item: px,
-               below: Px,
-               share: Ux
-             }, px);
-           return Px += Ux, bx
- ... (1 more removed lines; see GitHub link above)
+       const gP = `${fP}Title`;
+       return (0, hP.jsx)(jP.e, {
+         show: JP,
+         close: RP,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, hP.jsxs)("section", {
+           className: wP()("ContainmentBoardPanel", fP),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": gP,
+           children: [sP && (0, hP.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: sP
+           }), (0, hP.jsxs)("header", {
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L392` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L156) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L392)

```diff
-         pile: px
+         itemName: JP
```

#### 14. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L394-L409` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L158-L160) · [Before (L394-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L394-L409)

```diff
-       return (0, qx.jsx)(qx.Fragment, {
-         children: px.map(((xx, px) => {
-           const [gx, Zx, Px] = nx[px];
-           return (0, qx.jsx)("div", {
-             className: "GreenvilleBasketGood",
-             style: {
-               left: `${gx}%`,
-               top: `${Zx}%`,
-               rotate: `${Px}deg`
-             },
-             children: (0, qx.jsx)(Ix.d, {
-               itemName: xx,
-               amount: 0
-             })
-           }, px)
-         }))
+       return (0, hP.jsx)(zP.d, {
+         itemName: JP,
+         amount: 0
```

#### 15. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L412` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L163-L164) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L412)

```diff
-     const Hx = (0, Px.memo)((function(xx) {
+ 
+     function mP(PP) {
```

#### 16. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L414-L416` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L166-L167) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L414-L416)

```diff
-         item: px,
-         below: gx,
-         share: Zx
+         anomalyId: JP,
+         caught: RP
```

#### 17. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L418-L432` → after: `L169-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L169-L179) · [Before (L418-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L418-L432)

```diff
-       return (0, qx.jsx)("div", {
-         className: "GreenvilleBackpackOre",
-         style: {
-           bottom: `calc(var(--rise) * ${gx})`,
-           height: `calc(var(--rise) * ${Zx} + var(--slant))`
-         },
-         children: Array.from({
-           length: 18
-         }, ((xx, gx) => (0, qx.jsx)("div", {
-           className: "GreenvilleBackpackOreTile",
-           children: (0, qx.jsx)(Ix.d, {
-             itemName: px,
-             amount: 0
-           })
-         }, gx)))
+       const fP = (0, AP.useRef)(null);
+       return (0, vP.e)(fP, !RP), (0, hP.jsx)("span", {
+         ref: fP,
+         className: wP()("BoardMugshot", {
+           Uncaught: !RP
+         }),
+         children: (0, hP.jsx)("img", {
+           src: TP(JP, RP),
+           alt: "",
+           draggable: !1
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L434-L452` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L181) · [Before (L434-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L434-L452)

```diff
-     }));
-     var Bx = gx(92),
-       ex = gx(24),
-       Xx = gx(2363),
-       yx = gx(1429);
-     const Dx = [{
-       transform: "scale(1)"
-     }, {
-       transform: "scale(1.18, 0.78)",
-       offset: .2
-     }, {
-       transform: "scale(0.88, 1.22) rotate(-5deg)",
-       offset: .45
-     }, {
-       transform: "scale(1.05, 0.96) rotate(3deg)",
-       offset: .7
- ... (3 more removed lines; see GitHub link above)
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L454-L463` → after: `L183-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L183-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L183-L210) · [Before (L454-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L454-L463)

```diff
-     function Jx(xx, px) {
-       const gx = xx.getBoundingClientRect(),
-         Zx = px.left + px.width / 2 - (gx.left + gx.width / 2);
-       return xx.animate([{
-         transform: `translate(${Zx}px, ${px.bottom-gx.bottom}px) scale(${px.width/gx.width})`
-       }, {
-         transform: "none"
-       }], {
-         duration: 480,
-         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+     function OP(PP) {
+       let {
+         itemName: JP,
+         amount: RP,
+         held: AP,
+         inTile: fP = !1
+       } = PP;
+       return (0, hP.jsx)(pP.g, {
+         delayShow: 200,
+         hoverOnly: fP,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, hP.jsx)(XP, {
+           itemName: JP,
+           amount: RP,
+           held: AP
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L469-L474` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L218-L220) · [Before (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L469-L474)

```diff
-         view: px,
-         bursting: gx,
-         leaving: Zx,
-         bagRef: Ux,
-         cornerBag: bx,
-         leftFrom: Fx
+         itemName: RP,
+         amount: AP,
+         held: fP
```

#### 21. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L478-L494` → after: `L224-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L224-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L224-L238) · [Before (L478-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L478-L494)

```diff
-       } = (0, yx.D)(), {
-         isTouchScreen: zx
-       } = (0, ex.p)(["isTouchScreen"]), sx = (0, Px.useRef)(null), ax = (0, Px.useRef)(gx).current;
-       return (0, Px.useLayoutEffect)((() => {
-         const xx = sx.current,
-           px = ax || (0, kx.e)() ? null : Jx(xx, bx.current.getBoundingClientRect());
-         return () => {
-           Fx.current = xx.getBoundingClientRect(), null === px || void 0 === px || px.cancel()
-         }
-       }), [ax, bx, Fx]), (0, Px.useLayoutEffect)((() => {
-         if (!gx || (0, kx.e)()) return;
-         const xx = Ux.current.animate(Dx, {
-           duration: 520,
-           easing: "ease-out"
-         });
-         return () => {
- ... (1 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), SP = (0, LP.i)("itemInfo", (PP => PP[RP])), {
+         lore: GP,
+         droppedBy: lP
+       } = function(PP) {
+         if ("string" !== typeof PP) return {
+           lore: PP,
+           droppedBy: null
+         };
+         const JP = rP.exec(PP);
+         return null === JP ? {
+           lore: PP,
+           droppedBy: null
+         } : {
+           lore: "" === JP[1] ? void 0 : JP[1],
+           droppedBy: JP[2]
```

#### 22. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L496-L514` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L240-L246) · [Before (L496-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L496-L514)

```diff
-       }), [gx, Ux]), (0, Bx.createPortal)((0, qx.jsxs)("div", {
-         className: Nx()("GreenvilleBackpackSpotlight", {
-           Basket: "basket" === px.bag,
-           Bursting: gx,
-           Leaving: Zx
-         }),
-         role: "status",
-         children: [(0, qx.jsx)("span", {
-           className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
-           children: fx("basket" === px.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
-         }), (0, qx.jsxs)("div", {
-           className: "GreenvilleBackpackSpotlightStage",
-           children: [(0, qx.jsx)("div", {
-             className: "GreenvilleBackpackSpotlightGlow"
-           }), (0, qx.jsx)("div", {
-             className: "GreenvilleBackpackSpotlightRing"
- ... (3 more removed lines; see GitHub link above)
+       }(null === SP || void 0 === SP ? void 0 : SP.description);
+       return (0, hP.jsxs)("div", {
+         className: "BoardChipTooltip",
+         children: [(0, hP.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, hP.jsx)("span", {
+             className: "BoardChipTooltipIcon",
```

#### 23. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L516-L521` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L248) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L516-L521)

```diff
-               ref: Ux,
-               bag: px.bag,
-               contents: px.contents,
-               pile: px.pile,
-               capacity: px.capacity,
-               full: !gx
+               itemName: RP
```

#### 24. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L524-L529` → after: `L254-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L254-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L254-L285) · [Before (L524-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L524-L529)

```diff
-         }), (0, qx.jsxs)("div", {
-           className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
-           children: ["basket" === px.bag && fx("greenvilleGame:basketReturnClerk"), "rucksack" === px.bag && zx && fx("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === px.bag && !zx && (0, qx.jsxs)(qx.Fragment, {
-             children: [(0, qx.jsx)(Xx.c, {
-               noaAction: "SpecialAction2"
-             }), fx("greenvilleGame:backpackReturnSurface")]
+         }), (void 0 !== GP || null !== lP) && (0, hP.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== GP && (0, hP.jsx)(xP.d, {
+             text: GP,
+             className: "BoardChipTooltipDescription"
+           }), null !== lP && (0, hP.jsxs)("span", {
+             className: "BoardChipTooltipSource",
+             children: [(0, hP.jsx)("span", {
+               className: "BoardChipTooltipLabel",
+               children: sP(`${aP}:chipDroppedBy`)
+             }), lP]
+           })]
+         }), void 0 !== fP && (0, hP.jsxs)("div", {
+           className: wP()("BoardChipTooltipHeld", {
+             Short: fP < AP
+           }),
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L532` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L288) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L532)

```diff
-       }), document.body)
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L545-L546` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L293-L300) · [Before (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L545-L546)

```diff
-         x: px,
-         y: gx
+         icon: JP,
+         name: RP,
+         selected: AP,
+         locked: fP,
+         className: sP,
+         buttonRef: SP,
+         onSelect: GP,
+         children: lP
```

#### 27. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L548-L551` → after: `L302-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L302-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L302-L317) · [Before (L548-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L548-L551)

```diff
-       return {
-         x: Math.min(Math.max(px, 32), window.innerWidth - 32),
-         y: Math.min(Math.max(gx, 32), window.innerHeight - 32)
-       }
+       return (0, hP.jsxs)("button", {
+         ref: SP,
+         type: "button",
+         className: wP()("BoardTile", sP, {
+           Selected: AP,
+           Locked: fP
+         }),
+         onClick: GP,
+         children: [(0, hP.jsx)("span", {
+           className: "BoardTileIcon",
+           children: JP
+         }), (0, hP.jsx)("span", {
+           className: "BoardTileName",
+           children: RP
+         }), lP]
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L556-L557` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L322-L324) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L556-L557)

```diff
-         unload: px,
-         from: gx
+         icon: JP,
+         name: RP,
+         children: AP
```

#### 29. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L559-L649` → after: `L326-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L326-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L326-L337) · [Before (L559-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L559-L649)

```diff
-       const Zx = (0, cx.c)(),
-         [Ux, bx] = (0, Px.useState)([]),
-         [Fx, fx] = (0, Px.useState)([]),
-         zx = (0, Px.useRef)(null),
-         sx = (0, Px.useRef)(null === px || void 0 === px ? void 0 : px.token);
-       (0, Px.useLayoutEffect)((() => {
-         if (null !== px && px.token !== sx.current && (sx.current = px.token, !Zx && !(0, kx.e)())) {
-           const xx = function(xx, px) {
-             const gx = Math.max(1, Math.min(4, Math.floor(14 / xx.items.length))),
-               Zx = [];
-             for (const [Ux, bx] of xx.items) {
-               const xx = Math.min(bx, gx);
-               for (let px = 0; px < xx; px++) Zx.push({
-                 item: Ux,
-                 gain: px === xx - 1 ? bx : null
-               })
- ... (75 more removed lines; see GitHub link above)
+       return (0, hP.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, hP.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: JP
+         }), (0, hP.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, hP.jsx)("h3", {
+             children: RP
+           }), (0, hP.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: AP
```

#### 30. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L651-L652` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L339-L340) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L651-L652)

```diff
-         }, xx.id)))]
-       }), document.body)
+         })]
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L655` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L343) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L655)

```diff
-     function Gx(xx, px, gx) {
+     function cP(PP) {
```

#### 32. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L657-L658` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L345-L346) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L657-L658)

```diff
-         x: Zx,
-         y: Px
+         coins: JP,
+         children: RP
```

#### 33. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L660` → after: `L348-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L348-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L348-L373) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L660)

```diff
-       return `translate(${Zx}px, ${Px}px) scale(${px}) rotate(${gx}deg)`
+       return (0, hP.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, hP.jsx)(OP, {
+           itemName: YP,
+           amount: JP
+         }), RP]
+       })
+     }
+     var FP = RP(42477);
+     const kP = "containmentCodexView";
+     class qP extends FP.b {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = PP => {
+           this.selectedId = PP, this.emit()
+         }
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L665-L666` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L394) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L665-L666)

```diff
-         flight: px,
-         onLanded: gx
+         entry: JP
```

#### 35. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L668-L738` → after: `L396-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L396-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L396-L401) · [Before (L668-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L668-L738)

```diff
-       const Zx = (0, Px.useRef)(null);
-       return (0, Px.useEffect)((() => {
-         const {
-           from: xx,
-           burstTo: Px,
-           spinDeg: Ux,
-           order: bx
-         } = px, Fx = Zx.current, fx = Fx.animate([{
-           transform: Gx(xx, .4, 0),
-           opacity: 0
-         }, {
-           opacity: 1,
-           offset: .2
-         }, {
-           transform: Gx(Px, 1.3, Ux),
-           opacity: 1
- ... (55 more removed lines; see GitHub link above)
+       const {
+         t: RP
+       } = (0, gP.A)();
+       return (0, hP.jsx)("span", {
+         className: wP()("BoardBadge", dP[JP.codexEntryState]),
+         children: RP(KP[JP.codexEntryState])
```

#### 36. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L761-L771` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L406-L409) · [Before (L761-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L761-L771)

```diff
-       let {
-         controller: px
-       } = xx;
-       (0, vx.h)(sx, null), (0, Px.useEffect)(Lx, []);
-       const gx = px.getView();
-       return null === gx ? null : (0, qx.jsx)(lx.g, {
-         placement: "bottomLeft",
-         children: (0, qx.jsx)(jx, {
-           view: gx
-         })
-       })
+       const {
+         t: JP
+       } = (0, gP.A)();
+       return "codexUnidentified" === PP.codexEntryState ? JP(`${aP}:codexUnidentifiedName`) : PP.codexEntryName
```

#### 37. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L776` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L414) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L776)

```diff
-         view: px
+         entry: JP
```

#### 38. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L778-L930` → after: `L416-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L416-L427) · [Before (L778-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L778-L930)

```diff
-       const gx = (0, cx.c)(),
-         [Zx, Ux] = (0, Px.useState)([]),
-         bx = (0, Px.useRef)(null),
-         Fx = (0, Px.useRef)(null),
-         fx = (0, Px.useRef)(null),
-         zx = (0, Px.useRef)(null),
-         sx = (0, Px.useRef)([]),
-         ax = (0, Px.useRef)({
-           arrival: px.arrival,
-           showToken: px.showToken
-         }),
-         {
-           arrival: wx,
-           showToken: lx,
-           unload: vx
-         } = px,
- ... (137 more removed lines; see GitHub link above)
+       return "codexUnidentified" === JP.codexEntryState ? (0, hP.jsx)(WP, {
+         itemName: "Book"
+       }) : (0, hP.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, hP.jsx)(mP, {
+           anomalyId: JP.codexEntryId,
+           caught: "codexContained" === JP.codexEntryState
+         }), (0, hP.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
```

#### 39. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L937-L938` → after: `L434-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L434-L436) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L937-L938)

```diff
-         shards: px,
-         shardsPerItem: gx
+         entry: JP,
+         selected: RP,
+         onSelect: AP
```

#### 40. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L940-L948` → after: `L438-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L438-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L438-L457) · [Before (L940-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L940-L948)

```diff
-       return (0, qx.jsx)("div", {
-         className: "GreenvilleBackpackShards",
-         children: Array.from({
-           length: gx
-         }, ((xx, gx) => (0, qx.jsx)("span", {
-           className: Nx()("GreenvilleBackpackShard", {
-             Filled: gx < px
-           })
-         }, gx)))
+       const fP = "codexUnidentified" === JP.codexEntryState;
+       return (0, hP.jsxs)(oP, {
+         icon: (0, hP.jsx)(MP, {
+           entry: JP
+         }),
+         name: CP(JP),
+         selected: RP,
+         locked: fP,
+         className: wP()("CodexFolder", dP[JP.codexEntryState]),
+         onSelect: () => {
+           AP(JP.codexEntryId)
+         },
+         children: [!fP && (0, hP.jsx)(QP, {
+           entry: JP
+         }), fP && (0, hP.jsx)("img", {
+           className: "CodexSeal",
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L954-L955` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L463) · [Before (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L954-L955)

```diff
-         drop: px,
-         onLanded: gx
+         count: JP
```

#### 42. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L957-L991` → after: `L465-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L465-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L465-L479) · [Before (L957-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L957-L991)

```diff
-       const Zx = (0, Px.useRef)(null);
-       return (0, Px.useLayoutEffect)((() => {
-         const {
-           driftEm: xx,
-           spinDeg: Px
-         } = px, Ux = Zx.current.animate([{
-           transform: `translate(${xx}em, -3.2em) rotate(${Px}deg) scale(1.2)`,
-           opacity: 0
-         }, {
-           transform: `translate(${.7*xx}em, -2.4em) rotate(${.7*Px}deg) scale(1.1)`,
-           opacity: 1,
-           offset: .25
-         }, {
-           transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
-           opacity: 1,
-           offset: .85
- ... (19 more removed lines; see GitHub link above)
+       const RP = [];
+       for (let AP = Math.min(JP, 25); AP > 0; AP -= 5) RP.push(Math.min(AP, 5));
+       return (0, hP.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: RP.map(((PP, JP) => (0, hP.jsx)("span", {
+           className: wP()("CodexTallyGroup", {
+             Gate: 5 === PP
+           }),
+           children: Array.from({
+             length: Math.min(PP, 4)
+           }, ((PP, JP) => (0, hP.jsx)("span", {
+             className: "CodexTallyMark"
+           }, JP)))
+         }, JP)))
```

#### 43. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1025` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L485-L486) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1025)

```diff
-         sounds: gx
+         contained: JP,
+         total: RP
```

#### 44. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1027-L1030` → after: `L488-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L488-L503) · [Before (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1027-L1030)

```diff
-       const Zx = null === (px = (0, pp.p)("currencyAmounts")) || void 0 === px ? void 0 : px[Zp];
-       return !Zx || Zx.hidden ? null : (0, qx.jsx)(kp, {
-         gold: Zx.amount,
-         sounds: gx
+       const {
+         t: AP
+       } = (0, gP.A)();
+       return (0, hP.jsxs)("div", {
+         className: "CodexProgress",
+         children: [AP(`${aP}:codexProgress`, {
+           contained: String(JP),
+           total: String(RP)
+         }), (0, hP.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, hP.jsx)("span", {
+             style: {
+               width: JP / RP * 100 + "%"
+             }
+           })
+         })]
```

#### 45. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1036-L1037` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L509-L510) · [Before (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1036-L1037)

```diff
-         gold: px,
-         sounds: gx
+         entry: JP,
+         fileNumber: RP
```

#### 46. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1039-L1111` → after: `L512-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L512-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L512-L542) · [Before (L1039-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1039-L1111)

```diff
-       const Zx = (0, cx.c)(),
-         [Ux, bx] = (0, Px.useState)([]),
-         Fx = (0, Px.useRef)(null),
-         fx = (0, Px.useRef)(null),
-         zx = (0, Px.useRef)(null),
-         sx = (0, Px.useRef)(null),
-         ax = (0, Px.useRef)(px);
-       (0, Px.useLayoutEffect)((() => {
-         const xx = px - ax.current;
-         if (ax.current = px, !(xx <= 0) && (gx.onGain(), !Zx && !(0, kx.e)())) {
-           const px = function(xx) {
-             const px = Math.max(1, Math.min(8, Math.floor(xx))),
-               gx = Math.floor(xx / px),
-               Zx = [];
-             for (let Px = 0; Px < px; Px++) {
-               const Ux = -Math.PI / 2 + (1 === px ? 0 : 2.4 * (Px / (px - 1) - .5)) + .3 * (Math.random() - .5),
- ... (57 more removed lines; see GitHub link above)
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = "codexContained" === JP.codexEntryState;
+       return (0, hP.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, hP.jsxs)("article", {
+           className: wP()("CodexDossier", dP[JP.codexEntryState]),
+           children: [(0, hP.jsx)("span", {
+             className: "CodexFileNumber",
+             children: AP(`${aP}:codexFileNumber`, {
+               number: String(RP).padStart(3, "0")
+             })
+           }), (0, hP.jsx)(NP, {
+             icon: (0, hP.jsx)(MP, {
+               entry: JP
+             }),
+ ... (15 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1113-L1114` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L544-L546) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1113-L1114)

```diff
-               className: "GreenvilleGoldPurseAmount SmallTextBold",
-               children: (0, xp.e)(Math.max(0, px - vx))
+               className: "CodexClosedStamp",
+               "aria-hidden": "true",
+               children: AP(`${aP}:codexContainedBadge`)
```

#### 48. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1116-L1121` → after: `L548-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L548-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L548-L572) · [Before (L1116-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1116-L1121)

```diff
-           })
-         }), (0, Bx.createPortal)(Ux.map((xx => (0, qx.jsx)(sp, {
-           coin: xx,
-           target: fx,
-           onLanded: wx
-         }, xx.id))), document.body)]
+           }), !fP && (0, hP.jsxs)(hP.Fragment, {
+             children: [(0, hP.jsxs)("div", {
+               className: "CodexRedaction",
+               children: [BP.map((PP => (0, hP.jsx)("span", {
+                 className: "CodexRedactedLine",
+                 style: {
+                   width: PP
+                 }
+               }, PP))), (0, hP.jsx)("p", {
+                 className: "CodexRedacted",
+                 children: AP(`${aP}:codexRedacted`)
+               })]
+             }), "" !== JP.codexEntryHint && (0, hP.jsxs)("aside", {
+               className: "CodexNote",
+               children: [(0, hP.jsx)("h4", {
+                 children: AP(`${aP}:codexHintLabel`)
+ ... (9 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1127-L1129` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L578) · [Before (L1127-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1127-L1129)

```diff
-         coin: px,
-         target: gx,
-         onLanded: Zx
+         controller: JP
```

#### 50. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1131-L1193` → after: `L580-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L580-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L580-L595) · [Before (L1131-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1131-L1193)

```diff
-       const Ux = (0, Px.useRef)(null),
-         [bx] = (0, Px.useState)((() => gp.b.getLanding(Zp))),
-         [Fx, fx] = (0, Px.useState)(null !== bx);
-       return (0, Px.useEffect)((() => {
-         const xx = (null !== bx && void 0 !== bx ? bx : gx.current).getBoundingClientRect(),
-           {
-             burst: Px
-           } = px,
-           Fx = window.innerWidth / 2,
-           zx = window.innerHeight / 2,
-           kx = xx.left + xx.width / 2,
-           sx = xx.top + xx.height / 2,
-           ax = Ux.current.animate([{
-             transform: `translate(${Fx}px, ${zx}px) scale(0.3)`,
-             opacity: 0,
-             easing: "ease-out"
- ... (47 more removed lines; see GitHub link above)
+       const RP = (0, IP.l)(kP, JP.getSnapshot()),
+         {
+           t: AP
+         } = (0, gP.A)();
+       if (0 === RP.entries.length) return null;
+       const fP = RP.entries.find((PP => PP.codexEntryId === RP.selectedId)),
+         sP = RP.entries.filter((PP => "codexContained" === PP.codexEntryState)).length,
+         SP = RP.entries.map((PP => PP.codexEntryId)).sort().indexOf(fP.codexEntryId) + 1;
+       return (0, hP.jsxs)(iP, {
+         open: RP.open,
+         onDismiss: JP.dismiss,
+         title: AP(`${aP}:codexTitle`),
+         className: "ContainmentCodexPanel",
+         headerExtra: (0, hP.jsx)(bP, {
+           contained: sP,
+           total: RP.entries.length
```

#### 51. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1195-L1198` → after: `L597-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L597-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L597-L607) · [Before (L1195-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1195-L1198)

```diff
-         children: (0, qx.jsx)(Ix.d, {
-           itemName: Pp,
-           amount: 0
-         })
+         children: [(0, hP.jsx)("div", {
+           className: "BoardTiles",
+           children: RP.entries.map((PP => (0, hP.jsx)(UP, {
+             entry: PP,
+             selected: PP === fP,
+             onSelect: JP.select
+           }, PP.codexEntryId)))
+         }), (0, hP.jsx)(VP, {
+           entry: fP,
+           fileNumber: SP
+         })]
```

#### 52. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1201-L1232` → after: `L610-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L610-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L610-L623) · [Before (L1201-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1201-L1232)

```diff
-     var ap = gx(42135);
-     class wp {
-       constructor(xx) {
-         this.onTimedOut = xx, this.timer = null, this.onTimeout = () => {
-           this.timer = null, this.onTimedOut()
-         }
-       }
-       start() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ap.b;
-         this.timer ??= setTimeout(this.onTimeout, xx)
-       }
-       restart() {
-         this.stop(), this.start()
-       }
-       stop() {
-         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
- ... (16 more removed lines; see GitHub link above)
+     var uP = RP(457),
+       PJ = RP(37160);
+     class JJ extends FP.b {
+       constructor(PP, JP, RP, AP, fP, sP) {
+         super(PP, JP, RP), this.requests = AP, this.toRequest = fP, this.predict = sP, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = PP => {
+           this.selectedId = PP, this.emit()
+         }, this.act = (PP, JP) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(PP, JP), this.rollBack)) return;
+           const RP = this.predict(this.board, PP, JP);
+           null !== RP && (this.board = RP.board, this.notice = RP.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = AP.subscribe((() => {
+           this.emit()
```

#### 53. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1235-L1252` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L626-L633) · [Before (L1235-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1235-L1252)

```diff
-       ds() {
-         return 0 === this.unanswered.length
-       }
-       push(xx) {
-         const px = this.nextId++;
-         this.unanswered.push({
-           request: xx,
-           id: px,
-           sentAtMs: performance.now()
-         }), this.answerTimer.start(), this.send(xx, px)
-       }
-       takeAnswer(xx) {
-         const px = this.unanswered.findIndex((px => px.id === xx));
-         if (-1 === px) return null;
-         const {
-           request: gx
- ... (2 more removed lines; see GitHub link above)
+       Xg(PP) {
+         const JP = this.messageOpens(PP);
+         if (JP && this.open) return this.board === this.confirmed && (this.board = PP), this.confirmed = PP, void this.emit();
+         this.board = PP, this.confirmed = PP;
+         const RP = this.requests.settle();
+         if (JP) return this.notice = null, this.selectedId = this.openingSelection(PP), void this.show();
+         const AP = this.messageNotice(PP);
+         (null !== AP || RP) && (this.notice = AP), this.emit()
```

#### 54. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1254-L1255` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L635-L636) · [Before (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1254-L1255)

```diff
-       clear() {
-         this.unanswered = [], this.answerTimer.stop()
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 55. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1257-L1258` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L638-L639) · [Before (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1257-L1258)

```diff
-       waitForOldest() {
-         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + ap.b - performance.now()))
+       onClosed() {
+         this.notice = null
```

#### 56. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1261-L1300` → after: `L642-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L642-L646) · [Before (L1261-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1261-L1300)

```diff
-     class lp {
-       constructor(xx, px, gx) {
-         this.confirmed = xx, this.send = px, this.onAnswersTimedOut = gx, this.sent = void 0, this.vk = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
-           this.sendHeld() || this.onAnswersTimedOut()
-         }, this.answerTimer = new wp(this.onAnswerTimeout)
-       }
-       confirm(xx) {
-         this.confirmed = xx
-       }
-       getLastPending() {
-         var xx, px;
-         return null !== (xx = this.vk) && void 0 !== xx ? xx : null === (px = this.sent) || void 0 === px ? void 0 : px.Cw
-       }
-       getLatest() {
-         var xx;
-         return null !== (xx = this.getLastPending()) && void 0 !== xx ? xx : this.confirmed
- ... (24 more removed lines; see GitHub link above)
+ 
+     function RJ(PP, JP) {
+       return PP.loadoutCoins >= JP.loadoutCostCoins && JP.loadoutCostParts.every((JP => function(PP, JP) {
+         return AJ(PP, JP).loadoutHeldPartAmount
+       }(PP, JP.loadoutPartCurrency) >= JP.loadoutPartAmount))
```

#### 57. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1302-L1324` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L648-L650) · [Before (L1302-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1302-L1324)

```diff
-     class Ip {
-       constructor(xx, px, gx) {
-         this.closed = xx, this.Ak = px, this.menu = gx, this.view = void 0, this.dismiss = () => {
-           this.closePanel() && this.menu.dismiss()
-         }, this.onMenuClosed = () => {
-           this.closePanel()
-         }, this.view = xx
-       }
-       getView() {
-         return this.view
-       }
-       show(xx) {
-         this.set(xx), this.menu.open(this)
-       }
-       close() {
-         this.closePanel() && this.menu.close()
- ... (7 more removed lines; see GitHub link above)
+ 
+     function AJ(PP, JP) {
+       return PP.loadoutHeldParts.find((PP => PP.loadoutHeldPartCurrency === JP))
```

#### 58. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1326-L1344` → after: `L652-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L652-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L652-L674) · [Before (L1326-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1326-L1344)

```diff
-     const cp = "greenvilleDepotView",
-       vp = {
-         open: !1,
-         explosives: [],
-         picked: 0,
-         selected: 0,
-         level: 1,
-         line: "demolitionDepotIntro"
-       };
-     class dp extends Ip {
-       constructor(xx, px, gx) {
-         super(vp, xx, px), this.picks = void 0, this.select = xx => {
-           this.set({
-             ...this.getView(),
-             selected: xx
-           })
- ... (3 more removed lines; see GitHub link above)
+ 
+     function fJ(PP, JP) {
+       return PP.loadoutSlots.find((PP => PP.loadoutSlotKind === JP))
+     }
+ 
+     function sJ(PP) {
+       return PP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)).length >= PP.loadoutMaxPerks
+     }
+ 
+     function SJ(PP, JP, RP) {
+       for (const fP of PP.loadoutSlots) {
+         const AP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
+         if (AP) return "loadoutArmour" === fP.loadoutSlotKind ? lJ(PP, fP, AP, JP) : GJ(PP, fP, AP, JP)
+       }
+       const AP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
+       return AP ? function(PP, JP, RP) {
+ ... (7 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1346-L1351` → after: `L676-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L676-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L676-L686) · [Before (L1346-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1346-L1351)

```diff
-             picked: xx,
-             line: "demolitionGrubnikPicked"
-           }))
-         }, this.onAnswersTimedOut = () => {
-           const xx = this.getView();
-           xx.open && this.set({
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !SP
+           };
+           return {
+             board: IJ(gJ(PP, JP.loadoutPerkCost), RP),
+             notice: jJ(SP ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", sP)
+           }
+         }
+         if ("loadoutUpgrade" === RP || !AP || "loadoutEquip" === RP === fP || !fP && SP) return null;
+         return {
+           board: IJ(PP, {
```

#### 60. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1353-L1374` → after: `L688-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L688-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L688-L713) · [Before (L1353-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1353-L1374)

```diff
-             picked: this.picks.getLatest()
-           })
-         }, this.picks = new lp(0, gx, this.onAnswersTimedOut)
-       }
-       Ls(xx) {
-         if ("openDepot" === xx[0]) {
-           const px = xx[4];
-           null !== px && this.picks.takeAnswer(px, xx[2]);
-           const gx = this.getView();
-           if (null !== px && !gx.open) return;
-           this.picks.confirm(xx[2]);
-           const Zx = this.picks.getLatest(),
-             Px = !gx.open;
-           this.show({
-             open: !0,
-             explosives: xx[1],
- ... (6 more removed lines; see GitHub link above)
+             loadoutPerkEquipped: !fP
+           }),
+           notice: jJ(fP ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", sP)
+         }
+       }(PP, AP, JP) : null
+     }
+ 
+     function GJ(PP, JP, RP, AP) {
+       const fP = RP.loadoutOptionOwnedTier,
+         sP = RP.loadoutOptionName;
+       if ("loadoutEquip" === AP) return 0 === fP ? null : {
+         board: wJ(PP, JP, RP.loadoutOptionId, null),
+         notice: jJ("loadoutNoticeEquipped", sP)
+       };
+       const SP = "loadoutUnlock" === AP;
+       if (SP && 0 !== fP || "loadoutUpgrade" === AP && (0 === fP || fP >= RP.loadoutOptionTiers.length) || "loadoutUnequip" === AP) return null;
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1376-L1377` → after: `L715-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L715-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L715-L730) · [Before (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1376-L1377)

```diff
-       dropPresses() {
-         this.picks.clear()
+     }
+ 
+     function lJ(PP, JP, RP, AP) {
+       const fP = RP.loadoutOptionOwnedTier > 0,
+         sP = RP.loadoutOptionName;
+       if ("loadoutEquip" === AP && fP) return {
+         board: wJ(PP, JP, RP.loadoutOptionId, null),
+         notice: jJ("loadoutNoticeEquipped", sP)
+       };
+       const SP = RP.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== AP || fP || !RJ(PP, SP) ? null : {
+         board: wJ(gJ(PP, SP), JP, RP.loadoutOptionId, {
+           ...RP,
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: jJ("loadoutNoticeUnlocked", sP)
```

#### 62. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1387-L1396` → after: `L734-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L734-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L734-L743) · [Before (L1387-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1387-L1396)

```diff
-     function Tp(xx) {
-       var px;
-       let {
-         item: gx,
-         className: Zx
-       } = xx;
-       return (0, qx.jsx)(op.e, {
-         className: Zx,
-         text: null !== (px = (0, hp.displayNameOf)((0, np.d)(gx))) && void 0 !== px ? px : gx
-       })
+     function wJ(PP, JP, RP, AP) {
+       const fP = {
+         ...JP,
+         loadoutSlotEquippedId: RP,
+         loadoutSlotOptions: JP.loadoutSlotOptions.map((PP => null !== AP && PP.loadoutOptionId === AP.loadoutOptionId ? AP : PP))
+       };
+       return {
+         ...PP,
+         loadoutSlots: PP.loadoutSlots.map((PP => PP === JP ? fP : PP))
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L1399-L1406` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L746-L750) · [Before (L1399-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L1399-L1406)

```diff
-     function Cp(xx) {
-       let {
-         item: px
-       } = xx;
-       return (0, qx.jsx)(Ix.d, {
-         itemName: px,
-         amount: 0
-       })
+     function IJ(PP, JP) {
+       return {
+         ...PP,
+         loadoutPerks: PP.loadoutPerks.map((PP => PP.loadoutPerkId === JP.loadoutPerkId ? JP : PP))
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4904-L4922` → after: `L755-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L755-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L755-L763) · [Before (L4904-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L4904-L4922)

```diff
-         x0: qZ + xx,
-         z0: qZ + px,
-         x1: qZ + xx + gx - 1,
-         z1: qZ + px + Zx - 1
-       }
-     }
-     let eP = null;
- 
-     function XP(xx, px, gx, Zx) {
-       if (Zx && "outside" !== Zx.kind) {
-         const {
-           box: gx
-         } = Zx;
-         if (!LZ(gx, xx, px) && LZ({
-             x0: gx.x0 - 2,
-             z0: gx.z0 - 2,
- ... (3 more removed lines; see GitHub link above)
+         ...PP,
+         loadoutCoins: PP.loadoutCoins - JP.loadoutCostCoins,
+         loadoutHeldParts: PP.loadoutHeldParts.map((PP => {
+           const RP = JP.loadoutCostParts.find((JP => JP.loadoutPartCurrency === PP.loadoutHeldPartCurrency));
+           return RP ? {
+             ...PP,
+             loadoutHeldPartAmount: PP.loadoutHeldPartAmount - RP.loadoutPartAmount
+           } : PP
+         }))
```

#### 65. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5032-L5299` → after: `L767-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L767-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L767-L772) · [Before (L5032-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5032-L5299)

```diff
-     function yP(xx) {
-       switch (xx.kind) {
-         case "outside":
-           return "outside";
-         case "junction":
-           return `junction|${xx.along.name}|${xx.cross.name}`;
-         case "plot":
-         case "tile":
-           return `${xx.kind}|${xx.number}|${xx.street.name}`;
-         case "street":
-           return `street|${xx.block}|${xx.street.name}`
-       }
-     }
-     const DP = vZ.f.Is,
-       JP = {
-         origin: qZ,
- ... (252 more removed lines; see GitHub link above)
+     function jJ(PP, JP) {
+       return {
+         loadoutNoticeKey: PP,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: JP,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 66. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5302-L5308` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L775-L776) · [Before (L5302-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5302-L5308)

```diff
-     const EP = "greenvilleNavAddress",
-       jP = "greenvilleNavPlots",
-       RP = "greenvilleNavMarkers",
-       AP = {
-         kind: "outside"
-       };
-     class xU {
+     const vJ = "containmentLoadoutView";
+     class yJ extends JJ {
```

#### 67. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5310-L5406` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L778-L782) · [Before (L5310-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5310-L5406)

```diff
-         this.map = xx, this.publishAddress = px, this.publishPlots = gx, this.publishMarkers = Zx, this.address = AP, this.addressKey = yP(AP), this.block = {
-           x: NaN,
-           y: NaN,
-           z: NaN
-         }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = OP.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.l … [truncated]
-           this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
-         }, this.minimap = new mP(this.placeTerrain), this.fullMap = new mP(this.placeTerrain);
-         const {
-           origin: Px,
-           size: Ux
-         } = xx.area;
-         this.logLocalScale = Math.log(Ux / 80), this.plots = {
-           plots: (xx.city ? BZ() : []).map(((xx, px) => {
-             let {
-               chunk: gx,
-               facing: Zx
- ... (81 more removed lines; see GitHub link above)
+         super(PP, JP, RP, AP, ((PP, JP) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: PP,
+             loadoutOptionId: JP
```

#### 68. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5408-L5443` → after: `L784-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L784-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L784-L804) · [Before (L5408-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5408-L5443)

```diff
-         })), this.publishMarkers(this.markers)
-       }
-       setFullMapOpen(xx) {
-         xx !== this.fullMapOpen && (this.fullMapOpen = xx, this.fullMapZoom = OP.d, this.placeTerrain())
-       }
-       setFullMapZoom(xx) {
-         this.fullMapZoom = xx
-       }
-       frame(xx, px, gx) {
-         if (!px) return;
-         const Zx = Math.floor(px[0]),
-           Px = Math.floor(px[1]),
-           Ux = Math.floor(px[2]),
-           {
-             origin: bx,
-             size: Fx
- ... (20 more removed lines; see GitHub link above)
+         })), SJ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = PP => {
+           this.slot = PP, this.selectedId = zJ(this.board, PP), this.emit()
+         }
+       }
+       messageOpens(PP) {
+         return PP.loadoutMessageOpens
+       }
+       messageNotice(PP) {
+         return PP.loadoutNotice
+       }
+       openingSelection(PP) {
+         return zJ(PP, this.slot)
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+ ... (5 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5560-L5899` → after: `L808-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L808-L826) · [Before (L5560-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5560-L5899)

```diff
- 
-     function IU(xx) {
-       let {
-         controller: px,
-         full: gx = !1
-       } = xx;
-       const Zx = gx ? px.fullMap : px.minimap;
-       (0, vx.h)(jP, null), (0, vx.h)(EP, null);
-       const Px = px.isInSewers(),
-         {
-           plots: Ux,
-           animate: bx
-         } = px.getPlots(),
-         {
-           city: Fx
-         } = px.map;
- ... (324 more removed lines; see GitHub link above)
+ 
+     function zJ(PP, JP) {
+       if ("loadoutPerks" === JP) {
+         var RP;
+         const JP = PP.loadoutPerks;
+         return (null !== (RP = JP.find((PP => PP.loadoutPerkEquipped))) && void 0 !== RP ? RP : JP[0]).loadoutPerkId
+       }
+       return fJ(PP, JP).loadoutSlotEquippedId
+     }
+     const pJ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var xJ = RP(40769),
+       LJ = RP(1521);
+     const HJ = {
+         loadoutPrimary: `${aP}:loadoutSlotPrimary`,
+         loadoutSecondary: `${aP}:loadoutSlotSecondary`,
+         loadoutOffensive: `${aP}:loadoutSlotOffensive`,
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5902-L5905` → after: `L829-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L829-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L829-L836) · [Before (L5902-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5902-L5905)

```diff
-         area: KP,
-         imageUrl: LU,
-         city: !1
-       };
+         section: "right",
+         pv: "bottom",
+         act: "top"
+       },
+       nJ = (0, AP.createContext)({
+         step: null,
+         targetRef: () => {}
+       });
```

#### 71. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5907-L5908` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L838-L843) · [Before (L5907-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5907-L5908)

```diff
-     function HU(xx) {
-       return xx >= 75 ? "face-smile" : xx >= 50 ? "face-diagonal-mouth" : xx >= 25 ? "face-worried" : "face-dizzy"
+     function DJ() {
+       const {
+         step: PP,
+         targetRef: JP
+       } = (0, AP.useContext)(nJ);
+       return (RP, AP) => (null === PP || void 0 === PP ? void 0 : PP.kind) === RP && PP.id === AP ? JP : void 0
```

#### 72. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5911-L5913` → after: `L846-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L846-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L846-L862) · [Before (L5911-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5911-L5913)

```diff
-     function BU(xx) {
-       const px = Math.round(xx);
-       return `${px>0?"+":""}${px}%`
+     function TJ(PP, JP) {
+       const RP = JP.loadoutTargetId;
+       if ("loadoutPerks" === JP.loadoutTargetSection) {
+         const JP = PP.loadoutPerks.find((PP => PP.loadoutPerkId === RP));
+         return {
+           name: JP.loadoutPerkName,
+           owned: JP.loadoutPerkOwned,
+           equipped: JP.loadoutPerkEquipped
+         }
+       }
+       const AP = fJ(PP, JP.loadoutTargetSection),
+         fP = AP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === RP));
+       return {
+         name: fP.loadoutOptionName,
+         owned: fP.loadoutOptionOwnedTier > 0,
+         equipped: AP.loadoutSlotEquippedId === RP
+ ... (1 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5916-L5927` → after: `L865-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L865-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L865-L874) · [Before (L5916-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5916-L5927)

```diff
-     function eU(xx) {
-       let {
-         controller: px
-       } = xx;
-       (0, vx.h)(kZ, null);
-       const gx = px.getMood();
-       return gx ? (0, qx.jsx)(lx.g, {
-         placement: "statBars",
-         children: (0, qx.jsx)(XU, {
-           mood: gx
-         })
-       }) : null
+     function hJ(PP, JP, RP, AP) {
+       const [fP, sP] = PP(`${aP}:${JP}`, {
+         [RP]: "\x01"
+       }).split("\x01");
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [fP, (0, hP.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: AP
+         }), sP]
+       })
```

#### 74. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5932` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L879-L881) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5932)

```diff
-         mood: px
+         view: JP,
+         onDismiss: RP,
+         children: fP
```

#### 75. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L5936-L6021` → after: `L885-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L885-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L885-L933) · [Before (L5936-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L5936-L6021)

```diff
-       } = (0, yx.D)(), Zx = function(xx) {
-         const [, px] = (0, Px.useState)(0);
-         return (0, Px.useEffect)((() => {
-           const gx = xx - performance.now();
-           if (gx <= 0) return;
-           const Zx = window.setTimeout((() => {
-             px((xx => xx + 1))
-           }), gx);
-           return () => {
-             window.clearTimeout(Zx)
-           }
-         }), [xx]), xx > performance.now()
-       }(px.restedEndsAt), {
-         energy: Ux,
-         breakEvenEnergy: bx,
-         luckPercent: Fx
- ... (70 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), SP = JP.loadout, GP = JP.open ? SP.loadoutWalkthrough.map((PP => ({
+         target: PP,
+         info: TJ(SP, PP)
+       }))).find((PP => {
+         let {
+           info: JP
+         } = PP;
+         return !JP.equipped
+       })) : void 0;
+       let lP = null,
+         wP = null;
+       if (void 0 !== GP) {
+         const {
+           target: PP,
+           info: RP
+         } = GP;
+ ... (33 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6027` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L939-L942) · [Before (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6027)

```diff
-         startedAt: px
+         target: JP,
+         placement: RP,
+         onDismiss: fP,
+         children: sP
```

#### 77. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6029-L6036` → after: `L944-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L944-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L944-L970) · [Before (L6029-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6029-L6036)

```diff
-       const gx = Math.max(0, Math.floor(-(0, RZ.d)(px)));
-       return (0, qx.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, qx.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(gx / 60), ":", String(gx % 60).padStart(2, "0")]
-         })
+       const {
+         t: SP
+       } = (0, gP.A)(), GP = (0, AP.useRef)(JP);
+       return GP.current = JP, (0, LJ.t)("popup", GP, fP), (0, hP.jsxs)(xJ.f, {
+         target: JP,
+         placement: RP,
+         className: "LoadoutWalkthroughStep",
+         spotlightMargin: 10,
+         children: [(0, hP.jsxs)("div", {
+           className: "LoadoutWalkthroughHeader",
+           children: [(0, hP.jsx)("img", {
+             className: "LoadoutWalkthroughPortrait",
+             src: pJ,
+             alt: "",
+             draggable: !1
+           }), (0, hP.jsx)("span", {
+ ... (11 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6039-L6100` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L973) · [Before (L6039-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6039-L6100)

```diff
-     const JU = "greenvilleSmugglerView",
-       QU = {
-         open: !1,
-         deals: [],
-         soldOutSlots: [],
-         selected: 0,
-         rotatesAtMs: 0,
-         statusKey: null,
-         boughtSlot: null
-       };
-     class KU extends Ip {
-       constructor(xx, px, gx, Zx) {
-         super(QU, xx, px), this.onBought = Zx, this.purchases = void 0, this.day = 0, this.select = xx => {
-           this.set({
-             ...this.getView(),
-             selected: xx
- ... (46 more removed lines; see GitHub link above)
+     const iJ = new Set(["loadoutStatReload", "loadoutStatResupply"]);
```

#### 79. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6104` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L977-L978) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6104)

```diff
-         deal: px
+         cost: JP,
+         loadout: RP
```

#### 80. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6108-L6112` → after: `L982-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L982-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L982-L999) · [Before (L6108-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6108-L6112)

```diff
-       } = (0, yx.D)(), [Zx, Px] = px;
-       return (0, qx.jsxs)(qx.Fragment, {
-         children: [(0, qx.jsx)(Tp, {
-           item: Zx
-         }), Px > 1 && ` ${gx("greenvilleGame:smugglerAmount",{amount:Px})}`]
+       } = (0, gP.A)();
+       return JP.loadoutCostCoins <= 0 && 0 === JP.loadoutCostParts.length ? (0, hP.jsx)("span", {
+         className: "LoadoutCost",
+         children: AP(`${aP}:loadoutFree`)
+       }) : (0, hP.jsxs)("span", {
+         className: "LoadoutCost",
+         children: [JP.loadoutCostCoins > 0 && (0, hP.jsx)(OP, {
+           itemName: YP,
+           amount: JP.loadoutCostCoins,
+           held: RP.loadoutCoins
+         }), JP.loadoutCostParts.map((PP => {
+           const JP = AJ(RP, PP.loadoutPartCurrency);
+           return (0, hP.jsx)(OP, {
+             itemName: JP.loadoutHeldPartItem,
+             amount: PP.loadoutPartAmount,
+             held: JP.loadoutHeldPartAmount
+ ... (2 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6115-L6118` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1002-L1006) · [Before (L6115-L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6115-L6118)

```diff
- 
-     function VU(xx, px) {
-       return xx.boughtSlot === px ? "bought" : xx.soldOutSlots.includes(px) ? "soldOut" : "forSale"
-     }
+     const mJ = {
+       loadoutStatFireRate: `${aP}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${aP}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${aP}:loadoutUnitSeconds`
+     };
```

#### 82. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6121-L6122` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1009) · [Before (L6121-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6121-L6122)

```diff
-       let [, , px, gx] = xx;
-       return px < gx
+       return "loadoutStatPotency" === PP.loadoutStatKind ? (0, uP.W)(PP.loadoutStatValue) : String(PP.loadoutStatValue)
```

#### 83. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6127-L6128` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1015) · [Before (L6127-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6127-L6128)

```diff
-         state: px,
-         deal: gx
+         option: RP
```

#### 84. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6132-L6144` → after: `L1019-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1019-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1019-L1071) · [Before (L6132-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6132-L6144)

```diff
-       } = (0, yx.D)();
-       return (0, qx.jsxs)(qx.Fragment, {
-         children: ["bought" === px && (0, qx.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: Zx("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === px && (0, qx.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: Zx("greenvilleGame:smugglerSoldOut")
-         }), "forSale" === px && MU(gx) && (0, qx.jsxs)("span", {
-           className: "GreenvilleBoardBadge",
-           children: [(0, qx.jsx)(Yp.b, {
-             name: "cloud-fog"
-           }), Zx("greenvilleGame:smugglerFogSale")]
+       } = (0, gP.A)(), fP = RP.loadoutOptionTiers, sP = null === (JP = fP[0]) || void 0 === JP ? void 0 : JP.loadoutTierStats.map((PP => PP.loadoutStatKind));
+       if (!sP || 0 === sP.length) return null;
+       const SP = RP.loadoutOptionOwnedTier,
+         GP = (PP, JP) => {
+           var RP;
+           return null === (RP = fP[PP]) || void 0 === RP ? void 0 : RP.loadoutTierStats.find((PP => PP.loadoutStatKind === JP))
+         };
+       return (0, hP.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, hP.jsx)("thead", {
+           children: (0, hP.jsxs)("tr", {
+             children: [(0, hP.jsx)("th", {}), fP.map(((PP, JP) => (0, hP.jsx)("th", {
+               className: wP()({
+                 Current: JP + 1 === SP,
+                 Next: JP === SP
+               }),
+ ... (37 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6157-L6158` → after: `L1079-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1079-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1079-L1081) · [Before (L6157-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6157-L6158)

```diff
-         gold: gx,
-         controller: Zx
+         controller: RP,
+         slot: AP,
+         option: fP
```

#### 86. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6162-L6183` → after: `L1085-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1085-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1085-L1114) · [Before (L6162-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6162-L6183)

```diff
-       } = (0, yx.D)(), Ux = px.selected, bx = px.deals[Ux], [Fx, , fx, zx] = bx, kx = VU(px, Ux), sx = fx > gx;
-       return (0, qx.jsxs)(yp, {
-         icon: (0, qx.jsx)(Cp, {
-           item: Fx
-         }),
-         name: (0, qx.jsx)(OU, {
-           deal: bx
-         }),
-         badges: (0, qx.jsx)(GU, {
-           state: kx,
-           deal: bx
-         }),
-         children: [(0, qx.jsx)("dl", {
-           className: "GreenvilleBoardFacts",
-           children: (0, qx.jsxs)("div", {
-             children: [(0, qx.jsx)("dt", {
- ... (6 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), SP = JP.loadout, GP = fP.loadoutOptionOwnedTier, lP = fP.loadoutOptionTiers.length, wP = AP.loadoutSlotEquippedId === fP.loadoutOptionId, IP = GP < lP ? fP.loadoutOptionTiers[GP].loadoutTierCost : null, jP = null !== IP && RJ(SP, IP), vP = fP.loadoutOptionI … [truncated]
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [(0, hP.jsx)(NJ, {
+           icon: fP.loadoutOptionIcon,
+           name: fP.loadoutOptionName,
+           status: 0 === GP ? sP(`${aP}:loadoutLocked`) : lP > 1 ? sP(`${aP}:loadoutTier`, {
+             tier: (0, uP.W)(GP)
+           }) : null,
+           locked: 0 === GP,
+           equipped: wP
+         }), (0, hP.jsx)("p", {
+           className: "BoardDescription",
+           children: fP.loadoutOptionDescription
+         }), (0, hP.jsx)(rJ, {
+           option: fP
+         }), (0, hP.jsxs)("div", {
+ ... (14 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6186-L6193` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1117-L1121) · [Before (L6186-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6186-L6193)

```diff
-           })
-         }), (0, qx.jsxs)("div", {
-           className: "GreenvilleBoardActions",
-           children: ["forSale" === kx && sx && (0, qx.jsx)("span", {
-             className: "GreenvilleBoardHint",
-             children: Px("greenvilleGame:smugglerRefusedMissingGold")
-           }), (0, qx.jsx)(qp.p, {
-             disabled: "forSale" !== kx || sx,
+           }), null === IP && lP > 1 && (0, hP.jsx)("span", {
+             className: "BoardHint",
+             children: sP(`${aP}:loadoutMaxed`)
+           }), GP > 0 && !wP && (0, hP.jsx)(yP.c, {
+             disabled: JP.pending,
```

#### 88. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6195` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1123) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6195)

```diff
-               Zx.buy(Ux)
+               RP.act("loadoutEquip", vP)
```

#### 89. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6197` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1125) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6197)

```diff
-             children: Px(SU[kx])
+             children: sP(`${aP}:loadoutEquip`)
```

#### 90. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6206` → after: `L1133-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1133-L1135) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6206)

```diff
-         controller: gx
+         view: JP,
+         controller: RP,
+         perk: AP
```

#### 91. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6208-L6228` → after: `L1137-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1137-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1137-L1140) · [Before (L6208-L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6208-L6228)

```diff
-       const Zx = (0, vx.h)(JU, gx.getView()),
-         Px = Up(),
-         {
-           t: Ux
-         } = (0, yx.D)(),
-         bx = (0, WU.e)(tU, Zx.rotatesAtMs, Zx.open);
-       return 0 === Zx.deals.length ? null : (0, qx.jsxs)(Hp, {
-         open: Zx.open,
-         onDismiss: gx.dismiss,
-         title: Ux("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
-         headerExtra: (0, qx.jsx)(Pg, {
-           children: (0, qx.jsx)("span", {
-             className: "GreenvilleBoardLevel",
-             children: bx
-           })
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: fP
+       } = (0, gP.A)(), sP = JP.loadout, SP = sJ(sP), GP = AP.loadoutPerkId, lP = DJ();
+       return (0, hP.jsxs)(hP.Fragment, {
```

#### 92. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6230-L6246` → after: `L1142-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1142-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1142-L1161) · [Before (L6230-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6230-L6246)

```diff
-           roomy: !0,
-           children: Zx.deals.map(((xx, px) => {
-             const [Ux, , bx] = xx, Fx = VU(Zx, px);
-             return (0, qx.jsxs)(Xp, {
-               icon: (0, qx.jsx)(Cp, {
-                 item: Ux
-               }),
-               name: (0, qx.jsx)(OU, {
-                 deal: xx
-               }),
-               selected: px === Zx.selected,
-               locked: "soldOut" === Fx,
-               className: Nx()("GreenvilleSmugglerPocket", {
-                 Bought: "bought" === Fx
-               }),
-               onSelect: () => {
- ... (1 more removed lines; see GitHub link above)
+           icon: AP.loadoutPerkIcon,
+           name: AP.loadoutPerkName,
+           status: AP.loadoutPerkOwned ? null : fP(`${aP}:loadoutLocked`),
+           locked: !AP.loadoutPerkOwned,
+           equipped: AP.loadoutPerkEquipped
+         }), (0, hP.jsx)("p", {
+           className: "BoardDescription",
+           children: AP.loadoutPerkDescription
+         }), (0, hP.jsxs)("div", {
+           ref: lP("act", GP),
+           className: "BoardActions",
+           children: [!AP.loadoutPerkOwned && (0, hP.jsxs)("div", {
+             className: "LoadoutBuy",
+             children: [(0, hP.jsx)(WJ, {
+               cost: AP.loadoutPerkCost,
+               loadout: sP
+ ... (4 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6248-L6384` → after: `L1163-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1163-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1163-L1179) · [Before (L6248-L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6248-L6384)

```diff
-               children: [(0, qx.jsx)(GU, {
-                 state: Fx,
-                 deal: xx
-               }), (0, qx.jsx)(gg, {
-                 amount: bx,
-                 vk: "forSale" === Fx ? Px : void 0,
-                 inTile: !0
-               })]
-             }, px)
-           }))
-         }), (0, qx.jsx)(uU, {
-           view: Zx,
-           gold: Px,
-           controller: gx
-         })]
-       })
- ... (121 more removed lines; see GitHub link above)
+               children: fP(`${aP}:loadoutUnlock`)
+             })]
+           }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && (0, hP.jsx)(yP.c, {
+             disabled: SP || JP.pending,
+             onClick: () => {
+               RP.act("loadoutEquip", GP)
+             },
+             children: fP(`${aP}:loadoutEquip`)
+           }), AP.loadoutPerkOwned && !AP.loadoutPerkEquipped && SP && (0, hP.jsx)("span", {
+             className: "BoardHint",
+             children: fP(`${aP}:loadoutSocketsFullHint`)
+           }), AP.loadoutPerkEquipped && (0, hP.jsx)(yP.O, {
+             disabled: JP.pending,
+             onClick: () => {
+               RP.act("loadoutUnequip", GP)
+             },
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6398-L6399` → after: `L1187-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1187-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1187-L1191) · [Before (L6398-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6398-L6399)

```diff
-         blade: px,
-         textRef: gx
+         icon: JP,
+         name: RP,
+         status: AP,
+         locked: fP,
+         equipped: sP
```

#### 95. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6401-L6412` → after: `L1193-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1193-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1193-L1208) · [Before (L6401-L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6401-L6412)

```diff
-       return (0, qx.jsxs)("span", {
-         ref: gx,
-         className: "GreenvilleNavBladeText",
-         children: [null !== px.number && (0, qx.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: px.number
-         }), (0, qx.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [px.street.shortName, " ", (0, qx.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: px.street.suffix
-           })]
+       const {
+         t: SP
+       } = (0, gP.A)();
+       return (0, hP.jsxs)(NP, {
+         icon: (0, hP.jsx)(WP, {
+           itemName: JP
+         }),
+         name: RP,
+         children: [null !== AP && (0, hP.jsx)("span", {
+           className: wP()("LoadoutStatusText", {
+             Locked: fP
+           }),
+           children: AP
+         }), sP && (0, hP.jsx)("span", {
+           className: "BoardBadge",
+           children: SP(`${aP}:loadoutEquippedBadge`)
```

#### 96. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6443-L6444` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1215-L1216) · [Before (L6443-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6443-L6444)

```diff
-         controller: gx,
-         nav: Zx
+         view: JP,
+         controller: RP
```

#### 97. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6446-L6558` → after: `L1218-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1218-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1218-L1239) · [Before (L6446-L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6446-L6558)

```diff
-       (0, vx.h)(zZ, null), (0, vx.h)(EP, null);
-       const {
-         t: Ux
-       } = (0, yx.D)(), bx = (0, cx.c)(), Fx = (0, Px.useRef)(null), fx = (0, Px.useRef)(null), zx = (0, Px.useRef)(null), sx = (0, Px.useRef)(null), ax = (0, Px.useRef)(null), wx = (0, Px.useRef)(null), Nx = (0, pg.g)("hiddenPlayerNames"), [Ix, dx] = (0, Px.useState)(null), {
-         top: Yx,
-         bottom: hx,
-         belowToasts: nx
-       } = (0, rU.q)(Ix, Ix, !1, !0), ox = gx.getPlace(), Lx = Zx.getAddress(), Tx = Zx.isInSewers(), Cx = ox && function(xx, px, gx, Zx, Px) {
-         if (Zx) return {
-           key: "sewers",
-           name: xx("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (px.kind) {
-           case "hudTown":
-             return "city" !== px.place ? {
- ... (97 more removed lines; see GitHub link above)
+       const AP = JP.loadout;
+       if ("loadoutPerks" === JP.slot) {
+         const PP = AP.loadoutPerks.find((PP => PP.loadoutPerkId === JP.selectedId));
+         return (0, hP.jsx)("section", {
+           className: "BoardDetail",
+           children: PP && (0, hP.jsx)(oJ, {
+             view: JP,
+             controller: RP,
+             perk: PP
+           })
+         })
+       }
+       const fP = fJ(AP, JP.slot),
+         sP = fP.loadoutSlotOptions.find((PP => PP.loadoutOptionId === JP.selectedId));
+       return (0, hP.jsx)("section", {
+         className: "BoardDetail",
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6564-L6568` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1245-L1246) · [Before (L6564-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6564-L6568)

```diff
-         title: px,
-         tagRef: gx,
-         job: Zx,
-         home: Px,
-         sewers: Ux
+         view: JP,
+         controller: RP
```

#### 99. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6570-L6585` → after: `L1248-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1248-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1248-L1289) · [Before (L6570-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6570-L6585)

```diff
-       return (0, qx.jsxs)("div", {
-         ref: gx,
-         className: Nx()("GreenvillePlaceTag", {
-           Sewers: Ux
-         }),
-         role: "status",
-         children: [null !== px.eyebrow && (0, qx.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
-           children: px.eyebrow
-         }), (0, qx.jsx)("strong", {
-           className: "GreenvillePlaceTagName",
-           children: px.name
-         }), Zx && (0, qx.jsx)(bb, {
-           job: Zx
-         }), Px && (0, qx.jsx)(fb, {
-           home: Px
+       const {
+         t: AP
+       } = (0, gP.A)(), fP = JP.loadout, sP = DJ();
+       return (0, hP.jsxs)("nav", {
+         className: "LoadoutKit",
+         "aria-label": AP(`${aP}:loadoutKit`),
+         children: [fP.loadoutSlots.map((PP => {
+           const fP = PP.loadoutSlotOptions.find((JP => JP.loadoutOptionId === PP.loadoutSlotEquippedId));
+           return (0, hP.jsxs)("button", {
+             ref: sP("section", PP.loadoutSlotKind),
+             type: "button",
+             className: wP()("LoadoutKitSlot", {
+               Selected: JP.slot === PP.loadoutSlotKind
+             }),
+             onClick: () => {
+               RP.selectSlot(PP.loadoutSlotKind)
+ ... (26 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6592` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1296-L1297) · [Before (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6592)

```diff
-         job: px
+         view: JP,
+         controller: RP
```

#### 101. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6596-L6609` → after: `L1301-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1301-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1301-L1322) · [Before (L6596-L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6596-L6609)

```diff
-       } = (0, yx.D)(), {
-         level: Zx,
-         expInto: Px,
-         expNeeded: Ux
-       } = px, bx = 0 === Ux;
-       return (0, qx.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, qx.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
-           children: (0, qx.jsx)(Ix.d, {
-             itemName: eZ[px.job],
-             amount: 0
-           })
+       } = (0, gP.A)(), fP = JP.loadout, sP = fP.loadoutPerks.filter((PP => PP.loadoutPerkEquipped)), SP = DJ();
+       return (0, hP.jsxs)("button", {
+         ref: SP("section", "loadoutPerks"),
+         type: "button",
+         className: wP()("LoadoutKitSlot", "LoadoutPerks", {
+           Selected: "loadoutPerks" === JP.slot
+         }),
+         onClick: () => {
+           RP.selectSlot("loadoutPerks")
+         },
+         children: [(0, hP.jsxs)("span", {
+           className: "LoadoutKitTop",
+           children: [(0, hP.jsx)("span", {
+             className: "LoadoutKitLabel",
+             children: AP(HJ.loadoutPerks)
+           }), (0, hP.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6611-L6634` → after: `L1324-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1324-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1324-L1344) · [Before (L6611-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6611-L6634)

```diff
-           className: "GreenvillePlaceTagLevel",
-           children: gx("greenvilleGame:levelShort", {
-             level: Zx
-           })
-         }), (0, qx.jsx)("div", {
-           className: "GreenvillePlaceTagBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": 100,
-           "aria-valuenow": bx ? 100 : Math.round(Px / Ux * 100),
-           children: (0, qx.jsx)("div", {
-             className: "GreenvillePlaceTagBarFill",
-             style: {
-               transform: `scaleX(${bx?1:Math.min(1,Px/Ux)})`
-             }
-           })
- ... (8 more removed lines; see GitHub link above)
+           className: "LoadoutSockets",
+           children: Array.from({
+             length: fP.loadoutMaxPerks
+           }, ((PP, JP) => {
+             const RP = sP[JP];
+             return (0, hP.jsxs)("span", {
+               className: wP()("LoadoutSocket", {
+                 Filled: RP,
+                 Empty: !RP
+               }),
+               children: [(0, hP.jsx)("span", {
+                 className: "LoadoutSocketWell",
+                 children: RP && (0, hP.jsx)(WP, {
+                   itemName: RP.loadoutPerkIcon
+                 })
+               }), (0, hP.jsx)("span", {
+ ... (5 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6641` → after: `L1351-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1351-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1351-L1359) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6641)

```diff
-         status: px
+         icon: JP,
+         name: RP,
+         selected: AP,
+         equipped: fP,
+         locked: sP,
+         ownedTier: SP,
+         tiers: GP,
+         buttonRef: lP,
+         onSelect: wP
```

#### 104. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6645-L6684` → after: `L1363-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1363-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1363-L1383) · [Before (L6645-L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6645-L6684)

```diff
-       } = (0, yx.D)();
-       switch (px.kind) {
-         case "hudTier":
-           return (0, qx.jsxs)("span", {
-             className: Nx()("GreenvillePlaceChip", {
-               Locked: px.locked
-             }),
-             children: [px.locked && (0, qx.jsx)(Yp.b, {
-               name: "lock"
-             }), gx(`greenvilleGame:${px.tierKey}`)]
-           });
-         case "hudBay":
-           return (0, qx.jsxs)("span", {
-             className: "GreenvillePlaceChip",
-             children: [gx("greenvilleGame:demolitionBayObject", {
-               material: gx(`greenvilleGame:${px.materialKey}`),
- ... (24 more removed lines; see GitHub link above)
+       } = (0, gP.A)();
+       return (0, hP.jsxs)(oP, {
+         icon: (0, hP.jsx)(WP, {
+           itemName: JP
+         }),
+         name: RP,
+         selected: AP,
+         locked: sP,
+         buttonRef: lP,
+         onSelect: wP,
+         children: [fP && (0, hP.jsx)("span", {
+           className: "BoardBadge",
+           children: IP(`${aP}:loadoutEquippedBadge`)
+         }), sP && (0, hP.jsx)("span", {
+           className: "BoardBadge Muted",
+           children: IP(`${aP}:loadoutLocked`)
+ ... (5 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6689` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1388-L1389) · [Before (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6689)

```diff
-         home: px
+         view: JP,
+         controller: RP
```

#### 106. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6691-L6811` → after: `L1391-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1391-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1391-L1405) · [Before (L6691-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6691-L6811)

```diff
-       const {
-         t: gx
-       } = (0, yx.D)();
-       return px.pvp || px.parkour || !px.visitorsAllowed ? (0, qx.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [px.pvp && (0, qx.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: gx("greenvilleGame:houseChipPvp")
-         }), px.parkour && (0, qx.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: gx("greenvilleGame:houseChipParkour")
-         }), !px.visitorsAllowed && (0, qx.jsxs)("span", {
-           className: "GreenvillePlaceChip Locked",
-           children: [(0, qx.jsx)(Yp.b, {
-             name: "lock"
-           }), gx("greenvilleGame:houseChipVisitorsOff")]
- ... (105 more removed lines; see GitHub link above)
+       const AP = JP.loadout,
+         fP = DJ();
+       if ("loadoutPerks" === JP.slot) return (0, hP.jsx)("div", {
+         className: "BoardTiles",
+         children: AP.loadoutPerks.map((PP => (0, hP.jsx)(qJ, {
+           icon: PP.loadoutPerkIcon,
+           name: PP.loadoutPerkName,
+           selected: JP.selectedId === PP.loadoutPerkId,
+           equipped: PP.loadoutPerkEquipped,
+           locked: !PP.loadoutPerkOwned,
+           ownedTier: 0,
+           tiers: 0,
+           buttonRef: fP("pv", PP.loadoutPerkId),
+           onSelect: () => {
+             RP.select(PP.loadoutPerkId)
```

#### 107. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6813-L6840` → after: `L1407-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1407-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1407-L1422) · [Before (L6813-L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6813-L6840)

```diff
-           case "tutJobs":
-             this.setCard({
-               kind: "jobs",
-               places: xx[1]
-             });
-             break;
-           case "tutHidden":
-             this.setCard(null);
-             break;
-           case "tutPicker": {
-             var px;
-             const [, gx, Zx, Px] = xx, Ux = this.view.picker;
-             null !== Px && this.tries.takeAnswer(Px), this.confirmedHouse = Zx, this.set({
-               ...this.view,
-               picker: {
-                 houses: gx.map((xx => {
- ... (12 more removed lines; see GitHub link above)
+         }, PP.loadoutPerkId)))
+       });
+       const sP = fJ(AP, JP.slot);
+       return (0, hP.jsx)("div", {
+         className: "BoardTiles",
+         children: sP.loadoutSlotOptions.map((PP => (0, hP.jsx)(qJ, {
+           icon: PP.loadoutOptionIcon,
+           name: PP.loadoutOptionName,
+           selected: JP.selectedId === PP.loadoutOptionId,
+           equipped: sP.loadoutSlotEquippedId === PP.loadoutOptionId,
+           locked: 0 === PP.loadoutOptionOwnedTier,
+           ownedTier: PP.loadoutOptionOwnedTier,
+           tiers: PP.loadoutOptionTiers.length,
+           buttonRef: fP("pv", PP.loadoutOptionId),
+           onSelect: () => {
+             RP.select(PP.loadoutOptionId)
```

#### 108. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6842-L6908` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1424-L1425) · [Before (L6842-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6842-L6908)

```diff
-           case "tutPickerClosed":
-             this.dropPickerPresses(), this.set({
-               ...this.view,
-               picker: null
-             });
-             break;
-           case "tutCelebrate":
-             this.celebrate(xx[1], xx[2]);
-             break;
-           case "tutHomeMarker":
-             this.set({
-               ...this.view,
-               homeMarker: xx[1]
-             })
-         }
-       }
- ... (51 more removed lines; see GitHub link above)
+         }, PP.loadoutOptionId)))
+       })
```

#### 109. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6916` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1430) · [Before (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6916)

```diff
-         controller: px
+         loadout: JP
```

#### 110. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6918-L6935` → after: `L1432-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1432-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1432-L1437) · [Before (L6918-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6918-L6935)

```diff
-       (0, vx.h)(zb, null);
-       const gx = px.getView().picker;
-       return (0, qx.jsx)(Lp.b, {
-         show: null !== gx,
-         forcePointerUnlock: null !== gx,
-         close: cb,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
-         ignorePressesAsShown: !0,
-         className: "GreenvilleHousePickerOverlay",
-         children: null !== gx && (0, qx.jsx)(db, {
-           picker: gx,
- ... (2 more removed lines; see GitHub link above)
+       return (0, hP.jsx)(cP, {
+         coins: JP.loadoutCoins,
+         children: JP.loadoutHeldParts.filter((PP => PP.loadoutHeldPartAmount > 0)).map((PP => (0, hP.jsx)(OP, {
+           itemName: PP.loadoutHeldPartItem,
+           amount: PP.loadoutHeldPartAmount
+         }, PP.loadoutHeldPartCurrency)))
```

#### 111. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6944-L6991` → after: `L1445-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1445-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1445-L1483) · [Before (L6944-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6944-L6991)

```diff
-       const {
-         t: Zx
-       } = (0, yx.D)();
-       return (0, qx.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": Ib,
-         children: [(0, qx.jsx)("h2", {
-           id: Ib,
-           className: "GreenvilleHousePickerTitle",
-           children: Zx("greenvilleGame:tutPickerTitle")
-         }), (0, qx.jsx)("div", {
-           className: "GreenvilleHousePickerHouses",
-           children: px.houses.map((xx => {
-             let {
- ... (32 more removed lines; see GitHub link above)
+       const RP = (0, IP.l)(vJ, JP.getSnapshot()),
+         {
+           t: AP
+         } = (0, gP.A)();
+       if (null === RP.loadout) return null;
+       const fP = RP.notice;
+       return (0, hP.jsx)(aJ, {
+         view: RP,
+         onDismiss: JP.dismiss,
+         children: (0, hP.jsxs)(iP, {
+           open: RP.open,
+           onDismiss: JP.dismiss,
+           title: AP(`${aP}:loadoutTitle`),
+           className: "ContainmentLoadoutPanel",
+           headerExtra: (0, hP.jsx)(dJ, {
+             loadout: RP.loadout
+ ... (23 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6999-L7007` → after: `L1487-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1487-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1487-L1510) · [Before (L6999-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L6999-L7007)

```diff
-     function ob(xx, px, gx, Zx, Ux) {
-       const bx = Ux ? null : Zx,
-         {
-           isTouchScreen: Fx
-         } = (0, ex.p)(["isTouchScreen"]),
-         fx = (0, cx.c)(),
-         zx = (0, Px.useRef)(1 / 0),
-         kx = px => () => {
-           performance.now() >= zx.current && !(0, qb.r)() && null === xx.getView().picker && px()
+     function BJ(PP, JP, RP) {
+       const AP = PP.locatorEntries.find((PP => PP.locatorEntryId === RP));
+       if (!AP) return null;
+       const fP = AP.locatorEntryName;
+       if ("locatorDisarm" === JP) return AP.locatorEntryArmed ? {
+         board: QJ(PP, null),
+         notice: CJ("locatorNoticeDisarmed", fP)
+       } : null;
+       if ("locatorArm" === JP) return AP.locatorEntryOwned && !AP.locatorEntryArmed ? {
+         board: QJ(PP, RP),
+         notice: CJ("locatorNoticeArmed", fP)
+       } : null;
+       if (AP.locatorEntryOwned || PP.locatorCoins < AP.locatorEntryPrice) return null;
+       const sP = QJ({
+         ...PP,
+         locatorCoins: PP.locatorCoins - AP.locatorEntryPrice
+ ... (8 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7009-L7016` → after: `L1512-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1512-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1512-L1513) · [Before (L7009-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7009-L7016)

```diff
-         sx = !Fx && !fx && (null !== gx || null !== bx),
-         ax = (0, nb.f)("hudCard", sx ? {
-           yes: gx && kx(gx),
-           no: bx && kx(bx)
-         } : null);
-       return (0, Px.useLayoutEffect)((() => {
-         zx.current = ax ? performance.now() + hb.u : 1 / 0
-       }), [ax, px]), ax
+         notice: CJ("locatorNoticeBought", fP)
+       }
```

#### 114. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7019-L7027` → after: `L1516-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1516-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1516-L1566) · [Before (L7019-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7019-L7027)

```diff
-     function Lb(xx) {
-       let {
-         keyCode: px
-       } = xx;
-       return (0, qx.jsx)(Xx.c, {
-         className: "GreenvilleTutorialCardKey",
-         keyCode: px,
-         padHidesKey: !0
-       })
+     function QJ(PP, JP) {
+       return {
+         ...PP,
+         locatorEntries: PP.locatorEntries.map((PP => {
+           const RP = PP.locatorEntryId === JP;
+           return PP.locatorEntryArmed === RP ? PP : {
+             ...PP,
+             locatorEntryArmed: RP
+           }
+         }))
+       }
+     }
+ 
+     function CJ(PP, JP) {
+       return {
+         locatorNoticeKey: PP,
+ ... (35 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7030-L7034` → after: `L1569-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1569-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1569-L1571) · [Before (L7030-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7030-L7034)

```diff
-         farm: "farming",
-         lumberMill: "woodcutting",
-         quarry: "mining",
-         marketStreet: "market",
-         demolitionYard: "demolition"
+         locatorContained: `${aP}:locatorFlavourContained`,
+         locatorEncountered: `${aP}:locatorFlavourEncountered`,
+         locatorUnseen: `${aP}:locatorFlavourUnseen`
```

#### 116. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7036` → after: `L1573-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1573-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1573-L1577) · [Before (L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7036)

```diff
-       Cb = new IZ.d;
+       bJ = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${aP}:locatorAttunedNormal`,
+         codexHardOnly: `${aP}:locatorAttunedHard`
+       };
```

#### 117. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7039-L7042` → after: `L1580-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1580-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1580-L1590) · [Before (L7039-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7039-L7042)

```diff
-       const [xx, px] = (0, Px.useState)(null);
-       return (0, Px.useLayoutEffect)((() => xx ? Cb.claim(xx) : void 0), [xx]), (0, qx.jsx)("div", {
-         ref: px,
-         className: "GreenvilleTutorialCardSlot"
+       return (0, hP.jsx)(hP.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((PP, JP) => (0, hP.jsx)("span", {
+           className: "LocatorFly",
+           children: (0, hP.jsx)("img", {
+             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
+             alt: "",
+             draggable: !1
+           })
+         }, JP)))
```

#### 118. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7048` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1596) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7048)

```diff
-         controller: px
+         entry: JP
```

#### 119. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7050-L7075` → after: `L1598-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1598-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1598-L1607) · [Before (L7050-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7050-L7075)

```diff
-       (0, vx.h)(zb, null);
-       const gx = (0, lZ.o)(NZ.l),
-         Zx = (0, lx.s)("topCentre"),
-         Ux = (0, IZ.g)(Cb),
-         bx = gx ? Ux : Zx,
-         [Fx] = (0, Px.useState)((() => {
-           const xx = document.createElement("div");
-           return xx.style.display = "contents", xx
-         }));
-       (0, Px.useLayoutEffect)((() => {
-         if (bx) return bx.append(Fx), () => {
-           Fx.remove()
-         }
-       }), [bx, Fx]);
-       const fx = px.getView().card;
-       return bx && (0, Bx.createPortal)((0, qx.jsxs)(qx.Fragment, {
- ... (10 more removed lines; see GitHub link above)
+       const {
+         t: RP
+       } = (0, gP.A)();
+       return JP.locatorEntryArmed ? (0, hP.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: RP(`${aP}:locatorArmedBadge`)
+       }) : JP.locatorEntryOwned ? (0, hP.jsx)("span", {
+         className: "BoardBadge",
+         children: RP(`${aP}:locatorOwnedBadge`)
+       }) : null
```

#### 120. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7080-L7082` → after: `L1612-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1612-L1614) · [Before (L7080-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7080-L7082)

```diff
-         card: px,
-         controller: gx,
-         wide: Zx
+         entry: JP,
+         coins: RP,
+         inTile: AP = !1
```

#### 121. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7103-L7130` → after: `L1617-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1617-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1617-L1620) · [Before (L7103-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7103-L7130)

```diff
-         wide: Zx,
-         fold: zx,
-         heading: (0, qx.jsxs)(qx.Fragment, {
-           children: [(0, qx.jsx)("span", {
-             className: "GreenvilleTutorialCardLine",
-             children: bx
-           }), Fx && (0, qx.jsxs)("span", {
-             className: "GreenvilleTutorialCardCount",
-             children: [(0, xp.e)(Math.min(px.count, px.goal)), "/", (0, xp.e)(px.goal)]
-           })]
-         }),
-         compactAction: sx,
-         body: Fx && (0, qx.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, qx.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+         itemName: YP,
+         amount: JP.locatorEntryPrice,
+         held: RP,
+         inTile: AP
```

#### 122. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7136` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1626) · [Before (L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7136)

```diff
-         card: px,
+         view: JP,
```

#### 123. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7138` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1628) · [Before (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7138)

```diff
-         wide: Zx
+         entry: AP
```

#### 124. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7142-L7181` → after: `L1632-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1632-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1632-L1676) · [Before (L7142-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7142-L7181)

```diff
-       } = (0, yx.D)(), Ux = () => {
-         gx.skip("guide")
-       }, bx = Db(), Fx = ob(gx, Nb(px), null, Ux, bx.compact);
-       return (0, qx.jsx)(Jb, {
-         wide: Zx,
-         fold: bx,
-         jobs: !0,
-         heading: (0, qx.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: Px("greenvilleGame:tutJobsTitle")
-         }),
-         body: (0, qx.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: px.places.map((xx => (0, qx.jsxs)("li", {
-             className: "GreenvilleTutorialCardJob",
-             children: [(0, qx.jsx)("span", {
- ... (24 more removed lines; see GitHub link above)
+       } = (0, gP.A)(), sP = AP.locatorEntryId, SP = JP.locators.locatorEntries.find((PP => PP.locatorEntryArmed && PP !== AP));
+       return (0, hP.jsxs)("div", {
+         className: "BoardActions",
+         children: [AP.locatorEntryArmed && (0, hP.jsx)(yP.O, {
+           disabled: JP.pending,
+           onClick: () => {
+             RP.act("locatorDisarm", sP)
+           },
+           children: fP(`${aP}:locatorDisarm`)
+         }), AP.locatorEntryOwned && !AP.locatorEntryArmed && (0, hP.jsx)(yP.c, {
+           disabled: JP.pending,
+           onClick: () => {
+             RP.act("locatorArm", sP)
+           },
+           children: fP(`${aP}:locatorArm`)
+         }), !AP.locatorEntryOwned && (0, hP.jsxs)("div", {
+ ... (29 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7187-L7189` → after: `L1682-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1682-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1682-L1684) · [Before (L7187-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7187-L7189)

```diff
-         owner: px,
-         skip: gx,
-         showKey: Zx
+         view: JP,
+         controller: RP,
+         entry: AP
```

#### 126. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7193-L7199` → after: `L1688-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1688-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1688-L1718) · [Before (L7193-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7193-L7199)

```diff
-       } = (0, yx.D)();
-       return (0, qx.jsxs)(qp.j, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: gx,
-         children: [Px("guide" === px ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Zx && (0, qx.jsx)(Lb, {
-           keyCode: "KeyX"
+       } = (0, gP.A)(), sP = bJ[AP.locatorEntryDifficulty];
+       return (0, hP.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, hP.jsxs)("div", {
+           className: wP()("LocatorLabel", {
+             Armed: AP.locatorEntryArmed
+           }),
+           children: [(0, hP.jsx)(NP, {
+             icon: (0, hP.jsx)(JR, {
+               entry: AP
+             }),
+             name: fP(`${aP}:locatorName`, {
+               name: AP.locatorEntryName
+             }),
+             children: (0, hP.jsx)(EJ, {
+               entry: AP
+ ... (15 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7217-L7228` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1725) · [Before (L7217-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7217-L7228)

```diff
-         wide: px,
-         fold: {
-           phone: gx,
-           expanded: Zx,
-           setExpanded: Px,
-           compact: Ux
-         },
-         jobs: bx = !1,
-         heading: Fx,
-         compactAction: fx,
-         body: zx,
-         actions: kx
+         controller: JP
```

#### 128. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7230-L7234` → after: `L1727-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1727-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1727-L1742) · [Before (L7230-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7230-L7234)

```diff
-       return (0, qx.jsxs)("div", {
-         className: Nx()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Wide: px,
-           Jobs: bx,
-           Compact: Ux
+       const RP = (0, IP.l)(MJ, JP.getSnapshot()),
+         {
+           t: AP
+         } = (0, gP.A)(),
+         fP = RP.locators;
+       if (null === fP) return null;
+       const sP = fP.locatorEntries.find((PP => PP.locatorEntryId === RP.selectedId)),
+         SP = RP.notice;
+       return (0, hP.jsxs)(iP, {
+         open: RP.open,
+         onDismiss: JP.dismiss,
+         title: AP(`${aP}:locatorTitle`),
+         className: "ContainmentLocatorPanel",
+         decor: (0, hP.jsx)(VJ, {}),
+         headerExtra: (0, hP.jsx)(cP, {
+           coins: fP.locatorCoins
```

#### 129. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7236-L7256` → after: `L1744-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1744-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1744-L1779) · [Before (L7236-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7236-L7256)

```diff
-         children: [(0, qx.jsxs)("div", {
-           className: "GreenvilleTutorialCardMain",
-           children: [(0, qx.jsxs)("div", {
-             className: "GreenvilleTutorialCardHead",
-             children: [gx && (0, qx.jsxs)("button", {
-               type: "button",
-               className: "GreenvilleTutorialCardToggle",
-               "aria-expanded": Zx,
-               ...(0, hU.g)((() => {
-                 Px(!Zx)
-               }), "pointerup"),
-               children: [Fx, (0, qx.jsx)("span", {
-                 className: "GreenvilleTutorialCardChevron",
-                 "aria-hidden": "true",
-                 children: Zx ? "\u25b4" : "\u25be"
-               })]
- ... (5 more removed lines; see GitHub link above)
+         statusRefused: null === SP || void 0 === SP ? void 0 : SP.locatorNoticeRefused,
+         status: (0, hP.jsxs)(hP.Fragment, {
+           children: [(0, hP.jsx)("span", {
+             className: "LocatorKeeperBadge",
+             children: AP(`${aP}:locatorKeeperName`)
+           }), null !== SP && AP(`${aP}:${SP.locatorNoticeKey}`, {
+             name: SP.locatorNoticeName
+           })]
+         }),
+         children: [(0, hP.jsx)("div", {
+           className: "BoardTiles",
+           children: fP.locatorEntries.map((PP => (0, hP.jsxs)(oP, {
+             icon: (0, hP.jsx)(JR, {
+               entry: PP
+             }),
+             name: PP.locatorEntryName,
+ ... (20 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7263` → after: `L1786-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1786-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1786-L1788) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7263)

```diff
-         controller: px
+         loadout: JP,
+         codex: RP,
+         locator: AP
```

#### 131. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7265-L7290` → after: `L1790-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1790-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1790-L1796) · [Before (L7265-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7265-L7290)

```diff
-       (0, vx.h)(zb, null), (0, vx.h)(jP, null);
-       const {
-         isTouchScreen: gx
-       } = (0, ex.p)(["isTouchScreen"]), {
-         t: Zx
-       } = (0, yx.D)(), Px = px.getTarget(), Ux = px.getShownHome();
-       return null === Px && null === Ux ? null : (0, qx.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== Px && (0, qx.jsx)(lP, {
-           bind: px.markers.bindMarker(kb),
-           look: "house",
-           label: Zx(Px.labelKey),
-           extra: gx && (0, qx.jsx)(Yp.b, {
-             name: "hand-back-point-up",
-             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
-           }),
- ... (10 more removed lines; see GitHub link above)
+       return (0, hP.jsxs)(hP.Fragment, {
+         children: [(0, hP.jsx)(KJ, {
+           controller: JP
+         }), (0, hP.jsx)(EP, {
+           controller: RP
+         }), (0, hP.jsx)(AR, {
+           controller: AP
```

#### 132. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7294-L7353` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1800) · [Before (L7294-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7294-L7353)

```diff
-     var Kb = gx(43345),
-       Wb = gx(43348);
-     class tb {
-       constructor(xx, px, gx) {
-         this.api = xx, this.localPlayerId = px, this.muffle = gx, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), xx.preloadSounds(["thunderRain"] … [truncated]
-       }
-       strike(xx, px, gx) {
-         const Zx = this.api.getCameraPosition(),
-           Px = Math.hypot(Zx[0] - xx, Zx[2] - px);
-         if (Px > 160) return;
-         if ("underground" !== this.muffle()) {
-           var Ux;
-           const xx = .55 * (1 - .6 * Px / 160) * (gx ? .35 : 1);
-           null === (Ux = this.flashAnimation) || void 0 === Ux || Ux.cancel(), this.flashAnimation = this.flash.animate([{
-             opacity: 0
-           }, {
- ... (44 more removed lines; see GitHub link above)
+     var sR = RP(42420);
```

#### 133. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7355-L7363` → after: `L1802-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1802-L1803) · [Before (L7355-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7355-L7363)

```diff
-       constructor(xx, px, gx) {
-         this.api = xx, this.localPlayerId = px, this.name = gx, this.sound = null, xx.preloadSounds([gx])
-       }
-       set(xx, px) {
-         0 === xx ? this.stop() : this.sound ? this.sound.setRelativeVolume(xx).setMuffle(px) : this.sound = this.api.playSound(this.localPlayerId, this.name, xx, 1, void 0, !0).setMuffle(px)
-       }
-       stop() {
-         var xx;
-         null === (xx = this.sound) || void 0 === xx || xx.stop(), this.sound = null
+       constructor(PP) {
+         this.sendMessageToServer = PP, this.replyTimer = null, this.listeners = new Set
```

#### 134. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7365-L7368` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1805-L1806) · [Before (L7365-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7365-L7368)

```diff
-     }
-     class Gb {
-       constructor(xx, px, gx) {
-         this.api = xx, this.localPlayerId = px, this.publishWeather = gx, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightni … [truncated]
+       isPending() {
+         return null !== this.replyTimer
```

#### 135. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7370-L7375` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1808-L1811) · [Before (L7370-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7370-L7375)

```diff
-       Ls(xx) {
-         if ("weather" === xx[0]) this.weather = xx[1], this.publishWeather(this.weather);
-         else if ("lightning" === xx[0]) {
-           var px, gx;
-           this.lightning.strike(xx[1], xx[2], null !== (px = null === (gx = this.precipitation) || void 0 === gx ? void 0 : gx.isRoofed()) && void 0 !== px && px)
-         } else this.inCabin = xx[1]
+       send(PP, JP) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, JP(), this.notify()
+         }), sR.b), this.sendMessageToServer(PP), this.notify(), !0)
```

#### 136. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7377-L7378` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1813-L1814) · [Before (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7377-L7378)

```diff
-       getWeather() {
-         return this.weather
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 137. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7380-L7389` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1816-L1818) · [Before (L7380-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7380-L7389)

```diff
-       frame(xx, px) {
-         this.inSewers = px;
-         const gx = performance.now(),
-           Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250);
-         if (this.lastMs = gx, this.shown !== this.weather && 0 === this.strength) {
-           var Px, Ux;
-           this.shown = this.weather;
-           const xx = null === (Px = Ob[this.shown]) || void 0 === Px ? void 0 : Px.style;
-           var bx;
-           if (xx && xx !== (null === (Ux = this.precipitation) || void 0 === Ux ? void 0 : Ux.style)) null === (bx = this.precipitation) || void 0 === bx || bx.dispose(), this.precipitation = new Kb.b(this.api, xx)
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 138. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7399-L7400` → after: `L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1822) · [Before (L7399-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7399-L7400)

```diff
-         var xx;
-         null === (xx = this.precipitation) || void 0 === xx || xx.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
+         this.settle(), this.listeners.clear()
```

#### 139. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7402-L7403` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1824-L1825) · [Before (L7402-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7402-L7403)

```diff
-       muffle() {
-         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
+       notify() {
+         for (const PP of this.listeners) PP()
```

#### 140. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7406-L7464` → after: `L1828-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1828-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1828-L1832) · [Before (L7406-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7406-L7464)

```diff
-     const Sb = {
-         farmGold: 1,
-         oreGold: 1,
-         deliveryGold: 1,
-         regrowTimeScale: 1,
-         smugglerPrice: 1
-       },
-       ub = {
-         clear: Sb,
-         rain: {
-           ...Sb,
-           farmGold: 1.2,
-           regrowTimeScale: .6
-         },
-         storm: {
-           ...Sb,
- ... (43 more removed lines; see GitHub link above)
+     var GR = RP(42524);
+     const lR = new Map([
+       ["npc_general", pJ],
+       ["npc_tentacle_guy", GR]
+     ]);
```

#### 141. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7467-L7498` → after: `L1835-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1835-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1835-L1838) · [Before (L7467-L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7467-L7498)

```diff
-       let {
-         controller: px
-       } = xx;
-       (0, vx.h)(Vb, null);
-       const {
-         t: gx
-       } = (0, yx.D)(), Zx = px ? px.getWeather() : "clear";
-       if ("clear" === Zx) return null;
-       const {
-         modifier: Px,
-         icon: Ux,
-         nameKey: bx,
-         perkKey: Fx,
-         perk: fx
-       } = ib[Zx], zx = gx(Fx, {
-         percent: Math.round(100 * Math.abs(ub[Zx][fx] - 1))
- ... (16 more removed lines; see GitHub link above)
+       const JP = lR.get(PP);
+       if (void 0 === JP) return null;
+       const RP = document.createElement("img");
+       return RP.src = JP, RP.alt = "", RP.draggable = !1, RP.style.imageRendering = "pixelated", RP
```

#### 142. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7500-L7516` → after: `L1840-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1840-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1840-L1847) · [Before (L7500-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7500-L7516)

```diff
-     const mb = function(xx, px, gx, Zx) {
-       let kx, {
-         localPlayerId: wx
-       } = Zx;
-       const Nx = new OZ((xx => {
-           Ux.m.Ak(tZ, xx)
-         })),
-         lx = new ax((xx => {
-           Ux.m.Ak(sx, xx)
-         }), Nx.holdFor),
-         Ix = {
-           onGain: () => {
-             kx.playSound(wx, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (xx, px) => {
-             kx.playSound(wx, "pickUp", .3, 1 + .5 * xx / Math.max(1, px - 1))
- ... (1 more removed lines; see GitHub link above)
+     const IR = function() {
+       let PP, JP = !1,
+         RP = null,
+         lP = null;
+       const wP = [],
+         IP = PP => {
+           for (const JP of wP) JP !== PP && JP.close();
+           (0, GP.E)()
```

#### 143. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7518-L7525` → after: `L1849-L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1849-L1850) · [Before (L7518-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7518-L7525)

```diff
-         cx = [],
-         vx = {
-           open: xx => {
-             for (const px of cx) px !== xx && px.onMenuClosed();
-             (0, fx.G)()
-           },
-           close: fx.p,
-           dismiss: fx.t
+         gP = PP => {
+           PP && (0, GP.s)()
```

#### 144. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7528-L7566` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1853) · [Before (L7528-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7528-L7566)

```diff
-           Ux.m.Ak(dg, xx)
-         }), vx, ((xx, px) => {
-           kx.sendMessageToServer("greenvilleOreSell", {
-             oreSellItem: xx,
-             greenvilleOreSellRequestId: px
-           })
-         })),
-         Yx = new dp((xx => {
-           Ux.m.Ak(cp, xx)
-         }), vx, ((xx, px) => {
-           kx.sendMessageToServer("greenvilleDemolitionPick", {
-             demolitionIndex: xx,
-             greenvilleDemolitionPickRequestId: px
-           })
-         })),
-         qx = new Vp((xx => {
- ... (23 more removed lines; see GitHub link above)
+           PP.sendMessageToServer(JP.messageType, JP.data)
```

#### 145. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7569-L7581` → after: `L1856-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1856-L1857) · [Before (L7569-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7569-L7581)

```diff
-           Ux.m.Ak(dP, xx)
-         }), vx, ox);
-       let Tx = null,
-         Cx = null,
-         Hx = null,
-         Bx = null;
-       const ex = new Ap((xx => {
-           Ux.m.Ak(jp, xx)
-         }), (xx => {
-           Ux.m.Ak(Rp, xx)
-         }), vx, (xx => {
-           kx.sendMessageToServer("greenvilleLumberAction", xx)
-         })),
+           SP.m.lg(vJ, PP, !0)
+         }), IP, gP, jP),
```

#### 146. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7583-L7588` → after: `L1859-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1859-L1860) · [Before (L7583-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7583-L7588)

```diff
-           Ux.m.Ak(Wg, xx)
-         }), (xx => {
-           Ux.m.Ak(tg, xx)
-         }), vx, (xx => {
-           kx.sendMessageToServer("greenvilleFarmAction", xx)
-         })),
+           SP.m.lg(kP, PP, !0)
+         }), IP, gP),
```

#### 147. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7590-L7603` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1862-L1864) · [Before (L7590-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7590-L7603)

```diff
-           Ux.m.Ak(JU, xx)
-         }), vx, ((xx, px, gx) => {
-           kx.sendMessageToServer("greenvilleSmuggle", {
-             smugglerDay: xx,
-             smugglerSlot: px,
-             greenvilleSmuggleRequestId: gx
-           })
-         }), (() => {
-           (0, bx.d)(kx, wx)
-         }));
-       cx.push(dx, Yx, qx, ex, Xx, yx, Lx);
-       let Dx = null,
-         Jx = null,
-         Qx = null;
+           SP.m.lg(MJ, PP, !0)
+         }), IP, gP, jP);
+       wP.push(vP, yP, zP);
```

#### 148. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7606-L7665` → after: `L1867-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1867-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1867-L1872) · [Before (L7606-L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7606-L7665)

```diff
-           kx = xx, ox.start(xx), Tx = new vP(hx), Cx = new kP(xx, hx), Bx = gx ? null : new Gb(xx, wx, (xx => {
-             Ux.m.Ak(Vb, xx)
-           })), Hx = new lb(new zx.c(cP, "greenvilleGame:marketDistance"), (xx => {
-             Ux.m.Ak(zb, xx)
-           }), (px => {
-             xx.sendMessageToServer("greenvilleTutorialAction", px)
-           }), Nx.celebrate, ox), Dx = (0, fx.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Pb, {
-             controller: nx,
-             nav: ox
-           }), (0, Px.createElement)(Ex, {
-             controller: lx
-           }), (0, Px.createElement)(SZ, {
-             controller: Nx
-           }), (0, Px.createElement)(wP, {
-             market: hx,
-             markers: Tx
- ... (44 more removed lines; see GitHub link above)
+           PP = JP, RP = (0, GP.R)(null, {
+             content: (0, AP.createElement)(fR, {
+               loadout: vP,
+               codex: yP,
+               locator: zP
+             }),
```

#### 149. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7667` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1874) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7667)

```diff
-               for (const xx of cx) xx.onMenuClosed()
+               for (const PP of wP) PP.close()
```

#### 150. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7669-L7678` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1876) · [Before (L7669-L7678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7669-L7678)

```diff
-           }), Jx = (0, fx.P)(Lx.open), Qx = (0, Fx.q)({
-             id: "greenvilleMap",
-             labelKey: "greenvilleGame:map",
-             icon: {
-               kind: "item",
-               name: "Compass"
-             },
-             panel: !0,
-             onClick: Lx.open
-           })
+           }), lP = (0, sP.g)(wR)
```

#### 151. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7680-L7682` → after: `L1878-L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1878-L1879) · [Before (L7680-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7680-L7682)

```diff
-         onClose: () => {
-           var xx;
-           Dx(), Jx(), Qx(), ox.dispose(), Nx.dispose(), lx.dispose(), dx.dropPresses(), Yx.dropPresses(), qx.dropPresses(), Tx.waypoints.dispose(), Cx.dispose(), ex.dropPresses(), Xx.dropPresses(), Hx.dispose(), yx.dropPresses(), null === (xx = Bx) || void 0 === xx || xx.dispose( … [truncated]
+         onReceivedMessageFromServer: (PP, JP) => {
+           "containmentLoadout" === PP ? vP.Xg(JP) : "containmentLoadoutClose" === PP ? vP.isOpen() && (vP.close(), (0, GP.q)()) : "containmentCodex" === PP ? yP.Xg(JP) : "containmentLocator" === PP && zP.Xg(JP)
```

#### 152. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7684-L7687` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1881-L1882) · [Before (L7684-L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7684-L7687)

```diff
-         onAfterRender: (xx, px) => {
-           var gx;
-           const Zx = kx.getPositionView(wx);
-           Tx.frame(px, Zx), Cx.frame(), Hx.frame(px, Zx), ox.frame(px, Zx, kx.isLocalPlayerInVehicle()), null === (gx = Bx) || void 0 === gx || gx.frame(px.cameraPosition, ox.isInSewers())
+         cg: () => {
+           JP || fP.e.get("loadingOverlayVisible") || (JP = !0, PP.sendMessageToServer("containmentEntered", null))
```

#### 153. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7689-L7690` → after: `L1884-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1884-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1884-L1888) · [Before (L7689-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7689-L7690)

```diff
-         onReceivedMessageFromServer: (xx, px) => {
-           "greenvilleBackpack" === xx ? lx.Ls(px) : "greenvilleOreBuyer" === xx ? dx.Ls(px) : "greenvilleLumberMill" === xx ? ex.Ls(px) : "greenvilleDemolition" === xx ? Yx.Ls(px) : "greenvilleGarage" === xx ? qx.Ls(px) : "greenvilleFarmBoard" === xx ? Xx.Ls(px) : "greenvilleSmug … [truncated]
+         onClose: () => {
+           var PP, JP;
+           null === (PP = RP) || void 0 === PP || PP(), RP = null, null === (JP = lP) || void 0 === JP || JP(), lP = null;
+           for (const RP of wP) RP.dispose();
+           jP.dispose()
```

#### 154. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7695-L7750` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1893-L1894) · [Before (L7695-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7695-L7750)

```diff
-   43345: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Px
-     });
-     var Zx = gx(110);
-     class Px {
-       constructor(xx, px) {
-         this.api = xx, this.style = px, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Zx.isMobile)() ? px.touch : px.d … [truncated]
-         const {
-           half: gx,
-           low: Px,
-           high: Ux
-         } = px.box;
-         this.boxHalfExtents = [gx, (Ux - Px) / 2, gx]
-       }
-       onAfterRender(xx) {
- ... (40 more removed lines; see GitHub link above)
+   43472: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
```

#### 155. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7752-L7758` → after: `L1896-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1896-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1896-L1897) · [Before (L7752-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7752-L7758)

```diff
-   43310: (xx, px, gx) => {
-     function Zx(xx) {
-       return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
-     }
-     gx.d(px, {
-       c: () => Zx
-     })
+   43474: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
```

#### 156. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7760-L7851` → after: `L1899-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1899-L1900) · [Before (L7760-L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7760-L7851)

```diff
-   43348: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => sx,
-       d: () => fx
-     });
-     var Zx = gx(3595),
-       Px = gx(42206);
- 
-     function Ux(xx, px, gx, Zx) {
-       let [Px, Ux, bx] = xx;
-       return [{
-         timeFraction: 0,
-         minColor: [Px, Ux, bx, 0]
-       }, {
-         timeFraction: gx,
-         minColor: [Px, Ux, bx, px]
- ... (76 more removed lines; see GitHub link above)
+   43478: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
```

#### 157. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L7853-L7892` → after: `L1902-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L1902-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/247.js#L1902-L1957) · [Before (L7853-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/247.js#L7853-L7892)

```diff
-   43326: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Fx,
-       g: () => bx
-     });
-     var Zx = gx(11659);
-     const Px = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Ux = [150, 150, 150],
-       bx = -2147483648;
-     class Fx {
-       constructor(xx) {
-         this.averages = xx, this.byId = new Map
-       }
- ... (24 more removed lines; see GitHub link above)
+   43487: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/brood-father.e48391955a574c1155fa.webp"
+   },
+   43489: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
+   },
+   43494: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
+   },
+   43498: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
+   },
+   43502: (PP, JP, RP) => {
+     PP.exports = RP.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
+   },
+   43509: (PP, JP, RP) => {
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248, 272];
+ export const ids = [248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   39277: (xx, px, gx) => {
+   37164: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L6-L7)

```diff
-       e: () => zx,
-       f: () => fx
+       d: () => fP,
+       h: () => SP,
+       k: () => sP
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L9-L27` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L10-L13) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L9-L27)

```diff
-     var Zx = gx(39266),
-       Px = gx(39262);
-     const Ux = 16,
-       bx = 40;
-     let Fx = null;
- 
-     function fx(xx) {
-       const px = kx({
-         canvas: xx,
-         x: 0,
-         width: xx.width
-       }, bx);
-       if (null === px || !(0, Zx.c)(px.pixels)) return null;
-       const gx = new Uint8Array(px.cols * px.rows);
-       for (let Zx = 0; Zx < gx.length; Zx++) gx[Zx] = 0 !== px.pixels[4 * Zx + 3] ? 1 : 0;
-       return {
- ... (3 more removed lines; see GitHub link above)
+     var AP = RP(71);
+     const fP = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L29` → after: `L15-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L15-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L15-L45) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L29)

```diff
-     }
+       getInFlight(PP) {
+         var JP;
+         return null !== (JP = this.inFlight.get(PP)) && void 0 !== JP ? JP : 0
+       }
+       setInFlight(PP, JP) {
+         this.getInFlight(PP) !== JP && (this.inFlight.set(PP, JP), this.notify())
+       }
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
+         }
+       }
+       getLanding(PP) {
+         var JP, RP;
+         return null !== (JP = null === (RP = this.landings.get(PP)) || void 0 === RP ? void 0 : RP.at(-1)) && void 0 !== JP ? JP : null
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L31-L33` → after: `L47-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L47-L54) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L31-L33)

```diff
-     function zx(xx) {
-       const px = kx((0, Px.c)(xx), Ux);
-       return null !== px && (0, Zx.c)(px.pixels)
+     function sP(PP, JP) {
+       const [RP, sP] = (0, AP.useState)((() => fP.getInFlight(PP)));
+       return (0, AP.useLayoutEffect)((() => {
+         const JP = () => {
+           sP(fP.getInFlight(PP))
+         };
+         return JP(), fP.subscribe(JP)
+       }), [PP]), Math.max(0, JP - RP)
```

#### 7. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L37-L53` → after: `L58-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L58-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L58-L61) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L37-L53)

```diff
-       let {
-         canvas: gx,
-         x: Zx,
-         width: Px
-       } = xx;
-       if (0 === Px || 0 === gx.height) return null;
-       if (Fx ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Fx) return null;
-       const Ux = Fx.canvas;
-       Ux.height = Math.min(gx.height, px), Ux.width = Math.max(1, Math.round(Px * Ux.height / gx.height));
-       const bx = Fx;
-       return bx.imageSmoothingQuality = "high", bx.drawImage(gx, Zx, 0, Px, gx.height, 0, 0, Ux.width, Ux.height), {
-         cols: Ux.width,
-         rows: Ux.height,
-         pixels: bx.getImageData(0, 0, Ux.width, Ux.height).data
- ... (1 more removed lines; see GitHub link above)
+       let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, AP.useLayoutEffect)((() => {
+         if (RP) return fP.addLanding(PP, JP.current)
+       }), [PP, JP, RP])
```

#### 8. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L56` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L64) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L56)

```diff
-   39280: (xx, px, gx) => {
+   43649: (PP, JP, RP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L58-L59` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L66) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L58-L59)

```diff
-       b: () => Ux,
-       f: () => Fx
+       d: () => fP
```

#### 10. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L61-L67` → after: `L68-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L68-L86) · [Before (L61-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L61-L67)

```diff
-     var Zx = gx(792),
-       Px = gx(4117);
-     const Ux = 30,
-       bx = 1e4;
- 
-     function Fx(xx, px, gx) {
-       for (const bx of Zx.n) {
+     var AP = RP(43656);
+     async function fP() {
+       const {
+         averageColors: PP
+       } = await RP.e(263).then((() => RP(37343)));
+       return new AP.e(PP)
+     }
+   },
+   43627: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => lP
+     });
+     var AP = RP(40554),
+       fP = RP(1442),
+       sP = RP(1486),
+       SP = RP(42437),
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L69` → after: `L88-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L88-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L88-L182) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L69)

```diff
-         xx.setCosmetic(bx, null !== (Ux = px.cosmetics[bx]) && void 0 !== Ux ? Ux : (0, Px.e)(bx))
+         this.classes = PP, this.distanceKey = JP, this.markers = new Map, this.refs = new Map, this.viewport = {
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.render = null, this.Yy = !1, this.ZH = () => {
+           this.viewport = {
+             width: window.innerWidth,
+             height: window.innerHeight
+           }
+         }, window.addEventListener("resize", this.ZH), null === (RP = window.visualViewport) || void 0 === RP || RP.addEventListener("resize", this.ZH)
+       }
+       bindMarker(PP) {
+         const JP = this.refs.get(PP);
+         if (JP) return JP;
+         const RP = JP => {
+           var AP;
+           null === (AP = this.markers.get(PP)) || void 0 === AP || AP.stopObserving(), this.markers.delete(PP), JP && !this.Yy ? (this.markers.set(PP, this.mount(JP)), this.refs.set(PP, RP)) : this.refs.delete(PP)
+ ... (79 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L82` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L186) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L82)

```diff
-   39283: (xx, px, gx) => {
+   43637: (PP, JP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L84` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L188) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L84)

```diff
-       rasterNametag: () => bx
+       default: () => ES
```

#### 14. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L86-L111` → after: `L190-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L190-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L190-L286) · [Before (L86-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L86-L111)

```diff
-     var Zx = gx(39289),
-       Px = gx(39293),
-       Ux = gx(39391);
-     async function bx(xx) {
-       var px;
-       await Ux.l.load();
-       const gx = {
-           name: xx.name,
-           info: null,
-           colour: null !== (px = xx.nameColour) && void 0 !== px ? px : "default",
-           ranks: xx.ranks,
-           effects: [],
-           health: null,
-           Gb: null,
-           hideNameSeed: null,
-           player: !xx.isYou && void 0 === xx.relation
- ... (10 more removed lines; see GitHub link above)
+     const AP = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var fP = RP(71),
+       sP = RP(23),
+       SP = RP(42657),
+       GP = RP(3904),
+       lP = RP(3902),
+       wP = RP(43627),
+       IP = RP(4500);
+     const gP = "greenvilleBackpackView";
+     class jP {
+       constructor(PP, JP) {
+         this.lg = PP, this.onCentredBurst = JP, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L114-L138` → after: `L289-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L289-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L289-L349) · [Before (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L114-L138)

```diff
-   },
-   39262: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => nx,
-       g: () => ox,
-       k: () => Tx,
-       o: () => Lx
-     });
-     var Zx = gx(39250),
-       Px = gx(5530),
-       Ux = gx(39266),
-       bx = gx(5544);
-     const Fx = new(gx(39271).d)(new URL(gx.p + gx.u(43), gx.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
- ... (9 more removed lines; see GitHub link above)
+     var vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(40473),
+       pP = RP(2537),
+       xP = RP(4739),
+       LP = RP(1781);
+     const HP = RP.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
+     const ZP = RP.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
+     var nP = RP(1536);
+     const DP = {
+         rucksack: {
+           className: "Rucksack",
+           back: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAgAElEQVR42u3dCZgsV1k38Pk+c++dXqd79n1funt6uqd79qVn37e75M7dl5CEkIQsJCRAEiAJBAUUWURRfCAIRlBABP2QRUBQZBFBPhBBBZVFg5oQboCEkHuP76nu6qmuPrVX9VTVOfU8/yeQyZ1770z95j116pz3lJXt4 … [truncated]
+           front: null
+         },
+         basket: {
+ ... (45 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L141` → after: `L352-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/248.js#L352-L362) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/248.js#L141)

```diff
-       return !wx && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, zx.isWebKit)()
+       for (const {
+           back: PP,
+           front: JP
+         }
+         of Object.values(DP))
+         for (const RP of null === JP ? [PP] : [PP, JP]) {
+           const PP = new Image;
+           PP.src = RP, PP.decode().catch((PP => {
+             console.error("[greenville] bag art failed to load", RP, PP)
+           }))
+         }
```
