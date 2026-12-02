# Changed — Bundle Modifications Report (Part 006 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `6 / 79` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L787-L788` → after: `L1079-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1079-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/128.js#L1079-L1112) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/128.js#L787-L788)

```diff
-     function gr(rr, Lr, tr, pr) {
-       return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
+     function po(UU, oU) {
+       switch (oU.type) {
+         case "focus":
+           return ko(ko({}, UU), {}, {
+             YB: !0
+           });
+         case "blur":
+           return ko(ko({}, UU), {}, {
+             YB: !1
+           });
+         case "openDialog":
+           return ko(ko({}, ho), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return ko(ko({}, UU), {}, {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 191];
+ export const ids = [129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L89` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L4) · [Before (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L4-L89)

```diff
-   10344: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => AL
-     });
-     var pr = tr(1746),
-       sr = tr(26),
-       Kr = tr(5848),
-       Cr = tr(72),
-       br = tr(1669);
-     var kr = tr(2237),
-       Sr = tr(1735),
-       Rr = tr(1583),
-       Nr = tr(1317),
-       yr = tr(10351),
-       qr = tr(10353),
-       Br = tr(5741),
- ... (70 more removed lines; see GitHub link above)
+   6491: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L91-L119` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L6-L19) · [Before (L91-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L91-L119)

```diff
-       let {
-         onRetry: Lr,
-         onSkip: tr
-       } = rr;
-       return mr(), (0, hr.jsx)(Or.e, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: Lr
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: tr
-         }
- ... (13 more removed lines; see GitHub link above)
+       return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, qU(UU)
+     }
+     Object.defineProperty(oU, "__esModule", {
+       value: !0
+     }), oU.default = void 0;
+     var RU = TU(yU(1350)),
+       DU = function(UU, oU) {
+         if (!oU && UU && UU.__esModule) return UU;
+         if (null === UU || "object" !== qU(UU) && "function" !== typeof UU) return {
+           default: UU
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L121-L124` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L21-L35) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L121-L124)

```diff
-       return null === Lr || void 0 === Lr || Lr.addEventListener("abort", sr, {
-         once: !0
-       }), await pr.getResult(), null === Lr || void 0 === Lr || Lr.removeEventListener("abort", sr), tr && !(null !== Lr && void 0 !== Lr && Lr.aborted)
-     }
+         var yU = nU(oU);
+         if (yU && yU.has(UU)) return yU.get(UU);
+         var RU = {},
+           DU = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         for (var VU in UU)
+           if ("default" !== VU && Object.prototype.hasOwnProperty.call(UU, VU)) {
+             var kU = DU ? Object.getOwnPropertyDescriptor(UU, VU) : null;
+             kU && (kU.get || kU.set) ? Object.defineProperty(RU, VU, kU) : RU[VU] = UU[VU]
+           } RU.default = UU, yU && yU.set(UU, RU);
+         return RU
+       }(yU(68)),
+       VU = TU(yU(6446)),
+       kU = TU(yU(6496)),
+       MU = yU(6505),
+       ZU = yU(1548);
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L127-L130` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L38-L43) · [Before (L127-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L127-L130)

```diff
-       return Vr(((rr, Lr) => (0, hr.jsx)(Qr, {
-         onRetry: rr,
-         onSkip: Lr
-       })), rr)
+       if ("function" !== typeof WeakMap) return null;
+       var oU = new WeakMap,
+         yU = new WeakMap;
+       return (nU = function(UU) {
+         return UU ? yU : oU
+       })(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L146-L166` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L47-L48) · [Before (L146-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L146-L166)

```diff
-       rr.setGamePackConfirm(Ur), LL = rr
-     }
-     var pL = tr(5079),
-       sL = tr(50),
-       KL = tr(4815),
-       CL = tr(6316);
-     const bL = 1e4;
-     async function kL(rr, Lr) {
-       const tr = await (0, dr.c)(Lr);
-       if (tr) return {
-         pack: tr,
-         key: Lr
-       };
-       const pr = await er.userContextManager.getCurrentUserContext(),
-         sr = (await Ir.c.getGame(pr, rr, !0)).customTexturePackKey;
-       if (!sr) return null;
- ... (5 more removed lines; see GitHub link above)
+       return UU && UU.__esModule ? UU : {
+         default: UU
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L170-L215` → after: `L52-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L52-L79) · [Before (L170-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L170-L215)

```diff
-     function SL(rr) {
-       let {
-         schematicId: Lr,
-         texturePackKey: tr,
-         fetched: pr,
-         onClose: sr
-       } = rr;
-       const [Kr, br] = (0, Cr.useState)("prompt"), [kr, Sr] = (0, Cr.useState)(null), Rr = (0, pL.d)();
- 
-       function Nr() {
-         sr()
-       }
-       return "prompt" === Kr ? (0, hr.jsx)(Gr, {
-         onApply: async function() {
-           br("downloading");
-           try {
- ... (30 more removed lines; see GitHub link above)
+     function hU(UU, oU) {
+       var yU = "undefined" !== typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+       if (!yU) {
+         if (Array.isArray(UU) || (yU = function(UU, oU) {
+             if (!UU) return;
+             if ("string" === typeof UU) return PU(UU, oU);
+             var yU = Object.prototype.toString.call(UU).slice(8, -1);
+             "Object" === yU && UU.constructor && (yU = UU.constructor.name);
+             if ("Map" === yU || "Set" === yU) return Array.from(UU);
+             if ("Arguments" === yU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(yU)) return PU(UU, oU)
+           }(UU)) || oU && UU && "number" === typeof UU.length) {
+           yU && (UU = yU);
+           var qU = 0,
+             RU = function() {};
+           return {
+             s: RU,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L222-L240` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L82) · [Before (L222-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L222-L240)

```diff
-       }) : "refused" === Kr ? (0, hr.jsx)(Or.e, {
-         icon: "face-worried",
-         title: "customTexturePack:cantApplyTitle",
-         subtitle: "customTexturePack:gamePackHasExternalUrls",
-         confirm: {
-           text: "general:continue",
-           onClick: Nr
-         }
-       }) : null
-     }
-     async function RL(rr, Lr) {
-       await or.c.indexedDbValuesAreLoaded();
-       const tr = await er.userContextManager.getCurrentUserContext(),
-         pr = (0, Dr.m)(rr);
-       let sr;
-       try {
- ... (3 more removed lines; see GitHub link above)
+         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L242-L256` → after: `L84-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L84-L102) · [Before (L242-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L242-L256)

```diff
-       if (null !== Lr && void 0 !== Lr && Lr.aborted) return;
-       const Kr = sr.customTexturePackKey;
-       if (!Kr) return void(or.c.isUsingTemporaryTexturePack() && ((0, wr.reloadBloxd)(), await new Promise((() => {}))));
-       if (or.c.isUsingTemporaryTexturePack() && or.c.getTemporaryTexturePackSource() === Kr) return;
-       let Cr;
-       if (!or.c.isUsingTemporaryTexturePack() && or.c.getId() === Pr.n.CUSTOM) {
-         let rr, tr;
-         try {
-           rr = await Promise.race([kL(pr, Kr), new Promise((rr => {
-             tr = window.setTimeout(rr, bL)
-           }))])
-         } catch (Sr) {
-           console.error("Failed to fetch the game's texture pack to compare", Sr)
-         } finally {
-           window.clearTimeout(tr)
+       var DU, VU = !0,
+         kU = !1;
+       return {
+         s: function() {
+           yU = yU.call(UU)
+         },
+         n: function() {
+           var UU = yU.next();
+           return VU = UU.done, UU
+         },
+         e: function(UU) {
+           kU = !0, DU = UU
+         },
+         f: function() {
+           try {
+             VU || null == yU.return || yU.return()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L279-L291` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L106-L110) · [Before (L279-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L279-L291)

```diff
-     var NL = tr(10381),
-       yL = tr(5331),
-       qL = tr(2074),
-       BL = tr(10378),
-       aL = tr(2039),
-       eL = tr(10387),
-       ZL = tr(2512),
-       vL = tr(10393),
-       wL = tr(5058);
-     class xL extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+ 
+     function PU(UU, oU) {
+       (null == oU || oU > UU.length) && (oU = UU.length);
+       for (var yU = 0, qU = new Array(oU); yU < oU; yU++) qU[yU] = UU[yU];
+       return qU
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L305-L306` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L113-L117) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L305-L306)

```diff
-     function nL() {
-       !(0, iL.l)("portrait_fov_v1") && (0, YL.h)() && ((0, iL.p)("portrait_fov_v1"), (0, FL.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, EL.flushClientAnalyticsEvents)())
+     function pU(UU, oU) {
+       for (var yU = 0; yU < oU.length; yU++) {
+         var qU = oU[yU];
+         qU.enumerable = qU.enumerable || !1, qU.configurable = !0, "value" in qU && (qU.writable = !0), Object.defineProperty(UU, qU.key, qU)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L311-L312` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L121-L123) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L311-L312)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Fr.k)();
-       return (0, Fr.g)((0, Yr.d)(rr, Lr), tr)
+       return mU = Object.setPrototypeOf || function(UU, oU) {
+         return UU.__proto__ = oU, UU
+       }, mU(UU, oU)
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L315-L317` → after: `L126-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L126-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L126-L148) · [Before (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L315-L317)

```diff
-     function JL() {
-       const rr = sr.d.get("clientEscMenuOptions");
-       kr.gameBridge.send("setLookSensitivity", sr.d.get("isTouchScreen") ? (0, HL.G)(rr) : rr.mouseSensitivity)
+     function CU(UU) {
+       var oU = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (UU) {
+           return !1
+         }
+       }();
+       return function() {
+         var yU, RU = KU(UU);
+         if (oU) {
+           var DU = KU(this).constructor;
+           yU = Reflect.construct(RU, arguments, DU)
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L322-L324` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L152-L153) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L322-L324)

```diff
-       if (null === rr || void 0 === rr || !rr.isError()) return !1;
-       const Lr = rr.asError();
-       return Lr.code === ar.n.REQUEST_TO_MATCHMAKING && !(0, lL.b)(Lr.debugResult.error)
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L328` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L157-L159) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L328)

```diff
-       return !0 === (null === rr || void 0 === rr ? void 0 : rr.isError()) && !0 === rr.asError().debugResult.serverWaitEnded
+       return KU = Object.setPrototypeOf ? Object.getPrototypeOf : function(UU) {
+         return UU.__proto__ || Object.getPrototypeOf(UU)
+       }, KU(UU)
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L330-L382` → after: `L161-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L161-L182) · [Before (L330-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L330-L382)

```diff
-     async function OL(rr, Lr, tr, pr) {
-       const Cr = (0, jL.E)(Lr);
-       async function br(rr, Lr, tr, br) {
-         if (br.aborted) return null;
-         null === sr.d.get("gameEntrySource") && (0, sr.o)("directPlayUrl"), fL.E && (0, Xr.loadWasmPlay)().catch((() => {})), sr.d.set({
-           gameState: "findingLobby"
-         }), Zr.l.qN("loadingScreenState", "loadingPage:findingLobby");
-         const Sr = await er.userContextManager.getCurrentUserContext();
-         kr.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: Lr,
-           discordContext: rr instanceof nr.f ? rr.getSerialisableParams() : null
-         });
-         const Rr = Mr.h.playInputAt();
-         (0, qL.k)(null !== Rr && void 0 !== Rr ? Rr : performance.now()), pr.fromTap = null !== Rr, pr.mark("phase_join_started");
-         const Nr = await async function(rr, Lr, tr, pr, sr, Cr, br) {
-           try {
- ... (37 more removed lines; see GitHub link above)
+ 
+     function FU(UU, oU, yU) {
+       return oU in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[oU] = yU, UU
+     }
+     var eU = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L391-L401` → after: `L185-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L185-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L185-L200) · [Before (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L391-L401)

```diff
-       }), (async rr => {
-         var tr;
-         if (Cr) return;
-         const pr = (0, jr.A)();
-         null !== pr && (await pr, rr.aborted) || (null !== (tr = ir.b[Lr]) && void 0 !== tr && tr.playAdBeforeMatchmaking ? (Mr.h.skipPlayWait(), await new Promise((rr => {
-           (0, jr.Y)((() => {
-             rr(!0)
-           }), "video_start")
-         }))) : (0, jr.Y)((() => {}), "video_start"))
-       }))
-     }
+       },
+       lU = function(UU) {
+         ! function(UU, oU) {
+           if ("function" !== typeof oU && null !== oU) throw new TypeError("Super expression must either be null or a function");
+           Object.defineProperty(UU, "prototype", {
+             value: Object.create(oU && oU.prototype, {
+               constructor: {
+                 value: UU,
+                 writable: !0,
+                 configurable: !0
+               }
+             }),
+             writable: !1
+           }), oU && mU(UU, oU)
+         }(VU, UU);
+         var oU, yU, qU, DU = CU(VU);
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L403-L430` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L202) · [Before (L403-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L403-L430)

```diff
-     function AL() {
-       const {
-         t: rr
-       } = (0, Nr.z)(), Lr = (0, Sr.useNavigatePreserveSearch)(), tr = (0, pr.p)(), Yr = (0, pr.x)(), nr = (0, Cr.useRef)({
-         t: rr,
-         navigate: Lr
-       });
-       nr.current = {
-         t: rr,
-         navigate: Lr
-       };
-       const Tr = (0, Cr.useRef)("");
-       Tr.current = tr.pathname + tr.search;
-       const {
-         gameState: Wr,
-         clientEscMenuOptions: Pr
- ... (12 more removed lines; see GitHub link above)
+         function VU(UU, oU) {
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L432-L532` → after: `L204-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L204-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L204-L312) · [Before (L432-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L432-L532)

```diff
-           rr = !1, rL.wanted = !1, null === (Lr = LL) || void 0 === Lr || Lr.setGamePackConfirm(null), LL = null
-         }
-       }), [mr]), (0, Cr.useEffect)((() => {
-         var rr, Lr, pr;
-         (0, Kr.needGameClientNow)();
-         const Cr = Ar.current;
-         Ar.current = !1;
-         const {
-           t: br,
-           navigate: Nr
-         } = nr.current, gr = (0, NL.b)(Yr, tr.search);
-         if (Yr.lobbyName && !new URLSearchParams(tr.search).has("lobby")) return void Nr(TL(gr.gameNameWithVariation, gr.lobbyName), {
-           replace: !0
-         });
-         let cr = Promise.resolve({
-           shouldMatchmake: !0
- ... (85 more removed lines; see GitHub link above)
+           return function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, VU), FU(wU(yU = DU.call(this, UU, oU)), "handleFormat", (function(UU) {
+             var oU = yU.props.format;
+             return oU ? oU(UU) : UU
+           })), FU(wU(yU), "handleUpdate", (function() {
+             if (yU.slider) {
+               var UU = yU.props.orientation,
+                 oU = (0, MU.capitalize)(eU.orientation[UU].dimension),
+                 qU = yU.slider["offset".concat(oU)],
+                 RU = yU.handle["offset".concat(oU)];
+               yU.setState({
+                 limit: qU - RU,
+                 grab: RU / 2
+               })
+             }
+ ... (93 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L534-L602` → after: `L314-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L314-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L314-L367) · [Before (L534-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L534-L602)

```diff
-           }(zr.lobbyName, zr.game, mr, bL)
-         };
-         var LL;
-         const pL = null !== or.current;
-         or.current = null, (0, ZL.i)(null);
-         const sL = () => {
-           dr ? (0, Sr.navigateToHomePage)() : (Or.current = pL, Nr(-1))
-         };
-         let KL = !1;
-         const CL = tr.pathname + tr.search,
-           bL = () => !KL && Tr.current === CL;
-         return (0, vL.d)(cr, Ur, (rr => {
-           let {
-             shouldMatchmake: Lr,
-             discordContext: tr
-           } = rr;
- ... (53 more removed lines; see GitHub link above)
+           })), yU.state = {
+             active: !1,
+             limit: 0,
+             grab: 0
+           }, yU
+         }
+         return oU = VU, (yU = [{
+           key: "componentDidMount",
+           value: function() {
+             this.handleUpdate(), new kU.default(this.handleUpdate).observe(this.slider)
+           }
+         }, {
+           key: "render",
+           value: function() {
+             var UU = this,
+               oU = this.props,
+ ... (38 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L604-L625` → after: `L369-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L369-L372) · [Before (L604-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L604-L625)

```diff
-                 vr.then((rr => {
-                   if (rr) {
-                     (0, sr.o)(Cr);
-                     const rr = TL(gr.gameNameWithVariation, gr.lobbyName, Sr);
-                     "low" === Kr ? Nr(rr) : (0, wr.reloadBloxd)(rr)
-                   }
-                 })), kr.gameBridge.send("leaveGame", {
-                   reloadPath: "/"
-                 }), sL()
-               } else {
-                 const {
-                   gameNameWithVariation: Lr,
-                   lobbyName: tr
-                 } = rr.getValue();
-                 or.current = {
-                   gameNameWithVariation: Lr,
- ... (6 more removed lines; see GitHub link above)
+               } catch (bU) {
+                 GU.e(bU)
+               } finally {
+                 GU.f()
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L627-L641` → after: `L374-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L374-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L374-L406) · [Before (L627-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L627-L641)

```diff
-           })).catch((rr => {
-             if (!bL()) return;
-             Zr.l.qN("joinFailed", {
-               step: null,
-               severity: "unexpected"
-             });
-             const Lr = (0, Fr.k)();
-             Rr.NotificationProvider.showPromptPopup({
-               icon: "face-dizzy",
-               title: "Unexpected Error",
-               subtitle: (0, hr.jsxs)(hr.Fragment, {
-                 children: [br("homePage:pleaseCopyError"), (0, hr.jsx)("div", {
-                   style: {
-                     fontSize: "0.9rem",
-                     paddingTop: "1rem"
+             }
+             return (0, ZU.jsxs)("div", {
+               ref: function(oU) {
+                 UU.slider = oU
+               },
+               className: (0, RU.default)("rangeslider", "rangeslider-".concat(qU), {
+                 "rangeslider-reverse": kU
+               }, DU),
+               onMouseDown: this.handleDrag,
+               onMouseUp: this.handleEnd,
+               onTouchStart: this.handleStart,
+               onTouchEnd: this.handleEnd,
+               "aria-valuemin": nU,
+               "aria-valuemax": TU,
+               "aria-valuenow": yU,
+               "aria-orientation": qU,
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L643-L644` → after: `L408-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L408-L410) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L643-L644)

```diff
-                   children: (0, hr.jsx)(lr.c, {
-                     errorString: rr.stack
+                   className: "rangeslider__handle-tooltip",
+                   children: (0, ZU.jsx)("span", {
+                     children: this.handleFormat(yU)
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L647-L730` → after: `L416-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L416-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L416-L446) · [Before (L647-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L647-L730)

```diff
-               }),
-               confirmText: br("general:tryAgain"),
-               cancelText: br("general:cancel")
-             }).getResult().then((rr => {
-               !0 === rr && (0, wr.reloadBloxd)(TL(gr.gameNameWithVariation, gr.lobbyName, Lr))
-             })), sL()
-           })) : Nr(-1))
-         }), bL), () => {
-           KL = !0, Wr.abort()
-         }
-       }), [Yr, tr.search, tr.pathname, dr]), (0, Cr.useEffect)((() => {
-         const rr = "inGame" === Wr && (0, cr.f)();
-         Pr.disableFullscreen && (0, gr.e)() ? (0, gr.i)() : Pr.disableFullscreen || !(0, gr.h)() || rr || (0, gr.n)({
-           automatic: !0
-         })
-       }), [Wr, Pr]), (0, Cr.useEffect)((() => {
- ... (68 more removed lines; see GitHub link above)
+               }), MU && this.renderLabels(aU)]
+             })
+           }
+         }]) && pU(oU.prototype, yU), qU && pU(oU, qU), Object.defineProperty(oU, "prototype", {
+           writable: !1
+         }), VU
+       }(DU.Component);
+     FU(lU, "propTypes", {
+       min: VU.default.number,
+       max: VU.default.number,
+       step: VU.default.number,
+       value: VU.default.number,
+       orientation: VU.default.string,
+       tooltip: VU.default.bool,
+       reverse: VU.default.bool,
+       labels: VU.default.object,
+ ... (15 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L732-L810` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L448-L449) · [Before (L732-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L732-L810)

```diff
-     var pr = tr(160),
-       sr = tr(192),
-       Kr = tr(1190),
-       Cr = tr(1201),
-       br = tr(1362),
-       kr = tr(2237),
-       Sr = tr(3525),
-       Rr = tr(1716),
-       Nr = tr(1583),
-       yr = tr(1244),
-       qr = tr(10360),
-       Br = tr(1735),
-       ar = tr(1762);
- 
-     function er(rr, Lr) {
-       const tr = !0 === Lr.debugResult.gameRefused,
- ... (63 more removed lines; see GitHub link above)
+     var sU = lU;
+     oU.default = sU
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L812-L843` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L451-L457) · [Before (L812-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L812-L843)

```diff
-   10381: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr
-     });
-     var pr = tr(1534),
-       sr = tr(1362),
-       Kr = tr(674);
- 
-     function Cr(rr) {
-       return rr = function(rr, Lr) {
-         var tr;
-         const pr = new URLSearchParams(Lr),
-           sr = pr.get("lobby"),
-           Kr = pr.get("vm"),
-           Cr = null !== (tr = sr) && void 0 !== tr ? tr : rr.lobbyName,
-           br = null !== Kr && void 0 !== Kr ? Kr : rr.directJoinVmUrl;
- ... (16 more removed lines; see GitHub link above)
+   6488: (UU, oU, yU) => {
+     var qU;
+     oU.d = void 0;
+     var RU = ((qU = yU(6491)) && qU.__esModule ? qU : {
+       default: qU
+     }).default;
+     oU.d = RU
```

#### 27. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L845-L872` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L459-L465) · [Before (L845-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L845-L872)

```diff
-   10378: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => Cr
-     });
-     var pr = tr(183);
-     class sr {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
-       mark(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(rr) || this.marks.set(rr, Lr)
-       }
-       marked() {
-         return pr.L.flatMap((rr => {
- ... (12 more removed lines; see GitHub link above)
+   6505: (UU, oU) => {
+     Object.defineProperty(oU, "__esModule", {
+       value: !0
+     }), oU.capitalize = function(UU) {
+       return UU.charAt(0).toUpperCase() + UU.substr(1)
+     }, oU.clamp = function(UU, oU, yU) {
+       return Math.min(Math.max(UU, oU), yU)
```

#### 28. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L875-L892` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L468-L469) · [Before (L875-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L875-L892)

```diff
-   10366: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => ar,
-       g: () => Br,
-       k: () => qr,
-       l: () => yr
-     });
-     const pr = {
-       reason: "matchNotKept"
-     };
-     const sr = "replays/m/",
-       Kr = "A-Za-z0-9_",
-       Cr = new RegExp(`^${sr.replace(/\//g,"\\/")}\\d{8}\\/[${Kr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var br = tr(160),
-       kr = tr(1716),
-       Sr = tr(120),
- ... (2 more removed lines; see GitHub link above)
+   6454: (UU, oU, yU) => {
+     var qU = yU(6458);
```

#### 29. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L894-L903` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L471) · [Before (L894-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L894-L903)

```diff
-     function yr() {
-       const rr = Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM);
-       return null === rr ? null : (Sr.currentUrl.removeSearchParam(Sr.MATCH_REPLAY_PARAM), function(rr) {
-         return "string" === typeof rr && Cr.test(rr)
-       }(rr) ? rr : null)
-     }
- 
-     function qr() {
-       return Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM)
-     }
+     function RU() {}
```

#### 30. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L905-L918` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L473-L478) · [Before (L905-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L905-L918)

```diff
-     function Br(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qr();
-       if (null === Lr) return rr;
-       const tr = new URL(rr, window.location.origin);
-       return tr.searchParams.set(Sr.MATCH_REPLAY_PARAM, Lr), tr.pathname + tr.search + tr.hash
-     }
-     async function ar(rr) {
-       (0, Nr.h)(Nr.d.matchDownloading);
-       try {
-         return {
-           bytes: await kr.c.getMatchReplay(await Rr.userContextManager.getCurrentUserContext(), rr),
-           source: {
-             fileName: rr.slice(rr.lastIndexOf("/") + 1)
-           }
+     function DU() {}
+     DU.resetWarningCache = RU, UU.exports = function() {
+       function UU(UU, oU, yU, RU, DU, VU) {
+         if (VU !== qU) {
+           var kU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw kU.name = "Invariant Violation", kU
```

#### 31. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1100-L1116` → after: `L482-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L482-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L482-L507) · [Before (L1100-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1100-L1116)

```diff
-     function Cr(rr) {
-       null === rr && sr++, pr = rr
-     }
- 
-     function br() {
-       return sr
-     }
- 
-     function kr(rr) {
-       const Lr = pr;
-       return pr = null, null !== Lr && Lr.key === rr ? Lr.settled : null
-     }
- 
-     function Sr(rr, Lr, tr, pr) {
-       let sr = !1;
-       const Kr = () => {
- ... (1 more removed lines; see GitHub link above)
+       function oU() {
+         return UU
+       }
+       UU.isRequired = UU;
+       var yU = {
+         array: UU,
+         bigint: UU,
+         bool: UU,
+         func: UU,
+         number: UU,
+         object: UU,
+         string: UU,
+         symbol: UU,
+         any: UU,
+         arrayOf: oU,
+         element: UU,
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1118-L1120` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L509) · [Before (L1118-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1118-L1120)

```diff
-       null !== Lr && setTimeout(Kr, 0), rr.then((rr => {
-         Kr(), tr(rr)
-       }))
+       return yU.PropTypes = yU, yU
```

#### 33. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1123-L1174` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L512-L513) · [Before (L1123-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1123-L1174)

```diff
-   10376: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       importClientLoad: () => Nr,
-       loadWasmPlay: () => Br,
-       loadWasmPlayAhead: () => ar,
-       loadWasmPreviews: () => er
-     });
-     var pr = tr(4712),
-       sr = tr(3247),
-       Kr = tr(2520),
-       Cr = tr(5829),
-       br = tr(5098),
-       kr = tr(5850),
-       Sr = tr(10378);
-     let Rr = null;
- 
- ... (36 more removed lines; see GitHub link above)
+   6446: (UU, oU, yU) => {
+     UU.exports = yU(6454)()
```

#### 34. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1176-L1208` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L515-L516) · [Before (L1176-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1176-L1208)

```diff
-   10387: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Sr,
-       c: () => Rr
-     });
-     var pr = tr(160),
-       sr = tr(2039),
-       Kr = tr(4799),
-       Cr = tr(5340),
-       br = tr(1987);
-     const kr = new WeakSet;
- 
-     function Sr(rr) {
-       return !0 !== rr.Dr && !(0, br.b)(rr.error)
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+   6458: UU => {
+     UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 35. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1210-L1247` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L518-L520) · [Before (L1210-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1210-L1247)

```diff
-   10360: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Kr,
-       d: () => Cr,
-       h: () => br,
-       k: () => Sr,
-       n: () => kr
-     });
-     var pr = tr(192),
-       sr = tr(5780);
- 
-     function Kr(rr) {
-       return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function Cr(rr) {
- ... (22 more removed lines; see GitHub link above)
+   6496: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => aU
```

#### 36. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1249-L1272` → after: `L522-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L522-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L522-L583) · [Before (L1249-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1249-L1272)

```diff
-     var pr = tr(388);
- 
-     function sr(rr) {
-       if (!rr.startsWith("{")) return rr;
-       let Lr;
-       try {
-         Lr = JSON.parse(rr)
-       } catch {
-         return rr
-       }
-       return function(rr) {
-         if (null === (0, pr.df)(rr)) return !1;
-         const {
-           params: Lr
-         } = rr;
-         return void 0 === Lr || "object" === typeof Lr && null !== Lr && Object.values(Lr).every((rr => "string" === typeof rr))
- ... (8 more removed lines; see GitHub link above)
+     var qU = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function UU(UU, oU) {
+           var yU = -1;
+           return UU.some((function(UU, qU) {
+             return UU[0] === oU && (yU = qU, !0)
+           })), yU
+         }
+         return function() {
+           function oU() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(oU.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (46 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1274-L1277` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L585-L587) · [Before (L1274-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1274-L1277)

```diff
-     function kr(rr) {
-       const Lr = sr(rr);
-       return "string" === typeof Lr ? Lr : br(Lr)
-     }
+             function kU() {
+               VU(DU)
+             }
```

#### 38. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1279-L1284` → after: `L589-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L589-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L589-L598) · [Before (L1279-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1279-L1284)

```diff
-     function Sr(rr) {
-       const Lr = sr(rr);
-       return "string" === typeof Lr ? Lr : br({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: br(Lr)
+             function MU() {
+               var UU = Date.now();
+               if (yU) {
+                 if (UU - RU < 2) return;
+                 qU = !0
+               } else yU = !0, qU = !1, setTimeout(kU, oU);
+               RU = UU
+             }
+             return MU
+           }(this.refresh.bind(this), 20)
```

#### 39. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1286-L1300` → after: `L600-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L600-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L600-L649) · [Before (L1286-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1286-L1300)

```diff
-       })
-     }
-   },
-   10400: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => yr,
-       f: () => kr,
-       i: () => Sr,
-       j: () => Nr,
-       l: () => qr
-     });
-     var pr = tr(160),
-       sr = tr(1387),
-       Kr = tr(2094);
-     const Cr = 5e3;
+         return UU.prototype.addObserver = function(UU) {
+           ~this.observers_.indexOf(UU) || this.observers_.push(UU), this.connected_ || this.connect_()
+         }, UU.prototype.removeObserver = function(UU) {
+           var oU = this.observers_,
+             yU = oU.indexOf(UU);
+           ~yU && oU.splice(yU, 1), !oU.length && this.connected_ && this.disconnect_()
+         }, UU.prototype.refresh = function() {
+           this.updateObservers_() && this.refresh()
+         }, UU.prototype.updateObservers_ = function() {
+           var UU = this.observers_.filter((function(UU) {
+             return UU.gatherActive(), UU.hasActive()
+           }));
+           return UU.forEach((function(UU) {
+             return UU.broadcastActive()
+           })), UU.length > 0
+         }, UU.prototype.connect_ = function() {
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1303-L1312` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L652) · [Before (L1303-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1303-L1312)

```diff
-       return rr.code !== pr.n.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.Dr ? null : void 0 !== rr.debugResult.error ? (0, Kr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === pr.o ? "noServer" : null
-     }
- 
-     function kr(rr, Lr) {
-       return sr.b.errorWithCode(rr, pr.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Lr && Number.isFinite(Lr) ? {
-           retryAfterMs: Lr
-         } : {}
-       })
+       return parseFloat(UU) || 0
```

#### 41. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1316-L1319` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L656-L659) · [Before (L1316-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1316-L1319)

```diff
-       return sr.b.errorWithCode(String(rr), pr.n.REQUEST_TO_MATCHMAKING, {
-         error: rr,
-         severity: "medium"
-       })
+       for (var oU = [], yU = 1; yU < arguments.length; yU++) oU[yU - 1] = arguments[yU];
+       return oU.reduce((function(oU, yU) {
+         return oU + PU(UU["border-" + yU + "-width"])
+       }), 0)
```

#### 42. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1324-L1383` → after: `L663-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L663-L671) · [Before (L1324-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1324-L1383)

```diff
-       Rr.add(rr)
-     }
-     class yr {
-       constructor(rr, Lr) {
-         this.joinSignal = rr, this.onWaiting = Lr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Rr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const tr = function(rr, Lr) {
-             let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const pr = Math.min(Math.max(rr * 2 ** Lr, 2e3), 15e3);
-             return Math.round(pr * (.75 + .5 * tr()))
-           }(rr, null === Lr ? this.restartWaits : this.transientWaits),
-           pr = performance.now();
-         let sr;
- ... (44 more removed lines; see GitHub link above)
+       var oU = UU.clientWidth,
+         yU = UU.clientHeight;
+       if (!oU && !yU) return hU;
+       var qU = TU(UU).getComputedStyle(UU),
+         RU = function(UU) {
+           for (var oU = {}, yU = 0, qU = ["top", "right", "bottom", "left"]; yU < qU.length; yU++) {
+             var RU = qU[yU],
+               DU = UU["padding-" + RU];
+             oU[RU] = PU(DU)
```

#### 43. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1385-L1386` → after: `L673-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L673-L684) · [Before (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1385-L1386)

```diff
-         }
-         Kr ||= null !== Nr, pr = await Lr("unreachable" === Nr)
+           return oU
+         }(qU),
+         DU = RU.left + RU.right,
+         VU = RU.top + RU.bottom,
+         kU = PU(qU.width),
+         MU = PU(qU.height);
+       if ("border-box" === qU.boxSizing && (Math.round(kU + DU) !== oU && (kU -= pU(qU, "left", "right") + DU), Math.round(MU + VU) !== yU && (MU -= pU(qU, "top", "bottom") + VU)), ! function(UU) {
+           return UU === TU(UU).document.documentElement
+         }(UU)) {
+         var ZU = Math.round(kU + DU) - oU,
+           nU = Math.round(MU + VU) - yU;
+         1 !== Math.abs(ZU) && (kU -= ZU), 1 !== Math.abs(nU) && (MU -= nU)
```

#### 44. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1389-L1393` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L688-L692) · [Before (L1389-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1389-L1393)

```diff
-   },
-   6316: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       return Cr(rr, Lr)
-     }
+     var CU = "undefined" !== typeof SVGGraphicsElement ? function(UU) {
+       return UU instanceof TU(UU).SVGGraphicsElement
+     } : function(UU) {
+       return UU instanceof TU(UU).SVGElement && "function" === typeof UU.getBBox
+     };
```

#### 45. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1395-L1396` → after: `L694-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L694-L698) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1395-L1396)

```diff
-     function sr(rr, Lr) {
-       return Cr(Kr(rr), Kr(Lr))
+     function wU(UU) {
+       return RU ? CU(UU) ? function(UU) {
+         var oU = UU.getBBox();
+         return KU(0, 0, oU.width, oU.height)
+       }(UU) : mU(UU) : hU
```

#### 46. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1399-L1400` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L701) · [Before (L1399-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1399-L1400)

```diff
-     function Kr(rr) {
-       var Lr, tr, pr, sr, Kr;
+     function KU(UU, oU, yU, qU) {
```

#### 47. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1402-L1409` → after: `L703-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L703-L706) · [Before (L1402-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1402-L1409)

```diff
-         textureOverrides: null !== (Lr = rr.textureOverrides) && void 0 !== Lr ? Lr : {},
-         modelOverrides: null !== (tr = rr.modelOverrides) && void 0 !== tr ? tr : {},
-         skyBoxes: null !== (pr = rr.skyBoxes) && void 0 !== pr ? pr : {},
-         customCss: null !== (sr = rr.customCss) && void 0 !== sr ? sr : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Kr = rr.animations) && void 0 !== Kr ? Kr : {}
+         x: UU,
+         y: oU,
+         width: yU,
+         height: qU
```

#### 48. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1412-L1424` → after: `L709-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L709-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/129.js#L709-L799) · [Before (L1412-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/129.js#L1412-L1424)

```diff
- 
-     function Cr(rr, Lr) {
-       if (rr === Lr) return !0;
-       if ("object" !== typeof rr || "object" !== typeof Lr || null === rr || null === Lr || Array.isArray(rr) !== Array.isArray(Lr)) return !1;
-       const tr = rr,
-         pr = Lr,
-         sr = Object.keys(tr);
-       return sr.length === Object.keys(pr).length && sr.every((rr => Object.prototype.hasOwnProperty.call(pr, rr) && Cr(tr[rr], pr[rr])))
-     }
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => pr
-     })
+     var FU = function() {
+         function UU(UU) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = KU(0, 0, 0, 0), this.target = UU
+         }
+         return UU.prototype.isActive = function() {
+           var UU = wU(this.target);
+           return this.contentRect_ = UU, UU.width !== this.broadcastWidth || UU.height !== this.broadcastHeight
+         }, UU.prototype.broadcastRect = function() {
+           var UU = this.contentRect_;
+           return this.broadcastWidth = UU.width, this.broadcastHeight = UU.height, UU
+         }, UU
+       }(),
+       eU = function(UU, oU) {
+         var yU = function(UU) {
+           var oU = UU.x,
+             yU = UU.y,
+ ... (75 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 131];
+ export const ids = [130, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   6247: (rr, Lr, tr) => {
+   6454: (UU, oU, yU) => {
+     var qU = yU(6458);
+ 
+     function RU() {}
+ 
+     function DU() {}
+     DU.resetWarningCache = RU, UU.exports = function() {
+       function UU(UU, oU, yU, RU, DU, VU) {
+         if (VU !== qU) {
+           var kU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw kU.name = "Invariant Violation", kU
+         }
+       }
+ 
+       function oU() {
+         return UU
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L7` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L57) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L7)

```diff
-       f: () => Kr
+       e: () => ZU
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L9-L16` → after: `L59-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L59-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L59-L146) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L9-L16)

```diff
-     var pr = tr(1330),
-       sr = tr(1716);
-     async function Kr(rr, Lr) {
-       try {
-         return await sr.c.getGame(rr, Lr, !0)
-       } catch (tr) {
-         if ((0, sr.d)(tr)) throw tr;
-         return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
+     var qU = yU(68),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(99),
+       kU = yU(4972),
+       MU = yU(1548);
+ 
+     function ZU() {
+       return !(0, VU.isMobile)()
+     }
+ 
+     function nU(UU) {
+       let {
+         disabled: oU,
+         openFolderPicker: yU,
+         onFiles: VU
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L18-L22` → after: `L148-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L148-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L148-L213) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L18-L22)

```diff
-     }
-     async function Cr(rr) {
-       const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
-         headers: {
-           Accept: "application/json"
+       return DU
+     }
+ 
+     function TU(UU, oU) {
+       const yU = new Map;
+       for (const RU of UU) {
+         var qU;
+         const UU = oU(RU);
+         yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
+       }
+       return [...yU.values()]
+     }
+   },
+   8089: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ShaderPackPublishForm: () => FU
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L24-L36` → after: `L215-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L215-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L215-L386) · [Before (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L24-L36)

```diff
-       });
-       if (404 === Lr.status || 403 === Lr.status) return null;
-       if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
-       return await Lr.json()
-     }
-   },
-   10400: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => yr,
-       f: () => kr,
-       i: () => Sr,
-       j: () => Nr,
-       l: () => qr
+       })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
+       return (0, KU.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, KU.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: FU ? rU("shaderPackListing:uploadIntro", {
+             minutes: String(RU.I / 6e4)
+           }) : rU("shaderPackListing:publishIntro")
+         }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: rU("shaderPackListing:publishNeedsLogin")
+         }), (0, KU.jsx)(hU.b, {
+           busy: jU,
+           disabled: jU || IU,
+           onFiles: UU => {
+             GU(null), uU(UU)
+ ... (156 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L38-L52` → after: `L388-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L388-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/130.js#L388-L420) · [Before (L38-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/130.js#L38-L52)

```diff
-     var pr = tr(160),
-       sr = tr(1387),
-       Kr = tr(2094);
-     const Cr = 5e3;
- 
-     function br(rr) {
-       return rr.code !== pr.n.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.Dr ? null : void 0 !== rr.debugResult.error ? (0, Kr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === pr.o ? "noServer" : null
-     }
- 
-     function kr(rr, Lr) {
-       return sr.b.errorWithCode(rr, pr.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Lr && Number.isFinite(Lr) ? {
-           retryAfterMs: Lr
-         } : {}
+     var qU = yU(1870),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(8089),
+       kU = yU(8066),
+       MU = yU(8055),
+       ZU = yU(1548);
+ 
+     function nU() {
+       const {
+         t: UU
+       } = (0, DU.J)(), oU = (0, qU.useNavigatePreserveSearch)();
+       return (0, kU.e)(), (0, ZU.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, ZU.jsx)("div", {
+           className: "ShaderPackPublishBack",
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 190];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L4-L705) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   6247: (rr, Lr, tr) => {
+   10695: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => jo
+     });
+     var qU = yU(1877),
+       RU = yU(21),
+       DU = yU(6069),
+       VU = yU(68),
+       kU = yU(1793);
+     var MU = yU(2335),
+       ZU = yU(1870),
+       nU = yU(1687),
+       TU = yU(1440),
+       hU = yU(10700),
+       PU = yU(10705),
+       pU = yU(5962),
+ ... (686 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L7` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L708) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L7)

```diff
-       f: () => Kr
+       d: () => DU
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L10` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L710-L711) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L9-L10)

```diff
-     var pr = tr(1330),
-       sr = tr(1716);
+     var qU = yU(1449),
+       RU = yU(1860);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L13` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L714) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L13)

```diff
-         return await sr.c.getGame(rr, Lr, !0)
+         return await RU.b.getGame(UU, oU, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L717) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L16)

```diff
-         return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
+         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L20` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L721) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L20)

```diff
-       const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
+       const oU = await fetch(`${qU.clientSideServerUrls.s3Url}/${UU}`, {
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L26` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L727) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L26)

```diff
-       if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
+       if (!oU.ok) throw new Error(`Failed to download the texture pack (${oU.status})`);
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L30` → after: `L731-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L731-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L731-L1130) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L30)

```diff
-   43646: (rr, Lr, tr) => {
+   10705: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => CU,
+       f: () => wU
+     });
+     var qU = yU(183),
+       RU = yU(224),
+       DU = yU(1320),
+       VU = yU(1331),
+       kU = yU(1477),
+       MU = yU(2335),
+       ZU = yU(3667),
+       nU = yU(1860),
+       TU = yU(1687),
+       hU = yU(1377),
+       PU = yU(10710),
+ ... (384 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L32` → after: `L1132-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1132-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L1132-L1223) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L32)

```diff
-       gamePackSource: () => sr
+       importClientLoad: () => TU,
+       loadWasmPlay: () => pU,
+       loadWasmPlayAhead: () => mU,
+       loadWasmPreviews: () => CU
+     });
+     var qU = yU(5001),
+       RU = yU(3403),
+       DU = yU(2708),
+       VU = yU(6039),
+       kU = yU(5414),
+       MU = yU(6078),
+       ZU = yU(10742);
+     let nU = null;
+ 
+     function TU() {
+       return Promise.all([yU.e(97), yU.e(114), yU.e(140), yU.e(264), yU.e(159), yU.e(158), yU.e(270), yU.e(76)]).then((() => yU(44042)))
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L34` → after: `L1225-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L1225-L1226) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L34)

```diff
-     var pr = tr(6247);
+     var qU = yU(224),
+       RU = yU(5995);
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L38-L39` → after: `L1409-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1409-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/131.js#L1409-L1416) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/131.js#L38-L39)

```diff
-         packKey: async Lr => (await (0, pr.f)(rr, Lr)).customTexturePackKey,
-         fetchPack: pr.c
+         textureOverrides: null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {},
+         modelOverrides: null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {},
+         skyBoxes: null !== (qU = UU.skyBoxes) && void 0 !== qU ? qU : {},
+         customCss: null !== (RU = UU.customCss) && void 0 !== RU ? RU : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (DU = UU.animations) && void 0 !== DU ? DU : {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132];
+ export const ids = [132, 133];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   6259: (rr, Lr, tr) => {
+   6475: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L41` → after: `L34-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L34-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/132.js#L34-L237) · [Before (L9-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/132.js#L9-L41)

```diff
-       i: () => wr
-     });
-     var pr = tr(72),
-       sr = tr(6266),
-       Kr = tr(5429),
-       Cr = tr(1595),
-       br = tr(4556),
-       kr = tr(1218),
-       Sr = tr.n(kr),
-       Rr = tr(1583),
-       Nr = tr(1995),
-       yr = tr(6289),
-       qr = tr(1423);
- 
-     function Br(rr) {
-       let {
- ... (17 more removed lines; see GitHub link above)
+       k: () => ZU,
+       n: () => TU,
+       r: () => PU
+     });
+     var qU = yU(183),
+       RU = yU(1502),
+       DU = yU(2204);
+     const VU = 5e3;
+ 
+     function kU(UU) {
+       return UU.code !== qU.h.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.MD ? null : void 0 !== UU.debugResult.error ? (0, DU.e)(UU.debugResult.error) ? "unreachable" : null : UU.message === qU.l ? "noServer" : null
+     }
+ 
+     function MU(UU, oU) {
+       return RU.d.errorWithCode(UU, qU.h.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+ ... (188 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L43-L1063` → after: `L239-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/132.js#L239-L242) · [Before (L43-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/132.js#L43-L1063)

```diff
-         children: [(0, qr.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, qr.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, qr.jsx)(Kr.b, {
-               className: "SettingsCheckbox",
-               checked: pr,
-               disabled: kr,
-               onChange: () => {}
-             })
-           }), (0, qr.jsxs)("div", {
-             className: "CheckboxText",
-             children: [Lr, sr && (0, qr.jsx)("span", {
-               onClick: rr => rr.stopPropagation(),
-               children: (0, qr.jsx)(Cr.e, {
-                 className: "SettingsTextInputCircleInfo",
- ... (1005 more removed lines; see GitHub link above)
+         matchedAt: pU,
+         freshMs: hU.d
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   6305: (rr, Lr, tr) => {
+   6475: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/133.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/133.js#L7)

```diff
-       e: () => Sr
+       d: () => DU
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/133.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/133.js#L9-L17)

```diff
-     var pr = tr(72),
-       sr = tr(1678),
-       Kr = tr(1317),
-       Cr = tr(107),
-       br = tr(4686),
-       kr = tr(1423);
- 
-     function Sr() {
-       return !(0, Cr.isMobile)()
+     var qU = yU(1449),
+       RU = yU(1860);
+     async function DU(UU, oU) {
+       try {
+         return await RU.b.getGame(UU, oU, !0)
+       } catch (yU) {
+         if ((0, RU.d)(yU)) throw yU;
+         return console.error("Failed to get game, asking again", yU), await RU.b.getGame(UU, oU, !0)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L96` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/133.js#L37-L39) · [Before (L21-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/133.js#L21-L96)

```diff
-       let {
-         disabled: Lr,
-         openFolderPicker: tr,
-         onFiles: Cr
-       } = rr;
-       const {
-         t: Rr
-       } = (0, Kr.z)(), Nr = (0, pr.useRef)(null);
-       return (0, kr.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, kr.jsx)("input", {
-           ref: Nr,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (60 more removed lines; see GitHub link above)
+       return {
+         packKey: async oU => (await (0, qU.d)(UU, oU)).customTexturePackKey,
+         fetchPack: qU.c
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L5-L18148` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L4-L9) · [Before (L5-L18148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L5-L18148)

```diff
-   7486: function(rr, Lr, tr) {
-     var pr;
-     ! function() {
-       var sr, Kr = 1e9,
-         Cr = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         br = !0,
-         kr = "[DecimalError] ",
-         Sr = kr + "Invalid argument: ",
-         Rr = kr + "Exponent out of range: ",
-         Nr = Math.floor,
- ... (18128 more removed lines; see GitHub link above)
+   6486: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => pU,
+       e: () => eU,
+       g: () => mU,
+       k: () => FU
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18150-L18349` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L11-L21) · [Before (L18150-L18349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18150-L18349)

```diff
-     var vK = tr(7503),
-       wK = tr(7372);
- 
-     function xK(rr) {
-       for (var Lr = rr.length, tr = new Array(Lr); --Lr >= 0;) tr[Lr] = Lr;
-       return tr
-     }
- 
-     function jK(rr, Lr) {
-       return rr[Lr]
-     }
- 
-     function gK(rr) {
-       const Lr = [];
-       return Lr.key = rr, Lr
-     }
- ... (184 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(6488),
+       DU = yU(5675),
+       VU = yU(1695),
+       kU = yU(4802),
+       MU = yU(1350),
+       ZU = yU.n(MU),
+       nU = yU(1687),
+       TU = yU(2105),
+       hU = yU(6512),
+       PU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18352-L18398` → after: `L24-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L24-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L24-L66) · [Before (L18352-L18398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18352-L18398)

```diff
-       var Lr = RC(rr, 2),
-         tr = Lr[0],
-         pr = Lr[1],
-         sr = tr,
-         Kr = pr;
-       return tr > pr && (sr = pr, Kr = tr), [sr, Kr]
-     }
- 
-     function BC(rr, Lr, tr) {
-       if (rr.lte(0)) return new(mK())(0);
-       var pr = kC.getDigitCount(rr.toNumber()),
-         sr = new(mK())(10).pow(pr),
-         Kr = rr.div(sr),
-         Cr = 1 !== pr ? .05 : .1,
-         br = new(mK())(Math.ceil(Kr.div(Cr).toNumber())).add(tr).mul(Cr).mul(sr);
-       return Lr ? br : new(mK())(Math.ceil(br))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         label: oU,
+         onClick: yU,
+         checked: qU,
+         circleInfoText: RU,
+         className: kU,
+         disabled: MU,
+         note: nU
+       } = UU;
+       return (0, PU.jsxs)("div", {
+         "aria-disabled": MU || void 0,
+         "data-pad-focusable": !0,
+         className: ZU()("SettingBox CheckboxContainer", {
+           [kU]: kU,
+           SettingBoxDisabled: MU
+         }),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18467-L18471` → after: `L71-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L71-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L71-L138) · [Before (L18467-L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18467-L18471)

```diff
-       return cC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, cC(rr)
+       let {
+         name: oU,
+         onChange: yU,
+         min: RU,
+         max: DU,
+         step: kU,
+         initValue: MU,
+         circleInfoText: nU,
+         format: TU,
+         className: hU,
+         padStep: pU,
+         disabled: mU = !1,
+         selectableMax: CU,
+         cappedNote: wU,
+         note: FU,
+         onChangeComplete: eU,
+ ... (52 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18475-L18505` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L143-L144) · [Before (L18475-L18505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18475-L18505)

```diff
-       return function(rr) {
-         if (Array.isArray(rr)) return fC(rr)
-       }(rr) || function(rr) {
-         if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
-       }(rr) || function(rr, Lr) {
-         if (!rr) return;
-         if ("string" === typeof rr) return fC(rr, Lr);
-         var tr = Object.prototype.toString.call(rr).slice(8, -1);
-         "Object" === tr && rr.constructor && (tr = rr.constructor.name);
-         if ("Map" === tr || "Set" === tr) return Array.from(rr);
-         if ("Arguments" === tr || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(tr)) return fC(rr, Lr)
-       }(rr) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       var oU;
+       return (null !== (oU = String(UU).split(".")[1]) && void 0 !== oU ? oU : "").length
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18509-L18533` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L148) · [Before (L18509-L18533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18509-L18533)

```diff
-       for (var Lr = 1; Lr < arguments.length; Lr++) {
-         var tr = null != arguments[Lr] ? arguments[Lr] : {};
-         Lr % 2 ? uC(Object(tr), !0).forEach((function(Lr) {
-           EC(rr, Lr, tr[Lr])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : uC(Object(tr)).forEach((function(Lr) {
-           Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
-         }))
-       }
-       return rr
-     }
- 
-     function EC(rr, Lr, tr) {
-       return (Lr = function(rr) {
-         var Lr = function(rr, Lr) {
-           if ("object" != cC(rr) || !rr) return rr;
-           var tr = rr[Symbol.toPrimitive];
- ... (9 more removed lines; see GitHub link above)
+       let {
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18535-L18927` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L150-L181) · [Before (L18535-L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18535-L18927)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : rr[Lr] = tr, rr
-     }
- 
-     function YC(rr, Lr, tr) {
-       return EK()(rr) || EK()(Lr) ? tr : (0, xC.t)(Lr) ? TK()(rr, Lr, tr) : FK()(Lr) ? Lr(rr) : tr
-     }
- 
-     function FC(rr, Lr, tr, pr) {
-       var sr = WK()(rr, (function(rr) {
-         return YC(rr, Lr)
-       }));
-       if ("number" === tr) {
-         var Kr = sr.filter((function(rr) {
- ... (377 more removed lines; see GitHub link above)
+         min: yU,
+         max: DU,
+         step: VU,
+         onChange: kU,
+         orientation: MU,
+         reverse: ZU,
+         setIsChanging: nU,
+         tooltip: TU,
+         labels: pU,
+         handleLabel: mU,
+         format: KU,
+         onChangeStart: FU,
+         onChangeComplete: eU,
+         padStep: lU,
+         disabled: sU = !1
+       } = UU;
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18929-L18937` → after: `L183-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L183-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L183-L225) · [Before (L18929-L18937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18929-L18937)

```diff
-         none: ZK,
-         silhouette: function(rr, Lr) {
-           if ((tr = rr.length) > 0) {
-             for (var tr, pr = 0, sr = rr[Lr[0]], Kr = sr.length; pr < Kr; ++pr) {
-               for (var Cr = 0, br = 0; Cr < tr; ++Cr) br += rr[Cr][pr][1] || 0;
-               sr[pr][1] += sr[pr][0] = -br / 2
-             }
-             ZK(rr, Lr)
-           }
+         GU = (0, qU.useRef)(eU);
+       GU.current = eU, (0, qU.useEffect)((() => {
+         const UU = rU.current;
+         if (!UU) return;
+         const oU = UU => {
+           var oU;
+           CU.has(UU.key) && (null === (oU = GU.current) || void 0 === oU || oU.call(GU))
+         };
+         return UU.addEventListener("keyup", oU), () => {
+           UU.removeEventListener("keyup", oU)
+         }
+       }), []);
+       const YU = (0, qU.useRef)(null),
+         QU = (0, qU.useRef)((() => {}));
+       QU.current = () => {
+         null === nU || void 0 === nU || nU(!1), null === eU || void 0 === eU || eU()
+ ... (27 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18939-L18952` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L227-L230) · [Before (L18939-L18952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18939-L18952)

```diff
-         wiggle: function(rr, Lr) {
-           if ((sr = rr.length) > 0 && (pr = (tr = rr[Lr[0]]).length) > 0) {
-             for (var tr, pr, sr, Kr = 0, Cr = 1; Cr < pr; ++Cr) {
-               for (var br = 0, kr = 0, Sr = 0; br < sr; ++br) {
-                 for (var Rr = rr[Lr[br]], Nr = Rr[Cr][1] || 0, yr = (Nr - (Rr[Cr - 1][1] || 0)) / 2, qr = 0; qr < br; ++qr) {
-                   var Br = rr[Lr[qr]];
-                   yr += (Br[Cr][1] || 0) - (Br[Cr - 1][1] || 0)
-                 }
-                 kr += Nr, Sr += yr * Nr
-               }
-               tr[Cr - 1][1] += tr[Cr - 1][0] = Kr, kr && (Kr -= Sr / kr)
-             }
-             tr[Cr - 1][1] += tr[Cr - 1][0] = Kr, ZK(rr, Lr)
-           }
+         setFraction: UU => {
+           if (sU) return;
+           const qU = JU(yU + (ZU ? 1 - UU : UU) * (DU - yU));
+           qU !== oU && (AU.current || (AU.current = !0, null === FU || void 0 === FU || FU()), kU(qU))
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L18954-L19109` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L232-L233) · [Before (L18954-L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L18954-L19109)

```diff
-         positive: function(rr) {
-           var Lr = rr.length;
-           if (!(Lr <= 0))
-             for (var tr = 0, pr = rr[0].length; tr < pr; ++tr)
-               for (var sr = 0, Kr = 0; Kr < Lr; ++Kr) {
-                 var Cr = oK()(rr[Kr][tr][1]) ? rr[Kr][tr][0] : rr[Kr][tr][1];
-                 Cr >= 0 ? (rr[Kr][tr][0] = sr, rr[Kr][tr][1] = sr + Cr, sr = rr[Kr][tr][1]) : (rr[Kr][tr][0] = 0, rr[Kr][tr][1] = 0)
-               }
-         }
-       },
-       zC = function(rr, Lr, tr) {
-         var pr = Lr.map((function(rr) {
-             return rr.props.dataKey
-           })),
-           sr = VC[tr],
-           Kr = function() {
- ... (140 more removed lines; see GitHub link above)
+         endDrag: () => {
+           AU.current && (AU.current = !1, null === eU || void 0 === eU || eU())
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19111-L19155` → after: `L235-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L235-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L235-L263) · [Before (L19111-L19155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19111-L19155)

```diff
-         return null
-       },
-       Kb = function(rr, Lr, tr) {
-         return Object.keys(rr).reduce((function(pr, sr) {
-           var Kr = rr[sr].stackedData.reduce((function(rr, pr) {
-             var sr = pr.slice(Lr, tr + 1).reduce((function(rr, Lr) {
-               return [uK()(Lr.concat([rr[0]]).filter(xC.w)), lK()(Lr.concat([rr[1]]).filter(xC.w))]
-             }), [1 / 0, -1 / 0]);
-             return [Math.min(rr[0], sr[0]), Math.max(rr[1], sr[1])]
-           }), [1 / 0, -1 / 0]);
-           return [Math.min(Kr[0], pr[0]), Math.max(Kr[1], pr[1])]
-         }), [1 / 0, -1 / 0]).map((function(rr) {
-           return rr === 1 / 0 || rr === -1 / 0 ? 0 : rr
-         }))
-       },
-       Cb = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
- ... (29 more removed lines; see GitHub link above)
+       }), (0, PU.jsx)("div", {
+         ref: rU,
+         style: {
+           display: "contents"
+         },
+         children: (0, PU.jsx)(RU.d, {
+           ref: YU,
+           value: oU,
+           min: yU,
+           max: DU,
+           step: VU,
+           onChange: (UU, oU) => {
+             if ("keydown" !== oU.type) {
+               if ("mousemove" === oU.type && 0 === oU.buttons) return void YU.current.handleEnd();
+               if (YU.current.state.limit <= 0) return
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19185-L19629` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L266-L277) · [Before (L19185-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19185-L19629)

```diff
-       }
-   },
-   7414: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => yr,
-       g: () => Nr
-     });
-     var pr = tr(7259);
- 
-     function sr(rr) {
-       return sr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, sr(rr)
-     }
- ... (429 more removed lines; see GitHub link above)
+       })
+     }
+     async function FU() {
+       const UU = nU.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await UU.getResult() && (0, TU.reloadBloxd)()
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19633-L19637` → after: `L281-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L281-L302) · [Before (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19633-L19637)

```diff
-       return jr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, jr(rr)
+       let {
+         label: oU,
+         options: yU,
+         value: qU,
+         onChange: RU,
+         circleInfoText: DU
+       } = UU;
+       return (0, PU.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, PU.jsxs)("div", {
+           className: "SliderText",
+           children: [oU, DU && (0, PU.jsx)(VU.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: DU
+           })]
+         }), (0, PU.jsx)(kU.d, {
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19639-L19666` → after: `L304-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L304-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L304-L336) · [Before (L19639-L19666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19639-L19666)

```diff
-     var gr = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (12 more removed lines; see GitHub link above)
+   },
+   8157: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => iU
+     });
+     var qU = yU(68),
+       RU = yU(1877),
+       DU = yU(8060),
+       VU = yU(1477),
+       kU = yU(411),
+       MU = yU(1891),
+       ZU = yU(1812),
+       nU = yU(1870),
+       TU = yU(1799),
+       hU = yU(1695),
+       PU = yU(1968),
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19668-L19675` → after: `L338-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L338-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L338-L499) · [Before (L19668-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19668-L19675)

```diff
-     function Hr(rr, Lr) {
-       var tr = [],
-         pr = [];
-       return pr = Array.isArray(Lr) ? Lr.map((function(rr) {
-         return cr(rr)
-       })) : [cr(Lr)], ur(rr).forEach((function(rr) {
-         var Lr = sr()(rr, "type.displayName") || sr()(rr, "type.name"); - 1 !== pr.indexOf(Lr) && tr.push(rr)
-       })), tr
+     function QU(UU) {
+       let {
+         details: oU,
+         owner: yU,
+         onChanged: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, eU.J)(), kU = (0, nU.useNavigatePreserveSearch)(), {
+         userContext: MU
+       } = (0, wU.c)(), [hU, PU] = (0, qU.useState)(!1), [pU, mU] = (0, qU.useState)(null), [CU, FU] = (0, qU.useState)(!1), {
+         packId: lU,
+         name: sU,
+         description: QU,
+         live: AU
+       } = oU;
+ ... (146 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19678-L19680` → after: `L510-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L510-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L510-L584) · [Before (L19678-L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19678-L19680)

```diff
-     function Er(rr, Lr) {
-       var tr = Hr(rr, Lr);
-       return tr && tr[0]
+     function gU(UU) {
+       let {
+         item: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, eU.J)(), [RU] = (0, zU.h)(), [VU, kU] = (0, qU.useState)(RU), [MU, ZU] = (0, qU.useState)(!1), [nU, TU] = (0, qU.useState)(!1), {
+         s3Url: hU
+       } = NU.clientSideServerUrls, {
+         width: PU,
+         height: pU
+       } = DU.u.large, mU = (0, DU.y)(hU, oU, VU, "large"), {
+         renderVersion: CU
+       } = oU;
+       return (0, GU.jsxs)("div", {
+         className: "ShaderPackPreviews",
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19682-L19720` → after: `L586-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L586-L597) · [Before (L19682-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19682-L19720)

```diff
-     var Yr = function(rr) {
-         if (!rr || !rr.props) return !1;
-         var Lr = rr.props,
-           tr = Lr.width,
-           pr = Lr.height;
-         return !(!(0, ar.w)(tr) || tr <= 0 || !(0, ar.w)(pr) || pr <= 0)
-       },
-       Fr = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       ir = function(rr) {
-         return rr && rr.type && kr()(rr.type) && Fr.indexOf(rr.type) >= 0
-       },
-       nr = function(rr) {
-         return rr && "object" === jr(rr) && "clipDot" in rr
-       },
-       Dr = function(rr, Lr, tr) {
-         if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
- ... (23 more removed lines; see GitHub link above)
+ 
+     function LU(UU) {
+       let {
+         fullUrl: oU,
+         largeUrl: yU,
+         alt: RU,
+         onClose: DU
+       } = UU;
+       const VU = (0, qU.useRef)(null);
+       return (0, bU.u)("popup", VU, DU), (0, qU.useEffect)((() => {
+         function UU(UU) {
+           "Escape" === UU.key && (UU.stopPropagation(), DU())
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19722-L19733` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L599-L600) · [Before (L19722-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19722-L19733)

```diff
-         return !0
-       },
-       Jr = function(rr, Lr) {
-         if (Cr()(rr) && Cr()(Lr)) return !0;
-         if (!Cr()(rr) && !Cr()(Lr)) {
-           var tr = rr.props || {},
-             pr = tr.children,
-             sr = xr(tr, vr),
-             Kr = Lr.props || {},
-             br = Kr.children,
-             kr = xr(Kr, wr);
-           return pr && br ? (0, er.c)(sr, kr) && Tr(pr, br) : !pr && !br && (0, er.c)(sr, kr)
+         return window.addEventListener("keydown", UU, !0), () => {
+           window.removeEventListener("keydown", UU, !0)
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19735-L19750` → after: `L602-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L602-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L602-L612) · [Before (L19735-L19750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19735-L19750)

```diff
-         return !1
-       },
-       Wr = function(rr, Lr) {
-         var tr = [],
-           pr = {};
-         return ur(rr).forEach((function(rr, sr) {
-           if (ir(rr)) tr.push(rr);
-           else if (rr) {
-             var Kr = cr(rr.type),
-               Cr = Lr[Kr] || {},
-               br = Cr.handler,
-               kr = Cr.once;
-             if (br && (!kr || !pr[Kr])) {
-               var Sr = br(rr, Kr, sr);
-               tr.push(Sr), pr[Kr] = !0
-             }
+       }), [DU]), (0, AU.createPortal)((0, GU.jsxs)("div", {
+         ref: VU,
+         className: "ShaderPackFullSize",
+         onClick: DU,
+         children: [(0, GU.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: oU,
+           alt: RU,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${yU})`
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19752-L19768` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L614-L618) · [Before (L19752-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19752-L19768)

```diff
-         })), tr
-       },
-       Pr = function(rr) {
-         var Lr = rr && rr.type;
-         return Lr && gr[Lr] ? gr[Lr] : null
-       },
-       or = function(rr, Lr) {
-         return ur(Lr).indexOf(rr)
-       }
-   },
-   6718: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       for (var tr in rr)
-         if ({}.hasOwnProperty.call(rr, tr) && (!{}.hasOwnProperty.call(Lr, tr) || rr[tr] !== Lr[tr])) return !1;
-       for (var pr in Lr)
-         if ({}.hasOwnProperty.call(Lr, pr) && !{}.hasOwnProperty.call(rr, pr)) return !1;
- ... (1 more removed lines; see GitHub link above)
+         }), (0, GU.jsx)(TU.i, {
+           className: "ShaderPackFullSizeClose",
+           onClick: DU
+         })]
+       }), document.body)
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19770-L19780` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L620) · [Before (L19770-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19770-L19780)

```diff
-     tr.d(Lr, {
-       c: () => pr
-     })
-   },
-   7496: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Rr
-     });
-     var pr = tr(7325),
-       sr = tr(7422),
-       Kr = tr(6701);
+     const IU = 5;
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19783-L19788` → after: `L623-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L623-L633) · [Before (L19783-L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19783-L19788)

```diff
-       return Cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, Cr(rr)
-     }
+       let {
+         item: oU,
+         packUrl: yU,
+         baselineUrl: RU
+       } = UU;
+       const {
+         t: VU
+       } = (0, eU.J)(), [kU, MU] = (0, qU.useState)(50), ZU = (0, qU.useRef)(!1), nU = (0, qU.useRef)(null), {
+         width: TU,
+         height: hU
+       } = DU.u.large;
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19790-L19796` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L635-L636) · [Before (L19790-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19790-L19796)

```diff
-     function br(rr, Lr) {
-       var tr = Object.keys(rr);
-       if (Object.getOwnPropertySymbols) {
-         var pr = Object.getOwnPropertySymbols(rr);
-         Lr && (pr = pr.filter((function(Lr) {
-           return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
-         }))), tr.push.apply(tr, pr)
+       function PU(UU) {
+         MU((oU => (0, HU.g)(oU + UU, 0, 100)))
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19801-L19808` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L639-L641) · [Before (L19801-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19801-L19808)

```diff
-     function kr(rr) {
-       for (var Lr = 1; Lr < arguments.length; Lr++) {
-         var tr = null != arguments[Lr] ? arguments[Lr] : {};
-         Lr % 2 ? br(Object(tr), !0).forEach((function(Lr) {
-           Sr(rr, Lr, tr[Lr])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : br(Object(tr)).forEach((function(Lr) {
-           Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
-         }))
+       function pU(UU) {
+         const oU = UU.currentTarget.getBoundingClientRect();
+         MU((0, HU.g)((UU.clientX - oU.left) / oU.width * 100, 0, 100))
```

#### 25. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19810-L19871` → after: `L643-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L643-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L643-L703) · [Before (L19810-L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19810-L19871)

```diff
-       return rr
-     }
- 
-     function Sr(rr, Lr, tr) {
-       return (Lr = function(rr) {
-         var Lr = function(rr, Lr) {
-           if ("object" != Cr(rr) || !rr) return rr;
-           var tr = rr[Symbol.toPrimitive];
-           if (void 0 !== tr) {
-             var pr = tr.call(rr, Lr || "default");
-             if ("object" != Cr(pr)) return pr;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === Lr ? String : Number)(rr)
-         }(rr, "string");
-         return "symbol" == Cr(Lr) ? Lr : Lr + ""
- ... (46 more removed lines; see GitHub link above)
+       return (0, xU.g)(nU, {
+         adjust: UU => {
+           PU(UU * IU)
+         },
+         setFraction: UU => {
+           MU(100 * UU)
+         },
+         endDrag: () => {}
+       }), (0, GU.jsxs)("div", {
+         ref: nU,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": VU("shaderPackListing:compare"),
+ ... (45 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19901-L19905` → after: `L708-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L708-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L708-L721) · [Before (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19901-L19905)

```diff
-       return Cr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
-         return typeof rr
-       } : function(rr) {
-         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
-       }, Cr(rr)
+       let {
+         side: oU,
+         onClick: yU,
+         children: qU
+       } = UU;
+       return (0, GU.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${oU}`,
+         onClick: yU,
+         children: (0, GU.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: qU
+         })
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19907-L19953` → after: `L723-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L723-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L723-L734) · [Before (L19907-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19907-L19953)

```diff
-     var br = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       kr = ["points", "pathLength"],
-       Sr = {
-         svg: ["viewBox", "children"],
-         polygon: kr,
-         polyline: kr
-       },
-       Rr = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       Nr = function(rr, Lr) {
-         if (!rr || "function" === typeof rr || "boolean" === typeof rr) return null;
-         var tr = rr;
-         if ((0, pr.isValidElement)(rr) && (tr = rr.props), !Kr()(tr)) return null;
-         var sr = {};
-         return Object.keys(tr).forEach((function(rr) {
-           Rr.includes(rr) && (sr[rr] = Lr || function(Lr) {
-             return tr[rr](tr, Lr)
- ... (31 more removed lines; see GitHub link above)
+     var SU = yU(6486),
+       dU = yU(376),
+       uU = yU(876),
+       XU = yU(4477);
+     const EU = {
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
```

#### 28. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19956-L19978` → after: `L737-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L737-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L737-L777) · [Before (L19956-L19978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19956-L19978)

```diff
-       if ("object" === typeof rr && null !== rr) {
-         var Lr = rr.$$typeof;
-         switch (Lr) {
-           case pr:
-             switch (rr = rr.type) {
-               case Kr:
-               case br:
-               case Cr:
-               case yr:
-               case qr:
-                 return rr;
-               default:
-                 switch (rr = rr && rr.$$typeof) {
-                   case Rr:
-                   case Sr:
-                   case Nr:
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: oU
+       } = (0, wU.c)(), [RU, DU] = (0, qU.useState)(null), [VU, kU] = (0, qU.useState)(!1), [MU, ZU] = (0, qU.useState)(!1), [nU, TU] = (0, qU.useState)(null), hU = null === UU || void 0 === UU ? void 0 : UU.packId, PU = null === UU || void 0 === UU ? void 0 : UU.sourceHash;
+       return (0, qU.useEffect)((() => {
+         if (kU(!1), TU(null), void 0 === hU) return;
+         let UU = !1;
+         return Promise.all([(0, FU.hasUsableWebGpuAdapter)(), (0, XU.c)()]).then((oU => {
+           let [yU, qU] = oU;
+           var RU;
+           UU || (DU(yU), kU((null === qU || void 0 === qU || null === (RU = qU.listing) || void 0 === RU ? void 0 : RU.packId) === hU && qU.listing.sourceHash === PU))
+         })).catch((oU => {
+           console.error("Failed to check whether this shader pack can be used", oU), UU || DU(!1)
+         })), () => {
+           UU = !0
+         }
+       }), [hU, PU]), {
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19980-L19981` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L779) · [Before (L19980-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19980-L19981)

```diff
-           case sr:
-             return Lr
+           }(UU)
```

#### 30. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19985-L19992` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L783) · [Before (L19985-L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19985-L19992)

```diff
-     tr = Symbol.for("react.module.reference"), Lr.isFragment = function(rr) {
-       return Zr(rr) === Kr
-     }
-   },
-   6709: (rr, Lr, tr) => {
-     rr.exports = tr(6713)
-   },
-   6344: (rr, Lr, tr) => {
+ 
```

#### 31. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L19994-L20009` → after: `L785-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L785-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L785-L816) · [Before (L19994-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L19994-L20009)

```diff
-       var Lr, tr, sr = "";
-       if ("string" == typeof rr || "number" == typeof rr) sr += rr;
-       else if ("object" == typeof rr)
-         if (Array.isArray(rr)) {
-           var Kr = rr.length;
-           for (Lr = 0; Lr < Kr; Lr++) rr[Lr] && (tr = pr(rr[Lr])) && (sr && (sr += " "), sr += tr)
-         } else
-           for (tr in rr) rr[tr] && (sr && (sr += " "), sr += tr);
-       return sr
-     }
-     tr.d(Lr, {
-       d: () => sr
-     });
-     const sr = function() {
-       for (var rr, Lr, tr = 0, sr = "", Kr = arguments.length; tr < Kr; tr++)(rr = arguments[tr]) && (Lr = pr(rr)) && (sr && (sr += " "), sr += Lr);
-       return sr
+       let {
+         packUse: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, eU.J)(), {
+         webGpuUsable: qU,
+         inUse: RU,
+         busy: DU,
+         errorKey: VU,
+         use: kU
+       } = oU, MU = (0, uU.b)(), ZU = RU && !MU;
+       return (0, GU.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, GU.jsxs)(TU.l, {
+           disabled: !0 !== qU || RU || MU,
+ ... (16 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20021-L20029` → after: `L820-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L820-L828) · [Before (L20021-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20021-L20029)

```diff
-       var rr, Lr, tr = (0, sr.c)().unknown(void 0),
-         Cr = tr.domain,
-         br = tr.range,
-         kr = 0,
-         Sr = 1,
-         Rr = !1,
-         Nr = 0,
-         yr = 0,
-         qr = .5;
+       var UU;
+       const {
+         t: oU
+       } = (0, eU.J)(), yU = (0, nU.useNavigatePreserveSearch)(), {
+         packId: DU
+       } = (0, RU.x)(), {
+         userContext: VU,
+         isUserContextUpdating: kU
+       } = (0, wU.c)(), [hU, pU] = (0, qU.useState)(null), [mU, FU] = (0, qU.useState)(null), [lU, sU] = (0, qU.useState)(0), rU = (0, qU.useRef)(0);
```

#### 33. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20032-L20068` → after: `L831-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L831-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L831-L892) · [Before (L20032-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20032-L20068)

```diff
-         var tr = Cr().length,
-           pr = Sr < kr,
-           sr = pr ? Sr : kr,
-           Kr = pr ? kr : Sr;
-         rr = (Kr - sr) / Math.max(1, tr - Nr + 2 * yr), Rr && (rr = Math.floor(rr)), sr += (Kr - sr - rr * (tr - Nr)) * qr, Lr = rr * (1 - Nr), Rr && (sr = Math.round(sr), Lr = Math.round(Lr));
-         var Br = function(rr, Lr, tr) {
-           rr = +rr, Lr = +Lr, tr = (sr = arguments.length) < 2 ? (Lr = rr, rr = 0, 1) : sr < 3 ? 1 : +tr;
-           for (var pr = -1, sr = 0 | Math.max(0, Math.ceil((Lr - rr) / tr)), Kr = new Array(sr); ++pr < sr;) Kr[pr] = rr + pr * tr;
-           return Kr
-         }(tr).map((function(Lr) {
-           return sr + rr * Lr
-         }));
-         return br(pr ? Br.reverse() : Br)
-       }
-       return delete tr.unknown, tr.domain = function(rr) {
-         return arguments.length ? (Cr(rr), Br()) : Cr()
- ... (21 more removed lines; see GitHub link above)
+         var UU;
+         null !== (UU = (0, nU.getPreviousLocation)()) && void 0 !== UU && UU.startsWith(JU.Q) ? yU(-1) : yU(JU.Q)
+       }(0, CU.d)(aU), (0, zU.e)(), (0, qU.useEffect)((() => {
+         if (kU || void 0 === DU) return;
+         const UU = ++rU.current;
+         FU(null), KU.b.getShaderPack(VU, DU).then((oU => {
+           rU.current === UU && pU(oU)
+         })).catch((oU => {
+           rU.current === UU && (console.error("Failed to get the shader pack", oU), pU(null), FU({
+             error: oU
+           }))
+         }))
+       }), [DU, VU, kU, lU]);
+       const OU = () => {
+           sU((UU => UU + 1))
+         },
+ ... (46 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20148-L20149` → after: `L897-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L897-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L897-L899) · [Before (L20148-L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20148-L20149)

```diff
-         _intern: tr,
-         _key: pr
+         item: oU,
+         favourites: yU,
+         packUse: qU
```

#### 35. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20151-L20152` → after: `L901-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L901-L914) · [Before (L20151-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20151-L20152)

```diff
-       const sr = pr(Lr);
-       return tr.has(sr) ? tr.get(sr) : Lr
+       const RU = yU.isFavourite(oU.packId);
+       return (0, GU.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [FU.featureFlags.settings.canUseShaderPacks && (0, GU.jsx)(cU, {
+           packUse: qU
+         }), (0, GU.jsx)(TU.v, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             yU.toggle(oU.packId)
+           },
+           isLiked: !0 === RU,
+           isLoading: null === RU
+         })]
+       })
```

#### 36. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20155` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L917) · [Before (L20155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20155)

```diff
-     function Kr(rr, Lr) {
+     function Uo(UU) {
```

#### 37. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20157-L20158` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L919-L922) · [Before (L20157-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20157-L20158)

```diff
-         _intern: tr,
-         _key: pr
+         item: oU,
+         ownerPreview: yU,
+         bloxdhubSlug: qU,
+         actions: RU
```

#### 38. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20160-L20161` → after: `L924-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L924-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L924-L1006) · [Before (L20160-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20160-L20161)

```diff
-       const sr = pr(Lr);
-       return tr.has(sr) ? tr.get(sr) : (tr.set(sr, Lr), Lr)
+       const {
+         t: kU
+       } = (0, eU.J)(), MU = (0, mU.s)(), ZU = null === qU ? null : (0, DU.d)(qU);
+       return (0, GU.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [oU.description && (0, GU.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: oU.description
+         }), (0, GU.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+           children: [(null !== yU || null !== ZU) && (0, GU.jsx)("div", {
+             className: "ShaderPackAuthor",
+             children: null !== yU ? (0, GU.jsxs)(GU.Fragment, {
+               children: [(0, GU.jsx)(pU.d, {
+                 playerSocialPreview: yU,
+                 showLocation: !1,
+ ... (67 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20164` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1009) · [Before (L20164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20164)

```diff
-     function Cr(rr, Lr) {
+     function oo(UU) {
```

#### 40. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20166-L20167` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1011-L1013) · [Before (L20166-L20167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20166-L20167)

```diff
-         _intern: tr,
-         _key: pr
+         label: oU,
+         time: yU,
+         now: qU
```

#### 41. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20169-L20191` → after: `L1015-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1015-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1015-L1024) · [Before (L20169-L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20169-L20191)

```diff
-       const sr = pr(Lr);
-       return tr.has(sr) && (Lr = tr.get(sr), tr.delete(sr)), Lr
-     }
- 
-     function br(rr) {
-       return null !== rr && "object" === typeof rr ? rr.valueOf() : rr
-     }
-     var kr = tr(7433);
-     const Sr = Symbol("implicit");
- 
-     function Rr() {
-       var rr = new pr,
-         Lr = [],
-         tr = [],
-         sr = Sr;
- 
- ... (7 more removed lines; see GitHub link above)
+       const {
+         t: RU,
+         selectedLanguage: DU
+       } = (0, eU.J)(), VU = new Date(yU);
+       let MU = VU.toLocaleDateString();
+       if (qU - yU <= 30 * kU.l) {
+         const UU = (0, eU.p)(DU.code, "shaderPackListing:timeAgo");
+         MU = RU("shaderPackListing:timeAgo", {
+           time: (0, kU.wb)(UU, yU, qU)
+         })
```

#### 42. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20193-L20204` → after: `L1026-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1026-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1026-L1035) · [Before (L20193-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20193-L20204)

```diff
-       return Kr.domain = function(tr) {
-         if (!arguments.length) return Lr.slice();
-         Lr = [], rr = new pr;
-         for (const pr of tr) rr.has(pr) || rr.set(pr, Lr.push(pr) - 1);
-         return Kr
-       }, Kr.range = function(rr) {
-         return arguments.length ? (tr = Array.from(rr), Kr) : tr.slice()
-       }, Kr.unknown = function(rr) {
-         return arguments.length ? (sr = rr, Kr) : sr
-       }, Kr.copy = function() {
-         return Rr(Lr, tr).unknown(sr)
-       }, kr.c.apply(Kr, arguments), Kr
+       return (0, GU.jsx)(hU.h, {
+         tooltipInner: VU.toLocaleString(),
+         children: (0, GU.jsxs)("div", {
+           children: [(0, GU.jsx)("dt", {
+             children: oU
+           }), (0, GU.jsx)("dd", {
+             children: MU
+           })]
+         })
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20207` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1038) · [Before (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20207)

```diff
-   7503: (rr, Lr, tr) => {
+   8062: (UU, oU, yU) => {
```

#### 44. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20209` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1040) · [Before (L20209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20209)

```diff
-       b: () => pr
+       e: () => kU
```

#### 45. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20211` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1042-L1045) · [Before (L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20211)

```diff
-     Array.prototype.slice;
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(1440),
+       VU = yU(1548);
```

#### 46. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20214` → after: `L1048-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1048-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1048-L1060) · [Before (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20214)

```diff
-       return "object" === typeof rr && "length" in rr ? rr : Array.from(rr)
+       let {
+         item: oU,
+         className: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, DU.J)();
+       return null === oU.renderId || oU.previewsOutdated ? (0, VU.jsx)("div", {
+         className: RU()("ShaderPackPreviewsNotice", yU),
+         children: (0, VU.jsx)("span", {
+           children: qU(null === oU.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 47. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20217-L20222` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1063) · [Before (L20217-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20217-L20222)

```diff
-   7372: (rr, Lr, tr) => {
-     function pr(rr) {
-       return function() {
-         return rr
-       }
-     }
+   8077: (UU, oU, yU) => {
```

#### 48. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20231-L20309` → after: `L1067-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1067-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1067-L1072) · [Before (L20231-L20309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20231-L20309)

```diff
-     const pr = Math.PI,
-       sr = 2 * pr,
-       Kr = 1e-6,
-       Cr = sr - Kr;
- 
-     function br(rr) {
-       this._ += rr[0];
-       for (let Lr = 1, tr = rr.length; Lr < tr; ++Lr) this._ += arguments[Lr] + rr[Lr]
-     }
-     class kr {
-       constructor(rr) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == rr ? br : function(rr) {
-           let Lr = Math.floor(rr);
-           if (!(Lr >= 0)) throw new Error(`invalid digits: ${rr}`);
-           if (Lr > 15) return br;
-           const tr = 10 ** Lr;
- ... (63 more removed lines; see GitHub link above)
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(8060),
+       VU = yU(1440),
+       kU = yU(8055),
+       MU = yU(1548);
```

#### 49. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20312-L20322` → after: `L1075-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1075-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1075-L1107) · [Before (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20312-L20322)

```diff
-       let Lr = 3;
-       return rr.digits = function(tr) {
-         if (!arguments.length) return Lr;
-         if (null == tr) Lr = null;
-         else {
-           const rr = Math.floor(tr);
-           if (!(rr >= 0)) throw new RangeError(`invalid digits: ${tr}`);
-           Lr = rr
-         }
-         return rr
-       }, () => new kr(Lr)
+       let {
+         selected: oU,
+         onSelect: yU,
+         imageUrl: qU
+       } = UU;
+       const {
+         t: ZU
+       } = (0, VU.J)();
+       return (0, MU.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: DU.F.map((UU => {
+           const DU = qU(UU);
+           return (0, MU.jsxs)("button", {
+             type: "button",
+             "aria-pressed": UU === oU,
+             className: RU()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20326` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1110) · [Before (L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20326)

```diff
-   7232: (rr, Lr, tr) => {
+   6512: (UU, oU, yU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20328` → after: `L1112-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1112-L1113) · [Before (L20328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20328)

```diff
-       d: () => Kr
+       c: () => DU,
+       g: () => VU
```

#### 52. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L20330-L20338` → after: `L1115-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1115-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/134.js#L1115-L1138) · [Before (L20330-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/134.js#L20330-L20338)

```diff
-     var pr = !0,
-       sr = "Invariant failed";
- 
-     function Kr(rr, Lr) {
-       if (!rr) {
-         if (pr) throw new Error(sr);
-         var tr = "function" === typeof Lr ? Lr() : Lr,
-           Kr = tr ? "".concat(sr, ": ").concat(tr) : sr;
-         throw new Error(Kr)
+     var qU = yU(68);
+     const RU = new WeakMap,
+       DU = UU => {
+         var oU;
+         const yU = UU.closest("[data-pad-slider]");
+         return yU && null !== (oU = RU.get(yU)) && void 0 !== oU ? oU : null
+       },
+       VU = (UU, oU) => {
+         const yU = (0, qU.useRef)(oU);
+         yU.current = oU, (0, qU.useEffect)((() => {
+           if (UU.current) return ((UU, oU) => (RU.set(UU, oU), () => {
+             RU.get(UU) === oU && RU.delete(UU)
+           }))(UU.current, {
+             adjust: UU => {
+               yU.current.adjust(UU)
+             },
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L5-L333` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L4-L7) · [Before (L5-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L5-L333)

```diff
-   7701: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       Graph: () => Or,
-       debug: () => Ft,
-       default: () => nt,
-       graphlib: () => Kr,
-       layout: () => qt,
-       util: () => it,
-       version: () => KL
-     });
-     var pr = Object.defineProperty,
-       sr = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? pr(rr, Lr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: tr
- ... (313 more removed lines; see GitHub link above)
+   6527: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       e: () => ZU
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L335-L492` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L9-L14) · [Before (L335-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L335-L492)

```diff
-     var vr = () => 1;
- 
-     function wr(rr, Lr, tr, pr) {
-       return function(rr, Lr, tr, pr) {
-         let sr, Kr = {},
-           Cr = 0,
-           br = rr.nodes(),
-           kr = function(rr) {
-             let Lr = Kr[rr.v],
-               pr = Kr[rr.w];
-             if (!Lr || !pr) return;
-             let Cr = tr(rr);
-             Lr.distance + Cr < pr.distance && (Kr[rr.w] = {
-               distance: Lr.distance + Cr,
-               predecessor: rr.v
-             }, sr = !0)
- ... (142 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(99),
+       kU = yU(4972),
+       MU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L494-L497` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L16-L17) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L494-L497)

```diff
-     function lr(rr, Lr, tr) {
-       return rr.nodes().reduce((function(pr, sr) {
-         return pr[sr] = cr(rr, sr, Lr, tr), pr
-       }), {})
+     function ZU() {
+       return !(0, VU.isMobile)()
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L501-L697` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L21-L39) · [Before (L501-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L501-L697)

```diff
-       let Lr = 0,
-         tr = [],
-         pr = {},
-         sr = [];
- 
-       function Kr(Cr) {
-         var br;
-         let kr = pr[Cr] = {
-           onStack: !0,
-           lowlink: Lr,
-           index: Lr++
-         };
-         if (tr.push(Cr), null == (br = rr.successors(Cr)) || br.forEach((function(rr) {
-             if (rr in pr) {
-               let Lr = pr[rr];
-               null != Lr && Lr.onStack && (kr.lowlink = Math.min(kr.lowlink, Lr.index))
- ... (181 more removed lines; see GitHub link above)
+       let {
+         disabled: oU,
+         openFolderPicker: yU,
+         onFiles: VU
+       } = UU;
+       const {
+         t: nU
+       } = (0, DU.J)(), TU = (0, qU.useRef)(null);
+       return (0, MU.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, MU.jsx)("input", {
+           ref: TU,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L699-L704` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L41-L51) · [Before (L699-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L699-L704)

```diff
-           if (sr) return wr(rr, Lr, tr, pr)
-         }
-         return cr(rr, Lr, tr, pr)
-       }(rr, Lr, tr, null != pr ? pr : Lr => {
-         var tr;
-         return null != (tr = rr.outEdges(Lr)) ? tr : []
+         }), ZU() && (0, MU.jsx)(RU.e, {
+           disabled: oU,
+           onClick: yU,
+           children: nU("general:chooseFolder")
+         }), (0, MU.jsx)(RU.e, {
+           disabled: oU,
+           onClick: () => {
+             (0, kU.f)(TU.current)
+           },
+           children: nU("general:chooseZip")
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L707-L953` → after: `L54-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L54-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L54-L62) · [Before (L707-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L707-L953)

```diff
-     var Or = kr;
- 
-     function Ar(rr, Lr, tr, pr) {
-       let sr = pr;
-       for (; rr.hasNode(sr);) sr = Ur(pr);
-       return tr.dummy = Lr, rr.setNode(sr, tr), sr
-     }
- 
-     function dr(rr) {
-       let Lr = new Or({
-         multigraph: rr.isMultigraph()
-       }).setGraph(rr.graph());
-       return rr.nodes().forEach((tr => {
-         rr.children(tr).length || Lr.setNode(tr, rr.node(tr))
-       })), rr.edges().forEach((tr => {
-         Lr.setEdge(tr, rr.edge(tr))
- ... (231 more removed lines; see GitHub link above)
+   },
+   6519: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => kU,
+       g: () => VU,
+       j: () => DU
+     });
+     var qU = yU(4459);
+     const RU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L956-L992` → after: `L65-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L65-L68) · [Before (L956-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L956-L992)

```diff
-       var tr;
-       ("greedy" === rr.graph().acyclicer ? RL(rr, (tr = rr, rr => tr.edge(rr).weight)) : function(rr, Lr) {
-         let tr = [],
-           pr = {},
-           sr = {};
- 
-         function Kr(Lr) {
-           Object.hasOwn(sr, Lr) || (sr[Lr] = !0, pr[Lr] = !0, rr.outEdges(Lr).forEach((rr => {
-             Object.hasOwn(pr, rr.w) ? tr.push(rr) : Kr(rr.w)
-           })), delete pr[Lr])
-         }
- 
-         function Cr(Kr) {
-           var br;
-           Object.hasOwn(sr, Kr) || (sr[Kr] = !0, pr[Kr] = !0, null == (br = rr.outEdges(Kr)) || br.forEach((sr => {
-             var br, kr;
- ... (21 more removed lines; see GitHub link above)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const qU = {};
+       for (const RU in yU) qU[RU] = `\0${RU}\0`;
+       return UU(oU, qU).replace(/\0(\w+)\0/g, ((UU, oU) => yU[oU]))
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L996-L1017` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L72) · [Before (L996-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L996-L1017)

```diff
-       rr.graph().dummyChains = [], rr.edges().forEach((Lr => function(rr, Lr) {
-         let tr, pr, sr, Kr = Lr.v,
-           Cr = rr.node(Kr).rank,
-           br = Lr.w,
-           kr = rr.node(br).rank,
-           Sr = Lr.name,
-           Rr = rr.edge(Lr),
-           Nr = Rr.labelRank;
-         if (kr === Cr + 1) return;
-         for (rr.removeEdge(Lr), sr = 0, ++Cr; Cr < kr; ++sr, ++Cr) Rr.points = [], pr = {
-           width: 0,
-           height: 0,
-           edgeLabel: Rr,
-           edgeObj: Lr,
-           rank: Cr
-         }, tr = Ar(rr, "edge", pr, "_d"), Cr === Nr && (pr.width = Rr.width, pr.height = Rr.height, pr.dummy = "edge-label", pr.labelpos = Rr.labelpos), rr.setEdge(Kr, tr, {
- ... (6 more removed lines; see GitHub link above)
+       return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1021-L1067` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L76-L79) · [Before (L1021-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1021-L1067)

```diff
-       let Lr = {};
-       rr.sources().forEach((function tr(pr) {
-         let sr = rr.node(pr);
-         if (Object.hasOwn(Lr, pr)) return sr.rank;
-         Lr[pr] = !0;
-         let Kr = rr.outEdges(pr),
-           Cr = Kr ? Kr.map((Lr => null == Lr ? Number.POSITIVE_INFINITY : tr(Lr.w) - rr.edge(Lr).minlen)) : [],
-           br = mr(Math.min, Cr);
-         return br === Number.POSITIVE_INFINITY && (br = 0), sr.rank = br
-       }))
-     }
- 
-     function eL(rr, Lr) {
-       return rr.node(Lr.w).rank - rr.node(Lr.v).rank - rr.edge(Lr).minlen
-     }
-     var ZL = function(rr) {
- ... (31 more removed lines; see GitHub link above)
+       const oU = new Map(UU.map((UU => [MU(UU).join("."), UU])));
+       if (0 === oU.size) return [];
+       const yU = nU([...oU.values()]);
+       return 0 === yU[0].length ? [] : yU
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1075-L1136` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L83) · [Before (L1075-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1075-L1136)

```diff
-       rr = function(rr) {
-         let Lr = (new Or).setGraph(rr.graph());
-         return rr.nodes().forEach((tr => Lr.setNode(tr, rr.node(tr)))), rr.edges().forEach((tr => {
-           let pr = Lr.edge(tr.v, tr.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             sr = rr.edge(tr);
-           Lr.setEdge(tr.v, tr.w, {
-             weight: pr.weight + sr.weight,
-             minlen: Math.max(pr.minlen, sr.minlen)
-           })
-         })), Lr
-       }(rr), aL(rr);
-       let Lr, tr, pr = ZL(rr);
-       for (HL(pr), fL(pr, rr); Lr = YL(pr);) tr = FL(pr, rr, Lr), iL(pr, rr, Lr, tr)
- ... (46 more removed lines; see GitHub link above)
+       return RU.map((oU => oU(UU)))
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1140-L1190` → after: `L88-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L88-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L88-L96) · [Before (L1140-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1140-L1190)

```diff
-       return rr.edges().find((Lr => rr.edge(Lr).cutvalue < 0))
-     }
- 
-     function FL(rr, Lr, tr) {
-       let pr = tr.v,
-         sr = tr.w;
-       Lr.hasEdge(pr, sr) || (pr = tr.w, sr = tr.v);
-       let Kr = rr.node(pr),
-         Cr = rr.node(sr),
-         br = Kr,
-         kr = !1;
-       return Kr.lim > Cr.lim && (br = Cr, kr = !0), Lr.edges().filter((Lr => kr === nL(rr, rr.node(Lr.v), br) && kr !== nL(rr, rr.node(Lr.w), br))).reduce(((rr, tr) => eL(Lr, tr) < eL(Lr, rr) ? tr : rr))
-     }
- 
-     function iL(rr, Lr, tr, pr) {
-       let sr = tr.v,
- ... (35 more removed lines; see GitHub link above)
+       const oU = RU.map((oU => new Set(UU.map(oU)))),
+         yU = oU.reduce(((UU, oU) => UU * oU.size), 1),
+         qU = oU.every(((UU, oU) => 1 === UU.size || UU.size === ZU[oU]));
+       if (yU === UU.length && qU) return [RU.filter(((UU, yU) => 1 === oU[yU].size)).map((oU => oU(UU[0])))];
+       let DU = null;
+       for (let VU = 0; VU < RU.length; VU++) {
+         if (1 === oU[VU].size) continue;
+         const yU = TU(UU, RU[VU]).flatMap(nU);
+         (null === DU || yU.length < DU.length) && (DU = yU)
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1424-L1596` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L102-L106) · [Before (L1424-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1424-L1596)

```diff
-       let tr = {};
-       return rr.forEach(((rr, Lr) => {
-           let pr = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [rr.v],
-             i: Lr
-           };
-           void 0 !== rr.barycenter && (pr.barycenter = rr.barycenter, pr.weight = rr.weight), tr[rr.v] = pr
-         })), Lr.edges().forEach((rr => {
-           let Lr = tr[rr.v],
-             pr = tr[rr.w];
-           void 0 !== Lr && void 0 !== pr && (pr.indegree++, Lr.out.push(pr))
-         })),
-         function(rr) {
- ... (157 more removed lines; see GitHub link above)
+       const yU = new Map;
+       for (const RU of UU) {
+         var qU;
+         const UU = oU(RU);
+         yU.set(UU, [...null !== (qU = yU.get(UU)) && void 0 !== qU ? qU : [], RU])
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1598-L1641` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L108) · [Before (L1598-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1598-L1641)

```diff
-       return Object.defineProperty(Hr, "result", {
-         value: Hr,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(Hr, "usedBias", {
-         value: ur,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Hr
-     }
- 
-     function Lt(rr, Lr, tr, pr) {
-       pr || (pr = rr.nodes());
-       let sr = function(rr) {
- ... (28 more removed lines; see GitHub link above)
+       return [...yU.values()]
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1645-L1786` → after: `L133-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L133-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L133-L160) · [Before (L1645-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1645-L1786)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof Lr.customOrder) return void Lr.customOrder(rr, tt);
-       let pr = Gr(rr),
-         sr = pt(rr, rL(1, pr + 1), "inEdges"),
-         Kr = pt(rr, rL(pr - 1, -1, -1), "outEdges"),
-         Cr = mL(rr, tr);
-       if (Kt(rr, Cr), Lr.disableOptimalOrderHeuristic) return;
-       let br, kr = Number.POSITIVE_INFINITY,
-         Sr = Lr.constraints || [];
-       for (let Rr = 0, Nr = 0; Nr < 4; ++Rr, ++Nr) {
-         st(Rr % 2 ? sr : Kr, Rr % 4 >= 2, Sr, tr), Cr = Xr(rr);
-         let Lr = GL(rr, Cr);
-         Lr < kr ? (Nr = 0, br = Object.assign({}, Cr), kr = Lr) : Lr === kr && (br = structuredClone(Cr))
-       }
-       Kt(rr, br)
- ... (126 more removed lines; see GitHub link above)
+       var oU, yU, TU;
+       let {
+         existing: FU,
+         onPublished: lU
+       } = UU;
+       const {
+         t: rU
+       } = (0, pU.J)(), {
+         userContext: aU,
+         isUserContextUpdating: OU
+       } = (0, nU.c)(), [JU, GU] = (0, qU.useState)(null), [YU, QU] = (0, qU.useState)(0), [AU, HU] = (0, qU.useState)(null !== (oU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== oU ? oU : ""), bU = (0, qU.useRef)(AU), xU = (0, qU.useRef)(""), NU = UU => {
+         bU.current = UU, HU(UU)
+       }, [zU, vU] = (0, qU.useState)(null !== (yU = null === FU || void 0 === FU ? void 0 : FU.description) && void 0 !== yU ? yU : ""), tU = (0, qU.useRef)(zU), gU = (0, qU.useRef)(""), LU = UU => {
+         tU.current = UU, vU(UU)
+       }, [IU, BU] = (0, qU.useState)(!1), {
+         loading: jU,
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1788-L1854` → after: `L162-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L162-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L162-L180) · [Before (L1788-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1788-L1854)

```diff
-           let pr = null != (tr = Kr[Lr.v]) ? tr : 0,
-             sr = Cr.edge(Lr);
-           return Math.max(rr, pr + (void 0 !== sr ? sr : 0))
-         }), 0) : 0
-       }), (function(rr) {
-         return Cr.predecessors(rr) || []
-       })), kr((function(Lr) {
-         let tr = Cr.outEdges(Lr),
-           pr = Number.POSITIVE_INFINITY;
-         tr && (pr = tr.reduce(((rr, Lr) => {
-           let tr = Kr[Lr.w],
-             pr = Cr.edge(Lr);
-           return Math.min(rr, (void 0 !== tr ? tr : 0) - (void 0 !== pr ? pr : 0))
-         }), Number.POSITIVE_INFINITY));
-         let sr = rr.node(Lr);
-         pr !== Number.POSITIVE_INFINITY && sr.borderType !== br && (Kr[Lr] = Math.max(void 0 !== Kr[Lr] ? Kr[Lr] : 0, pr))
- ... (51 more removed lines; see GitHub link above)
+           if ("" !== bU.current.trim() && bU.current !== xU.current || (xU.current = (0, RU.X)(UU.manifest.name.trim(), RU.B), NU(xU.current)), "" === tU.current.trim() || tU.current === gU.current) gU.current = (0, RU.X)((null !== (qU = UU.manifest.description) && void 0 !== qU  … [truncated]
+           QU((UU => UU + 1))
+         }
+       })), XU = !OU && !aU.isLoggedIn() && !DU.e.offlineMode, EU = AU.trim(), WU = EU.length < RU.E, cU = null !== JU && !1 !== (null === (TU = JU.validation) || void 0 === TU ? void 0 : TU.ok) && !jU && !WU && !XU && !OU;
+       return (0, KU.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, KU.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: FU ? rU("shaderPackListing:uploadIntro", {
+             minutes: String(RU.I / 6e4)
+           }) : rU("shaderPackListing:publishIntro")
+         }), (0, KU.jsx)(sU, {}), XU && (0, KU.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: rU("shaderPackListing:publishNeedsLogin")
+         }), (0, KU.jsx)(hU.b, {
+           busy: jU,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1856-L1866` → after: `L182-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L182-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L182-L260) · [Before (L1856-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1856-L1866)

```diff
-           return Lr.length && Lr.reduce((function(Lr, tr) {
-             let sr = -1,
-               Kr = -1,
-               Cr = 0;
-             return tr.forEach(((br, kr) => {
-               if ("border" === rr.node(br).dummy) {
-                 let Lr = rr.predecessors(br);
-                 if (Lr && Lr.length) {
-                   let br = Lr[0];
-                   if (void 0 === br) return;
-                   Kr = rr.node(br).order, pr(tr, Cr, kr, sr, Kr), Cr = kr, sr = Kr
+         }), JU && (0, KU.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, KU.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: JU.pack.manifest.name
+           }), (0, KU.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [rU("shaderPackListing:sizeValue", {
+               kilobytes: String((0, wU.M)(JU.sourceBytes))
+             }), " \xb7", " ", rU("shaderPackListing:filesValue", {
+               files: String(JU.pack.files.length)
+             })]
+           }), (0, KU.jsx)(eU, {
+             picked: JU
+           })]
+         }), !FU && (0, KU.jsxs)(KU.Fragment, {
+ ... (63 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1869-L2553` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L263-L269) · [Before (L1869-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L1869-L2553)

```diff
-               pr(tr, Cr, tr.length, Kr, Lr.length)
-             })), tr
-           })), tr
-         }(rr, pr)),
-         Kr = {};
-       ["u", "d"].forEach((Cr => {
-         tr = "u" === Cr ? pr : Object.values(pr).reverse(), ["l", "r"].forEach((pr => {
-           "r" === pr && (tr = tr.map((rr => Object.values(rr).reverse())));
-           let br = function(rr, Lr, tr, pr, sr) {
-               let Kr = {},
-                 Cr = {},
-                 br = {};
-               return Lr.forEach((rr => {
-                 rr.forEach(((rr, Lr) => {
-                   Kr[rr] = rr, Cr[rr] = rr, br[rr] = Lr
-                 }))
- ... (669 more removed lines; see GitHub link above)
+             }()
+           },
+           children: [(0, KU.jsx)(kU.c, {
+             name: "upload"
+           }), " ", rU(FU ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
+         })]
+       })
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2557-L2561` → after: `L273-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L273-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L273-L312) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L2557-L2561)

```diff
-       let Lr = {};
-       return rr && Object.entries(rr).forEach((rr => {
-         let [tr, pr] = rr;
-         "string" == typeof tr && (tr = tr.toLowerCase()), Lr[tr] = pr
-       })), Lr
+       let {
+         picked: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, pU.J)(), {
+         validation: qU
+       } = oU;
+       return null === qU ? (0, KU.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: yU("shaderPackListing:publishUnchecked")
+       }) : qU.ok ? (0, KU.jsxs)(KU.Fragment, {
+         children: [(0, KU.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, KU.jsx)(kU.c, {
+             name: "circle-check"
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2563-L2581` → after: `L314-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L314-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/135.js#L314-L331) · [Before (L2563-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/135.js#L2563-L2581)

```diff
- 
-     function Ft(rr) {
-       let Lr = Xr(rr),
-         tr = new Or({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return rr.nodes().forEach((Lr => {
-         tr.setNode(Lr, {
-           label: Lr
-         }), tr.setParent(Lr, "layer" + rr.node(Lr).rank)
-       })), rr.edges().forEach((rr => tr.setEdge(rr.v, rr.w, {}, rr.name))), Lr.forEach(((rr, Lr) => {
-         let pr = "layer" + Lr;
-         tr.setNode(pr, {
-           rank: "same"
-         }), rr.reduce(((rr, Lr) => (tr.setEdge(rr, Lr, {
- ... (3 more removed lines; see GitHub link above)
+     const lU = "\0";
+ 
+     function sU() {
+       const {
+         t: UU
+       } = (0, pU.J)(), [oU, yU] = UU("shaderPackListing:bloxdhubHelp", {
+         site: lU
+       }).split(lU);
+       return (0, KU.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [oU, (0, KU.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: RU.g,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: RU.c
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (255 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L6` → after: `L5-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L5-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L5-L443) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4-L6)

```diff
-   38874: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr, pr) {
-       return !(tr && !rr.aimable) && (!Lr || rr.gun && "head" !== pr)
+   7663: function(UU, oU, yU) {
+     var qU;
+     ! function() {
+       var RU, DU = 1e9,
+         VU = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         kU = !0,
+         MU = "[DecimalError] ",
+         ZU = MU + "Invalid argument: ",
+         nU = MU + "Exponent out of range: ",
+         TU = Math.floor,
+ ... (423 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L10` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L455-L460) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L10)

```diff
-       return Math.max(.1 * rr, 1)
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++oU < yU;) {
+         var qU = UU[oU];
+         this.set(qU[0], qU[1])
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L13-L14` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L475-L481) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L13-L14)

```diff
-     function Kr(rr, Lr) {
-       return !rr && Lr
+     function MU(UU) {
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.clear(); ++oU < yU;) {
+         var qU = UU[oU];
+         this.set(qU[0], qU[1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L16-L20` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L483) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L16-L20)

```diff
-     tr.d(Lr, {
-       e: () => Kr,
-       h: () => sr,
-       l: () => pr
-     })
+     MU.prototype.clear = qU, MU.prototype.delete = RU, MU.prototype.get = DU, MU.prototype.has = VU, MU.prototype.set = kU, UU.exports = MU
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L22-L46` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L485-L496) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L22-L46)

```diff
-   38878: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br,
-       f: () => Cr
-     });
-     let pr = null;
-     const sr = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       Kr = {
-         crosshairAccuracy: rr => {
-           const Lr = sr.crosshairAccuracy.at(-1);
-           Lr ? Lr.hook(rr) : pr = rr
-         },
- ... (9 more removed lines; see GitHub link above)
+   7262: (UU, oU, yU) => {
+     var qU = yU(6729)(yU(6594), "Promise");
+     UU.exports = qU
+   },
+   7271: (UU, oU, yU) => {
+     var qU = yU(6729)(yU(6594), "Set");
+     UU.exports = qU
+   },
+   7098: (UU, oU, yU) => {
+     var qU = yU(6704),
+       RU = yU(7100),
+       DU = yU(7104);
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L48-L55` → after: `L498-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L498-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L498-L541) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L48-L55)

```diff
-     function Cr(rr, Lr) {
-       const tr = {
-           hook: Lr
-         },
-         Cr = sr[rr];
-       if (Cr.push(tr), "crosshairAccuracy" === rr && null !== pr) {
-         const rr = pr;
-         pr = null, Kr.crosshairAccuracy(rr)
+     function VU(UU) {
+       var oU = -1,
+         yU = null == UU ? 0 : UU.length;
+       for (this.__data__ = new qU; ++oU < yU;) this.add(UU[oU])
+     }
+     VU.prototype.add = VU.prototype.push = RU, VU.prototype.has = DU, UU.exports = VU
+   },
+   7048: (UU, oU, yU) => {
+     var qU = yU(6784),
+       RU = yU(7057),
+       DU = yU(7063),
+       VU = yU(7070),
+       kU = yU(7073),
+       MU = yU(7077);
+ 
+     function ZU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L57-L58` → after: `L543-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L543-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L543-L557) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L57-L58)

```diff
-       return () => {
-         const rr = Cr.indexOf(tr); - 1 !== rr && Cr.splice(rr, 1)
+       return UU.apply(oU, yU)
+     }
+   },
+   7736: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length; ++yU < qU;)
+         if (!oU(UU[yU], yU, UU)) return !1;
+       return !0
+     }
+   },
+   7173: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length, RU = 0, DU = []; ++yU < qU;) {
+         var VU = UU[yU];
+         oU(VU, yU, UU) && (DU[RU++] = VU)
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L61-L62` → after: `L561-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L561-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L561-L591) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L61-L62)

```diff
- 
-     function br() {
+   },
+   7481: (UU, oU, yU) => {
+     var qU = yU(7485);
+     UU.exports = function(UU, oU) {
+       return !!(null == UU ? 0 : UU.length) && qU(UU, oU, 0) > -1
+     }
+   },
+   7512: UU => {
+     UU.exports = function(UU, oU, yU) {
+       for (var qU = -1, RU = null == UU ? 0 : UU.length; ++qU < RU;)
+         if (yU(oU, UU[qU])) return !0;
+       return !1
+     }
+   },
+   7187: (UU, oU, yU) => {
+     var qU = yU(7195),
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L66-L74` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L595-L598) · [Before (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L66-L74)

```diff
-   35886: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr,
-       f: () => sr
-     });
-     var pr = tr(26);
- 
-     function sr(rr, Lr) {
-       return rr && !Lr
+   6886: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length, RU = Array(qU); ++yU < qU;) RU[yU] = oU(UU[yU], yU, UU);
+       return RU
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L76-L78` → after: `L600-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L600-L604) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L76-L78)

```diff
- 
-     function Kr() {
-       return sr(pr.d.get("isTouchScreen"), pr.d.get("clientEscMenuOptions").touchActionButtons)
+   },
+   7014: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = oU.length, RU = UU.length; ++yU < qU;) UU[RU + yU] = oU[yU];
+       return UU
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L81-L673` → after: `L607-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L607-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L607-L2504) · [Before (L81-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L81-L673)

```diff
-   40049: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Nr,
-       f: () => Cr
-     });
-     var pr = tr(10671),
-       sr = tr(10657),
-       Kr = tr(388);
-     const Cr = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
- ... (577 more removed lines; see GitHub link above)
+   7109: UU => {
+     UU.exports = function(UU, oU) {
+       for (var yU = -1, qU = null == UU ? 0 : UU.length; ++yU < qU;)
+         if (oU(UU[yU], yU, UU)) return !0;
+       return !1
+     }
+   },
+   7569: UU => {
+     UU.exports = function(UU) {
+       return UU.split("")
+     }
+   },
+   6803: (UU, oU, yU) => {
+     var qU = yU(6812);
+     UU.exports = function(UU, oU) {
+       for (var yU = UU.length; yU--;)
+ ... (1882 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L675-L686` → after: `L2506-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2506-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2506-L2807) · [Before (L675-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L675-L686)

```diff
-       "Jungle Door|meta|rot3|open": {
-         positions: [{
-           block: "Jungle Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Jungle Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       xU = Object.prototype.toString;
+ 
+     function NU(UU) {
+       let {
+         areArrayBuffersEqual: oU,
+         areArraysEqual: yU,
+         areDataViewsEqual: qU,
+         areDatesEqual: RU,
+         areErrorsEqual: DU,
+         areFunctionsEqual: VU,
+         areMapsEqual: kU,
+         areNumbersEqual: MU,
+         areObjectsEqual: ZU,
+         arePrimitiveWrappersEqual: nU,
+         areRegExpsEqual: TU,
+         areSetsEqual: hU,
+ ... (286 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L688-L699` → after: `L2809-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2809-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2809-L2812) · [Before (L688-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L688-L699)

```diff
-       "Jungle Door|meta|rot4|closed": {
-         positions: [{
-           block: "Jungle Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Jungle Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       EU = function(UU, oU) {
+         return Object.keys(oU).reduce((function(yU, qU) {
+           return dU(dU({}, yU), {}, uU({}, qU, UU(qU, oU[qU])))
+         }), {})
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L701-L712` → after: `L2814-L2879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2814-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2814-L2879) · [Before (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L701-L712)

```diff
-       "Jungle Door|meta|rot4|open": {
-         positions: [{
-           block: "Jungle Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Jungle Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       WU = function(UU, oU, yU) {
+         return UU.map((function(UU) {
+           return "".concat((qU = UU, qU.replace(/([A-Z])/g, (function(UU) {
+             return "-".concat(UU.toLowerCase())
+           }))), " ").concat(oU, "ms ").concat(yU);
+           var qU
+         })).join(",")
+       };
+ 
+     function cU(UU, oU) {
+       return function(UU) {
+         if (Array.isArray(UU)) return UU
+       }(UU) || function(UU, oU) {
+         var yU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+         if (null != yU) {
+           var qU, RU, DU, VU, kU = [],
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L714-L725` → after: `L2881-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2881-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2881-L2886) · [Before (L714-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L714-L725)

```diff
-       "Palm Door": {
-         positions: [{
-           block: "Palm Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       qo = function(UU, oU) {
+         return UU.map((function(UU, yU) {
+           return UU * Math.pow(oU, yU)
+         })).reduce((function(UU, oU) {
+           return UU + oU
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L727-L738` → after: `L2888-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2888-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2888-L2892) · [Before (L727-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L727-L738)

```diff
-       "Palm Door|meta|rot1|open": {
-         positions: [{
-           block: "Palm Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot1|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Ro = function(UU, oU) {
+         return function(yU) {
+           var qU = yo(UU, oU);
+           return qo(qU, yU)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L740-L751` → after: `L2894-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2894-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2894-L2945) · [Before (L740-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L740-L751)

```diff
-       "Palm Door|meta|rot2|closed": {
-         positions: [{
-           block: "Palm Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Do = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         var qU = oU[0],
+           RU = oU[1],
+           DU = oU[2],
+           VU = oU[3];
+         if (1 === oU.length) switch (oU[0]) {
+           case "linear":
+             qU = 0, RU = 0, DU = 1, VU = 1;
+             break;
+           case "ease":
+             qU = .25, RU = .1, DU = .25, VU = 1;
+             break;
+           case "ease-in":
+             qU = .42, RU = 0, DU = 1, VU = 1;
+             break;
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L753-L764` → after: `L2947-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2947-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L2947-L3086) · [Before (L753-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L753-L764)

```diff
-       "Palm Door|meta|rot2|open": {
-         positions: [{
-           block: "Palm Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Vo = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         var qU = oU[0];
+         if ("string" === typeof qU) switch (qU) {
+           case "ease":
+           case "ease-in-out":
+           case "ease-out":
+           case "ease-in":
+           case "linear":
+             return Do(qU);
+           case "spring":
+             return function() {
+               var UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+                 oU = UU.stiff,
+                 yU = void 0 === oU ? 100 : oU,
+                 qU = UU.damping,
+ ... (124 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L766-L777` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L3088-L3089) · [Before (L766-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L766-L777)

```diff
-       "Palm Door|meta|rot3|closed": {
-         positions: [{
-           block: "Palm Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Co = function(UU) {
+         return UU.from !== UU.to
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L779-L790` → after: `L3091-L5126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3091-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L3091-L5126) · [Before (L779-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L779-L790)

```diff
-       "Palm Door|meta|rot3|open": {
-         positions: [{
-           block: "Palm Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       wo = function UU(oU, yU, qU) {
+         var RU = EU((function(UU, yU) {
+           if (Co(yU)) {
+             var qU = ho(oU(yU.from, yU.to, yU.HC), 2),
+               RU = qU[0],
+               DU = qU[1];
+             return no(no({}, yU), {}, {
+               from: RU,
+               HC: DU
+             })
+           }
+           return yU
+         }), yU);
+         return qU < 1 ? EU((function(UU, oU) {
+           return Co(oU) ? no(no({}, oU), {}, {
+             HC: mo(oU.HC, RU[UU].HC, qU),
+ ... (2020 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L792-L803` → after: `L5128-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L5128-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L5128-L5417) · [Before (L792-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L792-L803)

```diff
-       "Palm Door|meta|rot4|closed": {
-         positions: [{
-           block: "Palm Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       orientation: "bottom",
+       ticks: [],
+       stroke: "#666",
+       tickLine: !0,
+       axisLine: !0,
+       NT: !0,
+       mirror: !1,
+       minTickGap: 5,
+       tickSize: 6,
+       tickMargin: 2,
+       interval: "preserveEnd"
+     })
+   },
+   7871: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => AU
+ ... (274 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L805-L816` → after: `L5419-L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L5419-L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L5419-L5432) · [Before (L805-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L805-L816)

```diff
-       "Palm Door|meta|rot4|open": {
-         positions: [{
-           block: "Palm Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Palm Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       YU = function(UU, oU) {
+         var yU = UU.yAxis,
+           qU = UU.width,
+           RU = UU.height,
+           DU = UU.offset;
+         return (0, ZU.z)((0, nU.b)(wU(wU(wU({}, TU.b.defaultProps), yU), {}, {
+           ticks: (0, ZU.R)(yU, !0),
+           viewBox: {
+             x: 0,
+             y: 0,
+             width: qU,
+             height: RU
+           }
+         })), DU.top, DU.top + DU.height, oU)
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L818-L820` → after: `L5434-L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L5434-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L5434-L6770) · [Before (L818-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L818-L820)

```diff
-       "Pear Door": {
-         positions: [{
-           block: "Pear Door",
+       QU = {
+         horizontal: !0,
+         vertical: !0,
+         horizontalPoints: [],
+         verticalPoints: [],
+         stroke: "#ccc",
+         fill: "none",
+         verticalFill: [],
+         horizontalFill: []
+       };
+ 
+     function AU(UU) {
+       var oU, yU, RU, MU, ZU, nU, TU = (0, hU.j)(),
+         PU = (0, hU.g)(),
+         pU = (0, hU.n)(),
+         CU = wU(wU({}, UU), {}, {
+ ... (1321 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L823-L829` → after: `L6773-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6773-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L6773-L6820) · [Before (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L823-L829)

```diff
-           z: 0
-         }, {
-           block: "_Pear Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+           width: yU,
+           height: MU
+         },
+         ticksGenerator: function(UU) {
+           return (0, kU.R)(UU, !0)
+         }
+       }))
+     }
+     var KU = function(UU) {
+       function oU() {
+         return function(UU, oU) {
+           if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+         }(this, oU), nU(this, oU, arguments)
+       }
+       return function(UU, oU) {
+         if ("function" !== typeof oU && null !== oU) throw new TypeError("Super expression must either be null or a function");
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L831-L842` → after: `L6822-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6822-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L6822-L6934) · [Before (L831-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L831-L842)

```diff
-       "Pear Door|meta|rot1|open": {
-         positions: [{
-           block: "Pear Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pear Door Top|meta|rot1|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1,
+       allowDuplicatedCategory: !0
+     })
+   },
+   7866: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => KU
+     });
+     var qU = yU(68),
+       RU = yU(6577),
+       DU = yU(7820),
+       VU = yU(7848),
+       kU = yU(7606);
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L844-L855` → after: `L6936-L6976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6936-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L6936-L6976) · [Before (L844-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L844-L855)

```diff
-       "Pear Door|meta|rot2|closed": {
-         positions: [{
-           block: "Pear Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pear Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       KU = function(UU) {
+         function oU() {
+           return function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, oU), nU(this, oU, arguments)
+         }
+         return function(UU, oU) {
+           if ("function" !== typeof oU && null !== oU) throw new TypeError("Super expression must either be null or a function");
+           UU.prototype = Object.create(oU && oU.prototype, {
+             constructor: {
+               value: UU,
+               writable: !0,
+               configurable: !0
+             }
+           }), Object.defineProperty(UU, "prototype", {
+             writable: !1
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L857-L868` → after: `L6978-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6978-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L6978-L8052) · [Before (L857-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L857-L868)

```diff
-       "Pear Door|meta|rot2|open": {
-         positions: [{
-           block: "Pear Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pear Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       allowDataOverflow: !1,
+       scale: "auto",
+       reversed: !1
+     })
+   },
+   7857: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => mU
+     });
+     var qU = yU(6739),
+       RU = yU.n(qU),
+       DU = yU(6658),
+       VU = yU(7604),
+       kU = yU(7456),
+       MU = yU(7713);
+ 
+ ... (1059 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L870-L875` → after: `L8054-L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8054-L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8054-L8114) · [Before (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L870-L875)

```diff
-       "Pear Door|meta|rot3|closed": {
-         positions: [{
-           block: "Pear Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
+       XU = function(UU) {
+         function oU(UU) {
+           var yU;
+           return function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, oU), SU(yU = LU(this, oU, [UU]), "handleDrag", (function(UU) {
+             yU.leaveTimer && (clearTimeout(yU.leaveTimer), yU.leaveTimer = null), yU.state.isTravellerMoving ? yU.handleTravellerMove(UU) : yU.state.isSlideMoving && yU.handleSlideDrag(UU)
+           })), SU(yU, "handleTouchMove", (function(UU) {
+             null != UU.changedTouches && UU.changedTouches.length > 0 && yU.handleDrag(UU.changedTouches[0])
+           })), SU(yU, "handleDragEnd", (function() {
+             yU.setState({
+               isTravellerMoving: !1,
+               isSlideMoving: !1
+             }, (function() {
+               var UU = yU.props,
+                 oU = UU.endIndex,
+ ... (45 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L877-L888` → after: `L8116-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8116-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8116-L8132) · [Before (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L877-L888)

```diff
-           block: "_Pear Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Pear Door|meta|rot3|open": {
-         positions: [{
-           block: "Pear Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getIndex",
+           value: function(UU) {
+             var yU = UU.startX,
+               qU = UU.endX,
+               RU = this.state.scaleValues,
+               DU = this.props,
+               VU = DU.gap,
+               kU = DU.data.length - 1,
+               MU = Math.min(yU, qU),
+               ZU = Math.max(yU, qU),
+               nU = oU.getIndexInRange(RU, MU),
+               TU = oU.getIndexInRange(RU, ZU);
+             return {
+               startIndex: nU - nU % VU,
+               endIndex: TU === kU ? kU : TU - TU % VU
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L890-L901` → after: `L8134-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8134-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8134-L8142) · [Before (L890-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L890-L901)

```diff
-           block: "_Pear Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Pear Door|meta|rot4|closed": {
-         positions: [{
-           block: "Pear Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getTextOfTick",
+           value: function(UU) {
+             var oU = this.props,
+               yU = oU.data,
+               qU = oU.tickFormatter,
+               RU = oU.dataKey,
+               DU = (0, GU.$)(yU[UU], RU, UU);
+             return kU()(qU) ? qU(DU, UU) : DU
+           }
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L903-L914` → after: `L8144-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8144-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8144-L8147) · [Before (L903-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L903-L914)

```diff
-           block: "_Pear Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Pear Door|meta|rot4|open": {
-         positions: [{
-           block: "Pear Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "attachDragEndListener",
+           value: function() {
+             window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L916-L927` → after: `L8149-L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8149-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8149-L8152) · [Before (L916-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L916-L927)

```diff
-           block: "_Pear Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door": {
-         positions: [{
-           block: "Cherry Door",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "detachDragEndListener",
+           value: function() {
+             window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
+           }
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L929-L940` → after: `L8154-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8154-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8154-L8178) · [Before (L929-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L929-L940)

```diff
-           block: "_Cherry Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot1|open": {
-         positions: [{
-           block: "Cherry Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleSlideDrag",
+           value: function(UU) {
+             var oU = this.state,
+               yU = oU.slideMoveStartX,
+               qU = oU.startX,
+               RU = oU.endX,
+               DU = this.props,
+               VU = DU.x,
+               kU = DU.width,
+               MU = DU.travellerWidth,
+               ZU = DU.startIndex,
+               nU = DU.endIndex,
+               TU = DU.onChange,
+               hU = UU.pageX - yU;
+             hU > 0 ? hU = Math.min(hU, VU + kU - MU - RU, VU + kU - MU - qU) : hU < 0 && (hU = Math.max(hU, VU - qU, VU - RU));
+             var PU = this.getIndex({
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L942-L953` → after: `L8180-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8180-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8180-L8189) · [Before (L942-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L942-L953)

```diff
-           block: "_Cherry Door Top|meta|rot1|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot2|closed": {
-         positions: [{
-           block: "Cherry Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerDragStart",
+           value: function(UU, oU) {
+             var yU = uU(oU) ? oU.changedTouches[0] : oU;
+             this.setState({
+               isSlideMoving: !1,
+               isTravellerMoving: !0,
+               movingTravellerId: UU,
+               brushMoveStartX: yU.pageX
+             }), this.attachDragEndListener()
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L955-L966` → after: `L8191-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8191-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8191-L8221) · [Before (L955-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L955-L966)

```diff
-           block: "_Cherry Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot2|open": {
-         positions: [{
-           block: "Cherry Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMove",
+           value: function(UU) {
+             var oU = this.state,
+               yU = oU.brushMoveStartX,
+               qU = oU.movingTravellerId,
+               RU = oU.endX,
+               DU = oU.startX,
+               VU = this.state[qU],
+               kU = this.props,
+               MU = kU.x,
+               ZU = kU.width,
+               nU = kU.travellerWidth,
+               TU = kU.onChange,
+               hU = kU.gap,
+               PU = kU.data,
+               pU = {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L968-L979` → after: `L8223-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8223-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8223-L8244) · [Before (L968-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L968-L979)

```diff
-           block: "_Cherry Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot3|closed": {
-         positions: [{
-           block: "Cherry Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "handleTravellerMoveKeyboard",
+           value: function(UU, oU) {
+             var yU = this,
+               qU = this.state,
+               RU = qU.scaleValues,
+               DU = qU.startX,
+               VU = qU.endX,
+               kU = this.state[oU],
+               MU = RU.indexOf(kU);
+             if (-1 !== MU) {
+               var ZU = MU + UU;
+               if (!(-1 === ZU || ZU >= RU.length)) {
+                 var nU = RU[ZU];
+                 "startX" === oU && nU >= VU || "endX" === oU && nU <= DU || this.setState(SU({}, oU, nU), (function() {
+                   yU.props.onChange(yU.getIndex({
+                     startX: yU.state.startX,
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L981-L992` → after: `L8246-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8246-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8246-L8263) · [Before (L981-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L981-L992)

```diff
-           block: "_Cherry Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot3|open": {
-         positions: [{
-           block: "Cherry Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderBackground",
+           value: function() {
+             var UU = this.props,
+               oU = UU.x,
+               yU = UU.y,
+               RU = UU.width,
+               DU = UU.height,
+               VU = UU.fill,
+               kU = UU.stroke;
+             return qU.createElement("rect", {
+               stroke: kU,
+               fill: VU,
+               x: oU,
+               y: yU,
+               width: RU,
+               height: DU
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L994-L1005` → after: `L8265-L8285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8265-L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8265-L8285) · [Before (L994-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L994-L1005)

```diff
-           block: "_Cherry Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot4|closed": {
-         positions: [{
-           block: "Cherry Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderPanorama",
+           value: function() {
+             var UU = this.props,
+               oU = UU.x,
+               yU = UU.y,
+               RU = UU.width,
+               DU = UU.height,
+               VU = UU.data,
+               kU = UU.children,
+               MU = UU.padding,
+               ZU = qU.Children.only(kU);
+             return ZU ? qU.cloneElement(ZU, {
+               x: oU,
+               y: yU,
+               width: RU,
+               height: DU,
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1007-L1018` → after: `L8287-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8287-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8287-L8334) · [Before (L1007-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1007-L1018)

```diff
-           block: "_Cherry Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Cherry Door|meta|rot4|open": {
-         positions: [{
-           block: "Cherry Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTravellerLayer",
+           value: function(UU, yU) {
+             var RU, DU, VU = this,
+               kU = this.props,
+               MU = kU.y,
+               ZU = kU.travellerWidth,
+               nU = kU.height,
+               TU = kU.traveller,
+               hU = kU.ariaLabel,
+               PU = kU.data,
+               pU = kU.startIndex,
+               mU = kU.endIndex,
+               CU = Math.max(UU, this.props.x),
+               wU = tU(tU({}, (0, aU.c)(this.props, !1)), {}, {
+                 x: CU,
+                 y: MU,
+ ... (32 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1020-L1031` → after: `L8336-L8362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8336-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8336-L8362) · [Before (L1020-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1020-L1031)

```diff
-           block: "_Cherry Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Spectral Door": {
-         positions: [{
-           block: "Spectral Door",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderSlide",
+           value: function(UU, oU) {
+             var yU = this.props,
+               RU = yU.y,
+               DU = yU.height,
+               VU = yU.stroke,
+               kU = yU.travellerWidth,
+               MU = Math.min(UU, oU) + kU,
+               ZU = Math.max(Math.abs(oU - UU) - kU, 0);
+             return qU.createElement("rect", {
+               className: "recharts-brush-slide",
+               onMouseEnter: this.handleEnterSlideOrTraveller,
+               onMouseLeave: this.handleLeaveSlideOrTraveller,
+               onMouseDown: this.handleSlideDragStart,
+               onTouchStart: this.handleSlideDragStart,
+               style: {
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1033-L1044` → after: `L8364-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8364-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8364-L8393) · [Before (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1033-L1044)

```diff
-           block: "_Spectral Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Spectral Door|meta|rot1|open": {
-         positions: [{
-           block: "Spectral Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderText",
+           value: function() {
+             var UU = this.props,
+               oU = UU.startIndex,
+               yU = UU.endIndex,
+               RU = UU.y,
+               DU = UU.height,
+               VU = UU.travellerWidth,
+               kU = UU.stroke,
+               MU = this.state,
+               ZU = MU.startX,
+               nU = MU.endX,
+               TU = {
+                 pointerEvents: "none",
+                 fill: kU
+               };
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1046-L1057` → after: `L8395-L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8395-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8395-L8464) · [Before (L1046-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1046-L1057)

```diff
-           block: "_Spectral Door Top|meta|rot1|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Spectral Door|meta|rot2|closed": {
-         positions: [{
-           block: "Spectral Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "render",
+           value: function() {
+             var UU = this.props,
+               oU = UU.data,
+               yU = UU.className,
+               RU = UU.children,
+               DU = UU.x,
+               VU = UU.y,
+               kU = UU.width,
+               MU = UU.height,
+               ZU = UU.alwaysShowText,
+               nU = this.state,
+               TU = nU.startX,
+               hU = nU.endX,
+               PU = nU.isTextActive,
+               pU = nU.isSlideMoving,
+ ... (54 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1059-L1070` → after: `L8466-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8466-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8466-L8469) · [Before (L1059-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1059-L1070)

```diff
-           block: "_Spectral Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Spectral Door|meta|rot2|open": {
-         positions: [{
-           block: "Spectral Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "renderTraveller",
+           value: function(UU, yU) {
+             return qU.isValidElement(UU) ? qU.cloneElement(UU, yU) : kU()(UU) ? UU(yU) : oU.renderDefaultTraveller(yU)
+           }
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1072-L1083` → after: `L8471-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8471-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8471-L8537) · [Before (L1072-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1072-L1083)

```diff
-           block: "_Spectral Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Spectral Door|meta|rot3|closed": {
-         positions: [{
-           block: "Spectral Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "getDerivedStateFromProps",
+           value: function(UU, oU) {
+             var yU = UU.data,
+               qU = UU.width,
+               RU = UU.x,
+               DU = UU.travellerWidth,
+               VU = UU.updateId,
+               kU = UU.startIndex,
+               MU = UU.endIndex;
+             if (yU !== oU.prevData || VU !== oU.prevUpdateId) return tU({
+               prevData: yU,
+               prevTravellerWidth: DU,
+               prevUpdateId: VU,
+               prevX: RU,
+               prevWidth: qU
+             }, yU && yU.length ? function(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1085-L1089` → after: `L8539-L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8539-L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8539-L8562) · [Before (L1085-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1085-L1089)

```diff
-           block: "_Spectral Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+           key: "getIndexInRange",
+           value: function(UU, oU) {
+             for (var yU = 0, qU = UU.length - 1; qU - yU > 1;) {
+               var RU = Math.floor((yU + qU) / 2);
+               UU[RU] > oU ? qU = RU : yU = RU
+             }
+             return oU >= UU[qU] ? qU : yU
+           }
+         }], RU && gU(yU.prototype, RU), DU && gU(yU, DU), Object.defineProperty(yU, "prototype", {
+           writable: !1
+         }), yU;
+         var yU, RU, DU
+       }(qU.PureComponent);
+     SU(XU, "displayName", "Brush"), SU(XU, "defaultProps", {
+       height: 40,
+       travellerWidth: 5,
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1091-L1102` → after: `L8564-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L8564-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L8564-L9568) · [Before (L1091-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1091-L1102)

```diff
-       "Spectral Door|meta|rot3|open": {
-         positions: [{
-           block: "Spectral Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Spectral Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       leaveTimeOut: 1e3,
+       alwaysShowText: !1
+     });
+     var EU = yU(7604),
+       WU = yU(7677),
+       cU = yU(7693),
+       iU = yU(7707),
+       fU = yU(7713),
+       Uo = yU(6897);
+ 
+     function oo() {
+       return oo = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+           for (var qU in yU) Object.prototype.hasOwnProperty.call(yU, qU) && (UU[qU] = yU[qU])
+         }
+ ... (989 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1104-L1115` → after: `L9570-L9572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9570-L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9570-L9572) · [Before (L1104-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1104-L1115)

```diff
-       "Spectral Door|meta|rot4|closed": {
-         positions: [{
-           block: "Spectral Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Spectral Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Yy = {
+         width: "100%",
+         height: "100%"
```

#### 48. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1117-L1128` → after: `L9574-L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9574-L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9574-L9607) · [Before (L1117-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1117-L1128)

```diff
-       "Spectral Door|meta|rot4|open": {
-         positions: [{
-           block: "Spectral Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Spectral Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Qy = {
+         x: 0,
+         y: 0
+       };
+ 
+     function Ay(UU) {
+       return UU
+     }
+     var Hy = function(UU, oU) {
+       var yU = oU.graphicalItems,
+         qU = oU.dataStartIndex,
+         RU = oU.dataEndIndex,
+         DU = (null !== yU && void 0 !== yU ? yU : []).reduce((function(UU, oU) {
+           var yU = oU.props.data;
+           return yU && yU.length ? [].concat(ey(UU), ey(yU)) : UU
+         }), []);
+ ... (18 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1130-L1141` → after: `L9609-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9609-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9609-L9661) · [Before (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1130-L1141)

```diff
-       "Mango Door": {
-         positions: [{
-           block: "Mango Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Ny = function(UU, oU, yU, qU) {
+         var RU = qU || {
+             x: UU.chartX,
+             y: UU.chartY
+           },
+           DU = function(UU, oU) {
+             return "horizontal" === oU ? UU.x : "vertical" === oU ? UU.y : "centric" === oU ? UU.angle : UU.radius
+           }(RU, yU),
+           VU = UU.orderedTooltipTicks,
+           kU = UU.tooltipAxis,
+           MU = UU.tooltipTicks,
+           ZU = (0, GU.i)(DU, VU, MU, kU);
+         if (ZU >= 0 && MU) {
+           var nU = MU[ZU] && MU[ZU].value,
+             TU = xy(UU, oU, ZU, nU),
+             hU = function(UU, oU, yU, qU) {
+ ... (37 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1143-L1154` → after: `L9663-L9747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9663-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9663-L9747) · [Before (L1143-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1143-L1154)

```diff
-       "Mango Door|meta|rot1|open": {
-         positions: [{
-           block: "Mango Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot1|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       zy = function(UU, oU) {
+         var yU = oU.axes,
+           qU = oU.graphicalItems,
+           RU = oU.axisType,
+           VU = oU.axisIdKey,
+           kU = oU.stackGroups,
+           MU = oU.dataStartIndex,
+           nU = oU.dataEndIndex,
+           TU = UU.layout,
+           hU = UU.children,
+           PU = UU.stackOffset,
+           pU = (0, GU.bb)(TU, RU);
+         return yU.reduce((function(oU, yU) {
+           var mU, CU = void 0 !== yU.type.defaultProps ? ay(ay({}, yU.type.defaultProps), yU.props) : yU.props,
+             wU = CU.type,
+             KU = CU.dataKey,
+ ... (69 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1156-L1167` → after: `L9749-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9749-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9749-L9813) · [Before (L1156-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1156-L1167)

```diff
-       "Mango Door|meta|rot2|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       vy = function(UU, oU) {
+         var yU = oU.axisType,
+           qU = void 0 === yU ? "xAxis" : yU,
+           RU = oU.AxisComp,
+           DU = oU.graphicalItems,
+           VU = oU.stackGroups,
+           kU = oU.dataStartIndex,
+           MU = oU.dataEndIndex,
+           nU = UU.children,
+           hU = "".concat(qU, "Id"),
+           PU = (0, aU.f)(nU, RU),
+           pU = {};
+         return PU && PU.length ? pU = zy(UU, {
+           axes: PU,
+           graphicalItems: DU,
+           axisType: qU,
+ ... (49 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1169-L1180` → after: `L9815-L9828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9815-L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9815-L9828) · [Before (L1169-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1169-L1180)

```diff
-       "Mango Door|meta|rot2|open": {
-         positions: [{
-           block: "Mango Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       ty = function(UU) {
+         var oU = UU.children,
+           yU = UU.defaultShowTooltip,
+           qU = (0, aU.h)(oU, XU),
+           RU = 0,
+           DU = 0;
+         return UU.data && 0 !== UU.data.length && (DU = UU.data.length - 1), qU && qU.props && (qU.props.startIndex >= 0 && (RU = qU.props.startIndex), qU.props.endIndex >= 0 && (DU = qU.props.endIndex)), {
+           chartX: 0,
+           chartY: 0,
+           dataStartIndex: RU,
+           dataEndIndex: DU,
+           activeTooltipIndex: -1,
+           isTooltipActive: Boolean(yU)
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1182-L1193` → after: `L9830-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9830-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9830-L9843) · [Before (L1182-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1182-L1193)

```diff
-       "Mango Door|meta|rot3|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       gy = function(UU) {
+         return "horizontal" === UU ? {
+           numericAxisName: "yAxis",
+           cateAxisName: "xAxis"
+         } : "vertical" === UU ? {
+           numericAxisName: "xAxis",
+           cateAxisName: "yAxis"
+         } : "centric" === UU ? {
+           numericAxisName: "radiusAxis",
+           cateAxisName: "angleAxis"
+         } : {
+           numericAxisName: "angleAxis",
+           cateAxisName: "radiusAxis"
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1195-L1206` → after: `L9845-L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9845-L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9845-L9846) · [Before (L1195-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1195-L1206)

```diff
-       "Mango Door|meta|rot3|open": {
-         positions: [{
-           block: "Mango Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Ly = function(UU, oU) {
+         return "xAxis" === oU ? UU[oU].width : "yAxis" === oU ? UU[oU].height : void 0
```

#### 55. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1208-L1219` → after: `L9848-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9848-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L9848-L11140) · [Before (L1208-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1208-L1219)

```diff
-       "Mango Door|meta|rot4|closed": {
-         positions: [{
-           block: "Mango Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       Iy = function(UU) {
+         var oU = UU.chartName,
+           yU = UU.GraphicalChild,
+           RU = UU.defaultTooltipEventType,
+           VU = void 0 === RU ? "axis" : RU,
+           MU = UU.validateTooltipEventTypes,
+           ZU = void 0 === MU ? ["axis"] : MU,
+           nU = UU.axisComponents,
+           hU = UU.legendContent,
+           pU = UU.formatAxisMap,
+           OU = UU.defaultProps,
+           JU = function(UU, oU) {
+             var yU = oU.graphicalItems,
+               qU = oU.stackGroups,
+               RU = oU.offset,
+               VU = oU.updateId,
+ ... (1277 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1221-L1232` → after: `L11142-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11142-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L11142-L11173) · [Before (L1221-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1221-L1232)

```diff
-       "Mango Door|meta|rot4|open": {
-         positions: [{
-           block: "Mango Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Mango Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       OU = function(UU, oU, yU) {
+         var RU, VU, kU = UU.position,
+           MU = UU.viewBox,
+           ZU = UU.offset,
+           TU = UU.className,
+           hU = MU,
+           mU = hU.cx,
+           CU = hU.cy,
+           wU = hU.innerRadius,
+           KU = hU.outerRadius,
+           FU = hU.startAngle,
+           eU = hU.endAngle,
+           lU = hU.clockWise,
+           sU = (wU + KU) / 2,
+           aU = function(UU, oU) {
+             return (0, PU.z)(oU - UU) * Math.min(Math.abs(oU - UU), 360)
+ ... (16 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1234-L1245` → after: `L11175-L11220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11175-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L11175-L11220) · [Before (L1234-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1234-L1245)

```diff
-       "White Bed": {
-         positions: [{
-           block: "White Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       JU = function(UU) {
+         var oU = UU.viewBox,
+           yU = UU.offset,
+           qU = UU.position,
+           RU = oU,
+           DU = RU.cx,
+           VU = RU.cy,
+           kU = RU.innerRadius,
+           MU = RU.outerRadius,
+           ZU = (RU.startAngle + RU.endAngle) / 2;
+         if ("outside" === qU) {
+           var nU = (0, pU.g)(DU, VU, MU + yU, ZU),
+             TU = nU.x;
+           return {
+             x: TU,
+             y: nU.y,
+ ... (30 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1247-L1258` → after: `L11222-L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11222-L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L11222-L11336) · [Before (L1247-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1247-L1258)

```diff
-       "White Bed|meta|rot2": {
-         positions: [{
-           block: "White Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       GU = function(UU) {
+         var oU = UU.viewBox,
+           yU = UU.parentViewBox,
+           qU = UU.offset,
+           RU = UU.position,
+           DU = oU,
+           VU = DU.x,
+           kU = DU.y,
+           MU = DU.width,
+           nU = DU.height,
+           TU = nU >= 0 ? 1 : -1,
+           hU = TU * qU,
+           pU = TU > 0 ? "end" : "start",
+           mU = TU > 0 ? "start" : "end",
+           CU = MU >= 0 ? 1 : -1,
+           wU = CU * qU,
+ ... (99 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1260-L1265` → after: `L11338-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11338-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L11338-L11816) · [Before (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1260-L1265)

```diff
-       "White Bed|meta|rot3": {
-         positions: [{
-           block: "White Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       YU = function(UU) {
+         return "cx" in UU && (0, PU.x)(UU.cx)
+       };
+ 
+     function QU(UU) {
+       var oU, yU = UU.offset,
+         RU = lU({
+           offset: void 0 === yU ? 5 : yU
+         }, FU(UU, CU)),
+         VU = RU.viewBox,
+         MU = RU.position,
+         ZU = RU.value,
+         PU = RU.children,
+         pU = RU.content,
+         mU = RU.className,
+         wU = void 0 === mU ? "" : mU,
+ ... (463 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1267-L1271` → after: `L11818-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L11818-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L11818-L12461) · [Before (L1267-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1267-L1271)

```diff
-           block: "_White Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+           key: "renderItems",
+           value: function() {
+             var UU = this,
+               oU = this.props,
+               yU = oU.payload,
+               RU = oU.iconSize,
+               ZU = oU.layout,
+               TU = oU.formatter,
+               PU = oU.inactiveColor,
+               pU = {
+                 x: 0,
+                 y: 0,
+                 width: lU,
+                 height: lU
+               },
+               mU = {
+ ... (628 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1273-L1284` → after: `L12463-L12658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R12463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L12463-L12658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L12463-L12658) · [Before (L1273-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1273-L1284)

```diff
-       "White Bed|meta|rot4": {
-         positions: [{
-           block: "White Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lU = Object.keys(eU),
+       sU = "NaN";
+     var rU = function() {
+       function UU(oU, yU) {
+         ! function(UU, oU) {
+           if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+         }(this, UU), this.num = oU, this.unit = yU, this.num = oU, this.unit = yU, Number.isNaN(oU) && (this.unit = ""), "" === yU || KU.test(yU) || (this.num = NaN, this.unit = ""), lU.includes(yU) && (this.num = function(UU, oU) {
+           return UU * eU[oU]
+         }(oU, yU), this.unit = "px")
+       }
+       return oU = UU, qU = [{
+         key: "parse",
+         value: function(oU) {
+           var yU, qU = hU(null !== (yU = FU.exec(oU)) && void 0 !== yU ? yU : [], 3),
+             RU = qU[1],
+             DU = qU[2];
+ ... (180 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1286-L1296` → after: `L12660-L12662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L12660-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L12660-L12662) · [Before (L1286-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1286-L1296)

```diff
-       "Orange Bed": {
-         positions: [{
-           block: "Orange Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
+       vU = function(UU) {
+         return [{
+           words: DU()(UU) ? [] : UU.toString().split(NU)
```

#### 63. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1299-L1310` → after: `L12665-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R12665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L12665-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L12665-L12737) · [Before (L1299-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1299-L1310)

```diff
-       "Orange Bed|meta|rot2": {
-         positions: [{
-           block: "Orange Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       tU = function(UU) {
+         var oU = UU.width,
+           yU = UU.scaleToFit,
+           qU = UU.children,
+           RU = UU.style,
+           DU = UU.breakAll,
+           VU = UU.maxLines;
+         if ((oU || yU) && !MU.b.isSsr) {
+           var ZU = zU({
+             breakAll: DU,
+             children: qU,
+             style: RU
+           });
+           return ZU ? function(UU, oU, yU, qU, RU) {
+             var DU = UU.maxLines,
+               VU = UU.children,
+ ... (57 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1312-L1317` → after: `L12739-L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L12739-L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L12739-L13226) · [Before (L1312-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1312-L1317)

```diff
-       "Orange Bed|meta|rot3": {
-         positions: [{
-           block: "Orange Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       gU = "#808080",
+       LU = function(UU) {
+         var oU = UU.x,
+           yU = void 0 === oU ? 0 : oU,
+           RU = UU.y,
+           DU = void 0 === RU ? 0 : RU,
+           MU = UU.lineHeight,
+           nU = void 0 === MU ? "1em" : MU,
+           TU = UU.capHeight,
+           hU = void 0 === TU ? "0.71em" : TU,
+           PU = UU.scaleToFit,
+           pU = void 0 !== PU && PU,
+           mU = UU.textAnchor,
+           CU = void 0 === mU ? "start" : mU,
+           wU = UU.verticalAnchor,
+           KU = void 0 === wU ? "end" : wU,
+ ... (472 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1319-L1330` → after: `L13228-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13228-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13228-L13231) · [Before (L1319-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1319-L1330)

```diff
-           block: "_Orange Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Orange Bed|meta|rot4": {
-         positions: [{
-           block: "Orange Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidMount",
+           value: function() {
+             document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
+           }
```

#### 66. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1332-L1343` → after: `L13233-L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13233-L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13233-L13236) · [Before (L1332-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1332-L1343)

```diff
-           block: "_Orange Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Magenta Bed": {
-         positions: [{
-           block: "Magenta Bed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentWillUnmount",
+           value: function() {
+             document.removeEventListener("keydown", this.handleKeyDown)
+           }
```

#### 67. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1345-L1356` → after: `L13238-L13242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13238-L13242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13238-L13242) · [Before (L1345-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1345-L1356)

```diff
-           block: "_Magenta Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Magenta Bed|meta|rot2": {
-         positions: [{
-           block: "Magenta Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "componentDidUpdate",
+           value: function() {
+             var UU, oU;
+             this.props.active && this.updateBBox(), this.state.dismissed && ((null === (UU = this.props.coordinate) || void 0 === UU ? void 0 : UU.x) === this.state.dismissedAtCoordinate.x && (null === (oU = this.props.coordinate) || void 0 === oU ? void 0 : oU.y) === this.state. … [truncated]
+           }
```

#### 68. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1358-L1362` → after: `L13244-L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13244-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13244-L13516) · [Before (L1358-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1358-L1362)

```diff
-           block: "_Magenta Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+           key: "render",
+           value: function() {
+             var UU = this,
+               oU = this.props,
+               yU = oU.active,
+               RU = oU.allowEscapeViewBox,
+               DU = oU.animationDuration,
+               VU = oU.animationEasing,
+               kU = oU.children,
+               MU = oU.coordinate,
+               ZU = oU.hasPayload,
+               nU = oU.isAnimationActive,
+               TU = oU.offset,
+               hU = oU.position,
+               PU = oU.reverseDirection,
+               pU = oU.useTranslate3d,
+ ... (257 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1364-L1375` → after: `L13518-L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13518-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13518-L13523) · [Before (L1364-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1364-L1375)

```diff
-       "Magenta Bed|meta|rot3": {
-         positions: [{
-           block: "Magenta Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       animationDuration: 400,
+       animationEasing: "ease",
+       contentStyle: {},
+       coordinate: {
+         x: 0,
+         y: 0
```

#### 70. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1377-L1388` → after: `L13525-L13534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13525-L13534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13525-L13534) · [Before (L1377-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1377-L1388)

```diff
-       "Magenta Bed|meta|rot4": {
-         positions: [{
-           block: "Magenta Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Magenta Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       cursor: !0,
+       cursorStyle: {},
+       filterNull: !0,
+       isAnimationActive: !vU.b.isSsr,
+       itemStyle: {},
+       labelStyle: {},
+       offset: 10,
+       reverseDirection: {
+         x: !1,
+         y: !1
```

#### 71. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1390-L1401` → after: `L13536-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13536-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13536-L13543) · [Before (L1390-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1390-L1401)

```diff
-       "Light Blue Bed": {
-         positions: [{
-           block: "Light Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       separator: " : ",
+       trigger: "hover",
+       useTranslate3d: !1,
+       viewBox: {
+         x: 0,
+         y: 0,
+         height: 0,
+         width: 0
```

#### 72. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1403-L1414` → after: `L13545-L13721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13545-L13721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13545-L13721) · [Before (L1403-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1403-L1414)

```diff
-       "Light Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       wrapperStyle: {}
+     })
+   },
+   7443: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => ZU
+     });
+     var qU = yU(68),
+       RU = yU(6577),
+       DU = yU(6904),
+       VU = ["children", "className"];
+ 
+     function kU() {
+       return kU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var oU = 1; oU < arguments.length; oU++) {
+           var yU = arguments[oU];
+ ... (161 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1416-L1427` → after: `L13723-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13723-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13723-L13730) · [Before (L1416-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1416-L1427)

```diff
-       "Light Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       eU = function() {
+         return (0, qU.useContext)(CU)
+       };
+     var lU = function(UU) {
+         var oU = (0, qU.useContext)(hU);
+         null == oU && (0, RU.b)(!1);
+         var yU = oU[UU];
+         return null == yU && (0, RU.b)(!1), yU
```

#### 74. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1429-L1440` → after: `L13732-L13734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13732-L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13732-L13734) · [Before (L1429-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1429-L1440)

```diff
-       "Light Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       sU = function() {
+         var UU = (0, qU.useContext)(hU);
+         return (0, TU.m)(UU)
```

#### 75. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1442-L1453` → after: `L13736-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13736-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13736-L13740) · [Before (L1442-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1442-L1453)

```diff
-       "Yellow Bed": {
-         positions: [{
-           block: "Yellow Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       rU = function() {
+         var UU = (0, qU.useContext)(PU);
+         return VU()(UU, (function(UU) {
+           return MU()(UU.domain, Number.isFinite)
+         })) || (0, TU.m)(UU)
```

#### 76. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1455-L1466` → after: `L13742-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13742-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13742-L13746) · [Before (L1455-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1455-L1466)

```diff
-       "Yellow Bed|meta|rot2": {
-         positions: [{
-           block: "Yellow Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       aU = function(UU) {
+         var oU = (0, qU.useContext)(PU);
+         null == oU && (0, RU.b)(!1);
+         var yU = oU[UU];
+         return null == yU && (0, RU.b)(!1), yU
```

#### 77. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1468-L1479` → after: `L13748-L13749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13748-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13748-L13749) · [Before (L1468-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1468-L1479)

```diff
-       "Yellow Bed|meta|rot3": {
-         positions: [{
-           block: "Yellow Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       OU = function() {
+         return (0, qU.useContext)(pU)
```

#### 78. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1481-L1492` → after: `L13751-L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13751-L13752) · [Before (L1481-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1481-L1492)

```diff
-       "Yellow Bed|meta|rot4": {
-         positions: [{
-           block: "Yellow Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       JU = function() {
+         return (0, qU.useContext)(mU)
```

#### 79. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1494-L1505` → after: `L13754-L13755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13754-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13754-L13755) · [Before (L1494-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1494-L1505)

```diff
-       "Lime Bed": {
-         positions: [{
-           block: "Lime Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       GU = function() {
+         return (0, qU.useContext)(KU)
```

#### 80. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1507-L1518` → after: `L13757-L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13757-L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13757-L13786) · [Before (L1507-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1507-L1518)

```diff
-       "Lime Bed|meta|rot2": {
-         positions: [{
-           block: "Lime Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       YU = function() {
+         return (0, qU.useContext)(wU)
+       }
+   },
+   7834: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => WU
+     });
+     var qU = yU(68);
+ 
+     function RU() {}
+ 
+     function DU(UU, oU, yU) {
+       UU._context.bezierCurveTo((2 * UU._x0 + UU._x1) / 3, (2 * UU._y0 + UU._y1) / 3, (UU._x0 + 2 * UU._x1) / 3, (UU._y0 + 2 * UU._y1) / 3, (UU._x0 + 4 * UU._x1 + oU) / 6, (UU._y0 + 4 * UU._y1 + yU) / 6)
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1520-L1531` → after: `L13788-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13788-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13788-L13789) · [Before (L1520-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1520-L1531)

```diff
-       "Lime Bed|meta|rot3": {
-         positions: [{
-           block: "Lime Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 82. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1533-L1544` → after: `L13791-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13791-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13791-L13792) · [Before (L1533-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1533-L1544)

```diff
-       "Lime Bed|meta|rot4": {
-         positions: [{
-           block: "Lime Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 83. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1546-L1557` → after: `L13794-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13794-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13794-L13800) · [Before (L1546-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1546-L1557)

```diff
-       "Pink Bed": {
-         positions: [{
-           block: "Pink Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 3:
+             DU(this, this._x1, this._y1);
+           case 2:
+             this._context.lineTo(this._x1, this._y1)
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 84. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1559-L1570` → after: `L13802-L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13802-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13802-L13821) · [Before (L1559-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1559-L1570)

```diff
-       "Pink Bed|meta|rot2": {
-         positions: [{
-           block: "Pink Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
+           default:
+             DU(this, UU, oU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = oU
+       }
+     }, kU.prototype = {
+ ... (4 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1572-L1583` → after: `L13823-L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13823-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13823-L13833) · [Before (L1572-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1572-L1583)

```diff
-       "Pink Bed|meta|rot3": {
-         positions: [{
-           block: "Pink Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 1:
+             this._context.moveTo(this._x2, this._y2), this._context.closePath();
+             break;
+           case 2:
+             this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
+             break;
+           case 3:
+             this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4)
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1585-L1596` → after: `L13835-L13853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13835-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13835-L13853) · [Before (L1585-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1585-L1596)

```diff
-       "Pink Bed|meta|rot4": {
-         positions: [{
-           block: "Pink Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._x2 = UU, this._y2 = oU;
+             break;
+           case 1:
+             this._point = 2, this._x3 = UU, this._y3 = oU;
+             break;
+           case 2:
+             this._point = 3, this._x4 = UU, this._y4 = oU, this._context.moveTo((this._x0 + 4 * this._x1 + UU) / 6, (this._y0 + 4 * this._y1 + oU) / 6);
+             break;
+           default:
+             DU(this, UU, oU)
+         }
+         this._x0 = this._x1, this._x1 = UU, this._y0 = this._y1, this._y1 = oU
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1598-L1609` → after: `L13855-L13856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13855-L13856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13855-L13856) · [Before (L1598-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1598-L1609)

```diff
-       "Gray Bed": {
-         positions: [{
-           block: "Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 88. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1611-L1622` → after: `L13858-L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13858-L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13858-L13859) · [Before (L1611-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1611-L1622)

```diff
-       "Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
```

#### 89. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1624-L1635` → after: `L13861-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13861-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13861-L13862) · [Before (L1624-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1624-L1635)

```diff
-       "Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 3 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 90. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1637-L1648` → after: `L13864-L13990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13864-L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13864-L13990) · [Before (L1637-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1637-L1648)

```diff
-       "Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1;
+             break;
+           case 1:
+             this._point = 2;
+             break;
+           case 2:
+             this._point = 3;
+             var yU = (this._x0 + 4 * this._x1 + UU) / 6,
+               qU = (this._y0 + 4 * this._y1 + oU) / 6;
+             this._line ? this._context.lineTo(yU, qU) : this._context.moveTo(yU, qU);
+             break;
+           case 3:
+             this._point = 4;
+ ... (111 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1650-L1661` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13992-L13993) · [Before (L1650-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1650-L1661)

```diff
-       "Light Gray Bed": {
-         positions: [{
-           block: "Light Gray Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         this._point && this._context.closePath()
```

#### 92. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1663-L1674` → after: `L13995-L14000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13995-L14000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L13995-L14000) · [Before (L1663-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1663-L1674)

```diff
-       "Light Gray Bed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         UU = +UU, oU = +oU, this._point ? this._context.lineTo(UU, oU) : (this._point = 1, this._context.moveTo(UU, oU))
+       }
+     }, TU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 93. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1676-L1687` → after: `L14002-L14003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14002-L14003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14002-L14003) · [Before (L1676-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1676-L1687)

```diff
-       "Light Gray Bed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 94. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1689-L1700` → after: `L14005-L14006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14005-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14005-L14006) · [Before (L1689-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1689-L1700)

```diff
-       "Light Gray Bed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._point = 0
```

#### 95. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1702-L1713` → after: `L14008-L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14008-L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14008-L14009) · [Before (L1702-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1702-L1713)

```diff
-       "Cyan Bed": {
-         positions: [{
-           block: "Cyan Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 96. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1715-L1726` → after: `L14011-L14024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14011-L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14011-L14024) · [Before (L1715-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1715-L1726)

```diff
-       "Cyan Bed|meta|rot2": {
-         positions: [{
-           block: "Cyan Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             this._context.lineTo(UU, oU)
+         }
+       }
+     }, wU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 97. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1728-L1739` → after: `L14026-L14027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14026-L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14026-L14027) · [Before (L1728-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1728-L1739)

```diff
-       "Cyan Bed|meta|rot3": {
-         positions: [{
-           block: "Cyan Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 98. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1741-L1752` → after: `L14029-L14030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14029-L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14029-L14030) · [Before (L1741-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1741-L1752)

```diff
-       "Cyan Bed|meta|rot4": {
-         positions: [{
-           block: "Cyan Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineStart: function() {
+         this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
```

#### 99. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1754-L1765` → after: `L14032-L14039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14032-L14039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14032-L14039) · [Before (L1754-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1754-L1765)

```diff
-       "Purple Bed": {
-         positions: [{
-           block: "Purple Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       lineEnd: function() {
+         switch (this._point) {
+           case 2:
+             this._context.lineTo(this._x1, this._y1);
+             break;
+           case 3:
+             CU(this, this._t0, mU(this, this._t0))
+         }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
```

#### 100. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1767-L1778` → after: `L14041-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14041-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14041-L14064) · [Before (L1767-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1767-L1778)

```diff
-       "Purple Bed|meta|rot2": {
-         positions: [{
-           block: "Purple Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       point: function(UU, oU) {
+         var yU = NaN;
+         if (oU = +oU, (UU = +UU) !== this._x1 || oU !== this._y1) {
+           switch (this._point) {
+             case 0:
+               this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+               break;
+             case 1:
+               this._point = 2;
+               break;
+             case 2:
+               this._point = 3, CU(this, mU(this, yU = pU(this, UU, oU)), yU);
+               break;
+             default:
+               CU(this, this._t0, yU = pU(this, UU, oU))
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1780-L1791` → after: `L14066-L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14066-L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14066-L14067) · [Before (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1780-L1791)

```diff
-       "Purple Bed|meta|rot3": {
-         positions: [{
-           block: "Purple Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       closePath: function() {
+         this._context.closePath()
```

#### 102. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1793-L1804` → after: `L14069-L14070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14069-L14070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14069-L14070) · [Before (L1793-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1793-L1804)

```diff
-       "Purple Bed|meta|rot4": {
-         positions: [{
-           block: "Purple Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineTo: function(UU, oU) {
+         this._context.lineTo(oU, UU)
```

#### 103. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1806-L1817` → after: `L14072-L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14072-L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14072-L14077) · [Before (L1806-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1806-L1817)

```diff
-       "Blue Bed": {
-         positions: [{
-           block: "Blue Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       bezierCurveTo: function(UU, oU, yU, qU, RU, DU) {
+         this._context.bezierCurveTo(oU, UU, qU, yU, DU, RU)
+       }
+     }, eU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 104. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1819-L1830` → after: `L14079-L14080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14079-L14080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14079-L14080) · [Before (L1819-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1819-L1830)

```diff
-       "Blue Bed|meta|rot2": {
-         positions: [{
-           block: "Blue Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 105. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1832-L1843` → after: `L14082-L14083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14082-L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14082-L14083) · [Before (L1832-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1832-L1843)

```diff
-       "Blue Bed|meta|rot3": {
-         positions: [{
-           block: "Blue Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x = [], this._y = []
```

#### 106. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1845-L1856` → after: `L14085-L14093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14085-L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14085-L14093) · [Before (L1845-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1845-L1856)

```diff
-       "Blue Bed|meta|rot4": {
-         positions: [{
-           block: "Blue Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         var UU = this._x,
+           oU = this._y,
+           yU = UU.length;
+         if (yU)
+           if (this._line ? this._context.lineTo(UU[0], oU[0]) : this._context.moveTo(UU[0], oU[0]), 2 === yU) this._context.lineTo(UU[1], oU[1]);
+           else
+             for (var qU = lU(UU), RU = lU(oU), DU = 0, VU = 1; VU < yU; ++DU, ++VU) this._context.bezierCurveTo(qU[0][DU], RU[0][DU], qU[1][DU], RU[1][DU], UU[VU], oU[VU]);
+         (this._line || 0 !== this._line && 1 === yU) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
```

#### 107. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1858-L1869` → after: `L14095-L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14095-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14095-L14100) · [Before (L1858-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1858-L1869)

```diff
-       "Brown Bed": {
-         positions: [{
-           block: "Brown Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, oU) {
+         this._x.push(+UU), this._y.push(+oU)
+       }
+     }, sU.prototype = {
+       areaStart: function() {
+         this._line = 0
```

#### 108. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1871-L1882` → after: `L14102-L14103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14102-L14103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14102-L14103) · [Before (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1871-L1882)

```diff
-       "Brown Bed|meta|rot2": {
-         positions: [{
-           block: "Brown Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       areaEnd: function() {
+         this._line = NaN
```

#### 109. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1884-L1895` → after: `L14105-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14105-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14105-L14106) · [Before (L1884-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1884-L1895)

```diff
-       "Brown Bed|meta|rot3": {
-         positions: [{
-           block: "Brown Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       lineStart: function() {
+         this._x = this._y = NaN, this._point = 0
```

#### 110. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1897-L1908` → after: `L14108-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14108-L14109) · [Before (L1897-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1897-L1908)

```diff
-       "Brown Bed|meta|rot4": {
-         positions: [{
-           block: "Brown Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       lineEnd: function() {
+         0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y), (this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
```

#### 111. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1910-L1921` → after: `L14111-L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14111-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14111-L14326) · [Before (L1910-L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1910-L1921)

```diff
-       "Green Bed": {
-         positions: [{
-           block: "Green Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       point: function(UU, oU) {
+         switch (UU = +UU, oU = +oU, this._point) {
+           case 0:
+             this._point = 1, this._line ? this._context.lineTo(UU, oU) : this._context.moveTo(UU, oU);
+             break;
+           case 1:
+             this._point = 2;
+           default:
+             if (this._t <= 0) this._context.lineTo(this._x, oU), this._context.lineTo(UU, oU);
+             else {
+               var yU = this._x * (1 - this._t) + UU * this._t;
+               this._context.lineTo(yU, this._y), this._context.lineTo(yU, oU)
+             }
+         }
+         this._x = UU, this._y = oU
+       }
+ ... (200 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1923-L1934` → after: `L14328-L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14328-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14328-L14329) · [Before (L1923-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1923-L1934)

```diff
-       "Green Bed|meta|rot2": {
-         positions: [{
-           block: "Green Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       dU = function(UU) {
+         return UU.x === +UU.x && UU.y === +UU.y
```

#### 113. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1936-L1947` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14331-L14332) · [Before (L1936-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1936-L1947)

```diff
-       "Green Bed|meta|rot3": {
-         positions: [{
-           block: "Green Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       uU = function(UU) {
+         return UU.x
```

#### 114. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1949-L1960` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14334-L14335) · [Before (L1949-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1949-L1960)

```diff
-       "Green Bed|meta|rot4": {
-         positions: [{
-           block: "Green Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       XU = function(UU) {
+         return UU.y
```

#### 115. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1962-L1973` → after: `L14337-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14337-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14337-L14573) · [Before (L1962-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1962-L1973)

```diff
-       "Red Bed": {
-         positions: [{
-           block: "Red Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       EU = function(UU) {
+         var oU, yU = UU.type,
+           qU = void 0 === yU ? "linear" : yU,
+           RU = UU.points,
+           DU = void 0 === RU ? [] : RU,
+           VU = UU.baseLine,
+           kU = UU.layout,
+           MU = UU.connectNulls,
+           ZU = void 0 !== MU && MU,
+           nU = function(UU, oU) {
+             if (xU()(UU)) return UU;
+             var yU = "curve".concat(HU()(UU));
+             return "curveMonotone" !== yU && "curveBump" !== yU || !oU ? SU[yU] || hU : SU["".concat(yU).concat("vertical" === oU ? "Y" : "X")]
+           }(qU, kU),
+           TU = ZU ? DU.filter((function(UU) {
+             return dU(UU)
+ ... (221 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1975-L1986` → after: `L14575-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14575-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14575-L14731) · [Before (L1975-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1975-L1986)

```diff
-       "Red Bed|meta|rot2": {
-         positions: [{
-           block: "Red Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       wU = function(UU) {
+         var oU = hU(hU({}, CU), UU),
+           yU = (0, qU.useRef)(),
+           kU = ZU((0, qU.useState)(-1), 2),
+           nU = kU[0],
+           TU = kU[1];
+         (0, qU.useEffect)((function() {
+           if (yU.current && yU.current.getTotalLength) try {
+             var UU = yU.current.getTotalLength();
+             UU && TU(UU)
+           } catch (oU) {}
+         }), []);
+         var PU = oU.x,
+           mU = oU.y,
+           wU = oU.width,
+           KU = oU.height,
+ ... (141 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1988-L1999` → after: `L14733-L14751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14733-L14751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14733-L14751) · [Before (L1988-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L1988-L1999)

```diff
-       "Red Bed|meta|rot3": {
-         positions: [{
-           block: "Red Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       pU = function(UU) {
+         var oU = UU.cx,
+           yU = UU.cy,
+           qU = UU.innerRadius,
+           RU = UU.outerRadius,
+           DU = UU.startAngle,
+           MU = function(UU, oU) {
+             return (0, kU.z)(oU - UU) * Math.min(Math.abs(oU - UU), 359.999)
+           }(DU, UU.endAngle),
+           ZU = DU + MU,
+           nU = (0, VU.g)(oU, yU, RU, DU),
+           TU = (0, VU.g)(oU, yU, RU, ZU),
+           hU = "M ".concat(nU.x, ",").concat(nU.y, "\n    A ").concat(RU, ",").concat(RU, ",0,\n    ").concat(+(Math.abs(MU) > 180), ",").concat(+(DU > ZU), ",\n    ").concat(TU.x, ",").concat(TU.y, "\n  ");
+         if (qU > 0) {
+           var PU = (0, VU.g)(oU, yU, qU, DU),
+             pU = (0, VU.g)(oU, yU, qU, ZU);
+ ... (3 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2001-L2012` → after: `L14753-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14753-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14753-L14762) · [Before (L2001-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2001-L2012)

```diff
-       "Red Bed|meta|rot4": {
-         positions: [{
-           block: "Red Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       mU = {
+         cx: 0,
+         cy: 0,
+         innerRadius: 0,
+         outerRadius: 0,
+         startAngle: 0,
+         endAngle: 0,
+         cornerRadius: 0,
+         forceCornerRadius: !1,
+         cornerIsExternal: !1
```

#### 119. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2014-L2025` → after: `L14764-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14764-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14764-L14898) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2014-L2025)

```diff
-       "Black Bed": {
-         positions: [{
-           block: "Black Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       CU = function(UU) {
+         var oU = TU(TU({}, mU), UU),
+           yU = oU.cx,
+           VU = oU.cy,
+           MU = oU.innerRadius,
+           nU = oU.outerRadius,
+           hU = oU.cornerRadius,
+           CU = oU.forceCornerRadius,
+           wU = oU.cornerIsExternal,
+           KU = oU.startAngle,
+           FU = oU.endAngle,
+           eU = oU.className;
+         if (nU < MU || KU === FU) return null;
+         var lU, sU = (0, RU.e)("recharts-sector", eU),
+           rU = nU - MU,
+           aU = (0, kU.p)(hU, rU, 0, !0);
+ ... (119 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2027-L2038` → after: `L14900-L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14900-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14900-L14904) · [Before (L2027-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2027-L2038)

```diff
-       "Black Bed|meta|rot2": {
-         positions: [{
-           block: "Black Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hU = {
+         draw(UU, oU) {
+           const yU = MU(oU / 5) / 2;
+           UU.moveTo(-3 * yU, -yU), UU.lineTo(-yU, -yU), UU.lineTo(-yU, -3 * yU), UU.lineTo(yU, -3 * yU), UU.lineTo(yU, -yU), UU.lineTo(3 * yU, -yU), UU.lineTo(3 * yU, yU), UU.lineTo(yU, yU), UU.lineTo(yU, 3 * yU), UU.lineTo(-yU, 3 * yU), UU.lineTo(-yU, yU), UU.lineTo(-3 * yU, yU) … [truncated]
+         }
```

#### 121. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2040-L2051` → after: `L14906-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14906-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14906-L14913) · [Before (L2040-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2040-L2051)

```diff
-       "Black Bed|meta|rot3": {
-         positions: [{
-           block: "Black Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       PU = MU(1 / 3),
+       pU = 2 * PU,
+       mU = {
+         draw(UU, oU) {
+           const yU = MU(oU / pU),
+             qU = yU * PU;
+           UU.moveTo(0, -yU), UU.lineTo(qU, 0), UU.lineTo(0, yU), UU.lineTo(-qU, 0), UU.closePath()
+         }
```

#### 122. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2053-L2064` → after: `L14915-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14915-L14920) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2053-L2064)

```diff
-       "Black Bed|meta|rot4": {
-         positions: [{
-           block: "Black Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       CU = {
+         draw(UU, oU) {
+           const yU = MU(oU),
+             qU = -yU / 2;
+           UU.rect(qU, qU, yU, yU)
+         }
```

#### 123. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2066-L2077` → after: `L14922-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14922-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14922-L14938) · [Before (L2066-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2066-L2077)

```diff
-       "Tall Grass": {
-         positions: [{
-           block: "Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       wU = kU(ZU / 10) / kU(7 * ZU / 10),
+       KU = kU(nU / 10) * wU,
+       FU = -VU(nU / 10) * wU,
+       eU = {
+         draw(UU, oU) {
+           const yU = MU(.8908130915292852 * oU),
+             qU = KU * yU,
+             RU = FU * yU;
+           UU.moveTo(0, -yU), UU.lineTo(qU, RU);
+           for (let DU = 1; DU < 5; ++DU) {
+             const oU = nU * DU / 5,
+               MU = VU(oU),
+               ZU = kU(oU);
+             UU.lineTo(ZU * yU, -MU * yU), UU.lineTo(MU * qU - ZU * RU, ZU * qU + MU * RU)
+           }
+           UU.closePath()
+ ... (1 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2079-L2090` → after: `L14940-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14940-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14940-L14945) · [Before (L2079-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2079-L2090)

```diff
-       "Jungle Tall Grass": {
-         positions: [{
-           block: "Jungle Tall Grass",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "Jungle Tall Grass|Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       lU = MU(3),
+       sU = {
+         draw(UU, oU) {
+           const yU = -MU(oU / (3 * lU));
+           UU.moveTo(0, 2 * yU), UU.lineTo(-lU * yU, -yU), UU.lineTo(lU * yU, -yU), UU.closePath()
+         }
```

#### 125. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2092-L2103` → after: `L14947-L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14947-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L14947-L15056) · [Before (L2092-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2092-L2103)

```diff
-       "White Strongbed": {
-         positions: [{
-           block: "White Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       rU = -.5,
+       aU = MU(3) / 2,
+       OU = 1 / MU(12),
+       JU = 3 * (OU / 2 + 1),
+       GU = {
+         draw(UU, oU) {
+           const yU = MU(oU / JU),
+             qU = yU / 2,
+             RU = yU * OU,
+             DU = qU,
+             VU = yU * OU + yU,
+             kU = -DU,
+             ZU = VU;
+           UU.moveTo(qU, RU), UU.lineTo(DU, VU), UU.lineTo(kU, ZU), UU.lineTo(rU * qU - aU * RU, aU * qU + rU * RU), UU.lineTo(rU * DU - aU * VU, aU * DU + rU * VU), UU.lineTo(rU * kU - aU * ZU, aU * kU + rU * ZU), UU.lineTo(rU * qU + aU * RU, rU * RU - aU * qU), UU.lineTo(rU * DU … [truncated]
+         }
+       };
+ ... (94 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2105-L2116` → after: `L15058-L15255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15058-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15058-L15255) · [Before (L2105-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2105-L2116)

```diff
-       "White Strongbed|meta|rot2": {
-         positions: [{
-           block: "White Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       IU = Math.PI / 180,
+       BU = function(UU) {
+         var oU = UU.type,
+           yU = void 0 === oU ? "circle" : oU,
+           RU = UU.size,
+           VU = void 0 === RU ? 64 : RU,
+           kU = UU.sizeType,
+           MU = void 0 === kU ? "area" : kU,
+           ZU = vU(vU({}, gU(UU, xU)), {}, {
+             type: yU,
+             size: VU,
+             sizeType: MU
+           }),
+           nU = ZU.className,
+           hU = ZU.cx,
+           PU = ZU.cy,
+ ... (182 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2118-L2129` → after: `L15257-L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15257-L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15257-L15266) · [Before (L2118-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2118-L2129)

```diff
-       "White Strongbed|meta|rot3": {
-         positions: [{
-           block: "White Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       aU = {
+         x: 0,
+         y: 0,
+         upperWidth: 0,
+         lowerWidth: 0,
+         height: 0,
+         isUpdateAnimationActive: !1,
+         animationBegin: 0,
+         animationDuration: 1500,
+         animationEasing: "ease"
```

#### 128. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2131-L2142` → after: `L15268-L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15268-L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15268-L15660) · [Before (L2131-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2131-L2142)

```diff
-       "White Strongbed|meta|rot4": {
-         positions: [{
-           block: "White Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_White Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       OU = function(UU) {
+         var oU = lU(lU({}, aU), UU),
+           yU = (0, qU.useRef)(),
+           RU = KU((0, qU.useState)(-1), 2),
+           DU = RU[0],
+           VU = RU[1];
+         (0, qU.useEffect)((function() {
+           if (yU.current && yU.current.getTotalLength) try {
+             var UU = yU.current.getTotalLength();
+             UU && VU(UU)
+           } catch (oU) {}
+         }), []);
+         var kU = oU.x,
+           MU = oU.y,
+           ZU = oU.upperWidth,
+           nU = oU.lowerWidth,
+ ... (377 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2144-L2155` → after: `L15662-L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15662-L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15662-L15672) · [Before (L2144-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2144-L2155)

```diff
-       "Orange Strongbed": {
-         positions: [{
-           block: "Orange Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Orange Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       KU = function(UU, oU) {
+         var yU = UU.x,
+           qU = UU.y,
+           RU = oU.x,
+           DU = oU.y;
+         return {
+           x: Math.min(yU, RU),
+           y: Math.min(qU, DU),
+           width: Math.abs(RU - yU),
+           height: Math.abs(DU - qU)
+         }
```

#### 130. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2157-L2162` → after: `L15674-L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15674-L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15674-L15681) · [Before (L2157-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2157-L2162)

```diff
-       "Orange Strongbed|meta|rot2": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+       FU = function(UU) {
+         var oU = UU.x1,
+           yU = UU.y1,
+           qU = UU.x2,
+           RU = UU.y2;
+         return KU({
+           x: oU,
+           y: yU
```

#### 131. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2164-L2168` → after: `L15683-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15683-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15683-L15685) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2164-L2168)

```diff
-           block: "_Orange Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+           x: qU,
+           y: RU
+         })
```

#### 132. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2170-L2175` → after: `L15687-L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15687-L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15687-L15697) · [Before (L2170-L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2170-L2175)

```diff
-       "Orange Strongbed|meta|rot3": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+       eU = function() {
+         function UU(oU) {
+           ! function(UU, oU) {
+             if (!(UU instanceof oU)) throw new TypeError("Cannot call a class as a function")
+           }(this, UU), this.scale = oU
+         }
+         return oU = UU, yU = [{
+           key: "domain",
+           get: function() {
+             return this.scale.domain
+           }
```

#### 133. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2177-L2188` → after: `L15699-L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15699-L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15699-L15702) · [Before (L2177-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2177-L2188)

```diff
-           block: "_Orange Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Orange Strongbed|meta|rot4": {
-         positions: [{
-           block: "Orange Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "range",
+           get: function() {
+             return this.scale.range
+           }
```

#### 134. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2190-L2201` → after: `L15704-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15704-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15704-L15707) · [Before (L2190-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2190-L2201)

```diff
-           block: "_Orange Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Magenta Strongbed": {
-         positions: [{
-           block: "Magenta Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMin",
+           get: function() {
+             return this.range()[0]
+           }
```

#### 135. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2203-L2214` → after: `L15709-L15712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15709-L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15709-L15712) · [Before (L2203-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2203-L2214)

```diff
-           block: "_Magenta Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
-       },
-       "Magenta Strongbed|meta|rot2": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "rangeMax",
+           get: function() {
+             return this.range()[1]
+           }
```

#### 136. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2216-L2227` → after: `L15714-L15717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15714-L15717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15714-L15717) · [Before (L2216-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2216-L2227)

```diff
-           block: "_Magenta Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
-       },
-       "Magenta Strongbed|meta|rot3": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "bandwidth",
+           get: function() {
+             return this.scale.bandwidth
+           }
```

#### 137. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2229-L2240` → after: `L15719-L15742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15719-L15742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15719-L15742) · [Before (L2229-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2229-L2240)

```diff
-           block: "_Magenta Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
-       },
-       "Magenta Strongbed|meta|rot4": {
-         positions: [{
-           block: "Magenta Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
+           key: "apply",
+           value: function(UU) {
+             var oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+               yU = oU.bandAware,
+               qU = oU.position;
+             if (void 0 !== UU) {
+               if (qU) switch (qU) {
+                 case "start":
+                 default:
+                   return this.scale(UU);
+                 case "middle":
+                   var RU = this.bandwidth ? this.bandwidth() / 2 : 0;
+                   return this.scale(UU) + RU;
+                 case "end":
+                   var DU = this.bandwidth ? this.bandwidth() : 0;
+                   return this.scale(UU) + DU
+ ... (8 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2242-L2246` → after: `L15744-L16227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L15744-L16227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L15744-L16227) · [Before (L2242-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2242-L2246)

```diff
-           block: "_Magenta Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+           key: "isInRange",
+           value: function(UU) {
+             var oU = this.range(),
+               yU = oU[0],
+               qU = oU[oU.length - 1];
+             return yU <= qU ? UU >= yU && UU <= qU : UU >= qU && UU <= yU
+           }
+         }], qU = [{
+           key: "create",
+           value: function(oU) {
+             return new UU(oU)
+           }
+         }], yU && hU(oU.prototype, yU), qU && hU(oU, qU), Object.defineProperty(oU, "prototype", {
+           writable: !1
+         }), oU;
+         var oU, yU, qU
+ ... (468 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2248-L2259` → after: `L16229-L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16229-L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16229-L16230) · [Before (L2248-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2248-L2259)

```diff
-       "Light Blue Strongbed": {
-         positions: [{
-           block: "Light Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       displayable() {
+         return this.rgb().displayable()
```

#### 140. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2261-L2272` → after: `L16232-L16235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16232-L16235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16232-L16235) · [Before (L2261-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2261-L2272)

```diff
-       "Light Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       hex: vU,
+       formatHex: vU,
+       formatHex8: function() {
+         return this.rgb().formatHex8()
```

#### 141. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2274-L2285` → after: `L16237-L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16237-L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16237-L16238) · [Before (L2274-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2274-L2285)

```diff
-       "Light Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       formatHsl: function() {
+         return cU(this).formatHsl()
```

#### 142. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2287-L2298` → after: `L16240-L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16240-L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16240-L16244) · [Before (L2287-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2287-L2298)

```diff
-       "Light Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       formatRgb: tU,
+       toString: tU
+     }), eU(jU, BU, lU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? aU : Math.pow(aU, UU), new jU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 143. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2300-L2311` → after: `L16246-L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16246-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16246-L16247) · [Before (L2300-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2300-L2311)

```diff
-       "Yellow Strongbed": {
-         positions: [{
-           block: "Yellow Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       darker(UU) {
+         return UU = null == UU ? rU : Math.pow(rU, UU), new jU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 144. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2313-L2324` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16249-L16250) · [Before (L2313-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2313-L2324)

```diff
-       "Yellow Strongbed|meta|rot2": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       rgb() {
+         return this
```

#### 145. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2326-L2337` → after: `L16252-L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16252-L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16252-L16253) · [Before (L2326-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2326-L2337)

```diff
-       "Yellow Strongbed|meta|rot3": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       clamp() {
+         return new jU(XU(this.r), XU(this.g), XU(this.b), uU(this.opacity))
```

#### 146. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2339-L2350` → after: `L16255-L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16255-L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16255-L16256) · [Before (L2339-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2339-L2350)

```diff
-       "Yellow Strongbed|meta|rot4": {
-         positions: [{
-           block: "Yellow Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Yellow Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       displayable() {
+         return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
```

#### 147. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2352-L2363` → after: `L16258-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16258-L16261) · [Before (L2352-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2352-L2363)

```diff
-       "Lime Strongbed": {
-         positions: [{
-           block: "Lime Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       hex: SU,
+       formatHex: SU,
+       formatHex8: function() {
+         return `#${EU(this.r)}${EU(this.g)}${EU(this.b)}${EU(255*(isNaN(this.opacity)?1:this.opacity))}`
```

#### 148. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2365-L2376` → after: `L16263-L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16263-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16263-L16269) · [Before (L2365-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2365-L2376)

```diff
-       "Lime Strongbed|meta|rot2": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       formatRgb: dU,
+       toString: dU
+     })), eU(iU, (function(UU, oU, yU, qU) {
+       return 1 === arguments.length ? cU(UU) : new iU(UU, oU, yU, null == qU ? 1 : qU)
+     }), lU(sU, {
+       brighter(UU) {
+         return UU = null == UU ? aU : Math.pow(aU, UU), new iU(this.h, this.s, this.l * UU, this.opacity)
```

#### 149. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2378-L2389` → after: `L16271-L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16271-L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16271-L16272) · [Before (L2378-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2378-L2389)

```diff
-       "Lime Strongbed|meta|rot3": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       darker(UU) {
+         return UU = null == UU ? rU : Math.pow(rU, UU), new iU(this.h, this.s, this.l * UU, this.opacity)
```

#### 150. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2391-L2402` → after: `L16274-L16280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16274-L16280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16274-L16280) · [Before (L2391-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2391-L2402)

```diff
-       "Lime Strongbed|meta|rot4": {
-         positions: [{
-           block: "Lime Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Lime Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       rgb() {
+         var UU = this.h % 360 + 360 * (this.h < 0),
+           oU = isNaN(UU) || isNaN(this.s) ? 0 : this.s,
+           yU = this.l,
+           qU = yU + (yU < .5 ? yU : 1 - yU) * oU,
+           RU = 2 * yU - qU;
+         return new jU(oo(UU >= 240 ? UU - 240 : UU + 120, RU, qU), oo(UU, RU, qU), oo(UU < 120 ? UU + 240 : UU - 120, RU, qU), this.opacity)
```
